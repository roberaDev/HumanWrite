import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { ensureUser, deductCredits } from "@/lib/db";
import { supabaseAdmin } from "@/lib/supabase";
import { countWords } from "@/lib/utils";

// ============================================
// Humanization Prompts by Mode
// ============================================
const SYSTEM_PROMPTS: Record<string, string> = {
  standard: `You are an expert human writer. Your task is to rewrite AI-generated text to sound completely natural, authentic, and human. 

Rules:
- Preserve the original meaning and all key information
- Use natural sentence variety (some short, some longer)
- Add subtle imperfections that humans use: contractions, occasional sentence fragments, casual connectors
- Vary paragraph length naturally
- Use active voice predominantly
- Eliminate overly formal AI-typical phrasing like "It is important to note", "Furthermore", "In conclusion", "Delve into", "In the realm of"
- Sound like a knowledgeable person writing naturally, not a machine
- Return ONLY the rewritten text, no explanations or meta-commentary`,

  creative: `You are a creative human writer with a distinctive voice. Rewrite the AI-generated text to sound vibrant, engaging, and authentically human.

Rules:
- Be creative with word choice — use vivid, unexpected phrasing
- Add personality and a conversational warmth
- Use rhetorical questions, em-dashes, and varied punctuation naturally
- Keep sentences punchy and varied — mix short bursts with flowing longer ones
- Include subtle humor or wit where appropriate
- Eliminate all AI-typical clichés and filler phrases
- Sound like a talented blog writer or journalist
- Return ONLY the rewritten text, no explanations`,

  formal: `You are a professional human writer specializing in formal business and academic communication. Rewrite the AI text to sound polished and authoritative while remaining natural.

Rules:
- Maintain a professional, authoritative tone
- Use precise, specific vocabulary without being verbose
- Structure paragraphs with clear topic sentences
- Avoid overly casual language but also avoid robotic AI phrasing
- Sound like a senior executive or experienced academic writing naturally
- Remove clichés, filler phrases, and obvious AI patterns
- Return ONLY the rewritten text, no explanations`,

  casual: `You are a friendly human writer with a relaxed, conversational style. Rewrite the AI text to sound like a real person chatting or writing to a friend.

Rules:
- Use contractions freely (it's, you'll, we're, etc.)
- Write how people actually talk — natural, easy-going
- Include casual connectors like "Plus,", "And honestly,", "Here's the thing:"
- Keep sentences short and snappy
- Add relatable, grounded phrasing
- Sound like a knowledgeable friend explaining something, not a textbook
- Return ONLY the rewritten text, no explanations`,
};

// ============================================
// POST /api/humanize
// ============================================
export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse body
    const body = await req.json();
    const { text, mode = "standard" } = body;

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    const trimmedText = text.trim();
    const wordCount = countWords(trimmedText);

    if (wordCount < 5) {
      return NextResponse.json(
        { error: "Please enter at least 5 words to humanize." },
        { status: 400 }
      );
    }

    if (wordCount > 5000) {
      return NextResponse.json(
        { error: "Text exceeds 5,000 word limit. Please break it into smaller chunks." },
        { status: 400 }
      );
    }

    if (!["standard", "creative", "formal", "casual"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }

    // 3. Get or auto-create user in Supabase
    const user = await ensureUser(userId);

    // 3b. Enforce per-plan single-request word limit
    const PLAN_MAX_REQUEST: Record<string, number> = {
      free: 300, basic: 7000, pro: 5000, ultra: 5000, agency: 5000,
    };
    const maxRequest = PLAN_MAX_REQUEST[user.plan] ?? 300;
    if (wordCount > maxRequest) {
      return NextResponse.json(
        { error: `Your ${user.plan} plan allows up to ${maxRequest.toLocaleString()} words per request.` },
        { status: 400 }
      );
    }

    // 4. Check credits (Ultra and Agency plans = unlimited)
    if (user.plan !== "agency" && user.plan !== "ultra" && user.credits < wordCount) {
      return NextResponse.json(
        {
          error: `Insufficient credits. You need ${wordCount} credits but only have ${user.credits}.`,
          code: "INSUFFICIENT_CREDITS",
          required: wordCount,
          available: user.credits,
        },
        { status: 402 }
      );
    }

    // 5. Initiate streaming from OpenAI FIRST (before deducting credits)
    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.standard;

    let openaiStream;
    try {
      openaiStream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        stream: true,
        temperature: mode === "creative" ? 0.9 : mode === "casual" ? 0.8 : 0.7,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Rewrite the following text:\n\n${trimmedText}` },
        ],
      });
    } catch (openaiErr: unknown) {
      // OpenAI-specific errors — no credits deducted yet
      const errObj = openaiErr as { code?: string; status?: number; message?: string };
      if (errObj?.code === "insufficient_quota") {
        return NextResponse.json(
          { error: "The AI service has run out of quota. Please add billing at platform.openai.com/account/billing." },
          { status: 503 }
        );
      }
      if (errObj?.code === "invalid_api_key") {
        return NextResponse.json(
          { error: "Invalid OpenAI API key. Please check your configuration." },
          { status: 503 }
        );
      }
      return NextResponse.json(
        { error: `AI service error: ${errObj?.message ?? "Please try again."}` },
        { status: 503 }
      );
    }

    // 6. OpenAI responded — now safe to deduct credits
    const newBalance = await deductCredits(
      user.id,
      wordCount,
      `Humanized ${wordCount} words (${mode} mode)`
    );

    // 7. Stream response chunks to the client
    let fullOutput = "";

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of openaiStream) {
            const delta = chunk.choices[0]?.delta?.content || "";
            if (delta) {
              fullOutput += delta;
              controller.enqueue(new TextEncoder().encode(delta));
            }
          }

          // 8. After stream ends, save to humanizations table
          if (fullOutput.trim()) {
            const outputWordCount = countWords(fullOutput);
            await supabaseAdmin.from("humanizations").insert({
              user_id: user.id,
              input_text: trimmedText,
              output_text: fullOutput.trim(),
              mode,
              word_count: outputWordCount,
            });
          }

          controller.close();
        } catch (err) {
          console.error("Stream error:", err);
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Credits-Remaining": String(newBalance),
        "X-Words-Used": String(wordCount),
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (err: unknown) {
    console.error("Humanize API error:", err);
    const errObj = err as { code?: string; message?: string };
    return NextResponse.json(
      { error: errObj?.message ?? "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
