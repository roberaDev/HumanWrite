"use client";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "📋",
      title: "Paste Your AI Text",
      description:
        "Copy any AI-generated content from ChatGPT, Claude, Gemini, or any other AI tool and paste it directly into HumanWrite.",
      color: "#6366f1",
    },
    {
      number: "02",
      icon: "🎛️",
      title: "Choose Your Mode",
      description:
        "Pick from Standard, Creative, Formal, or Casual tones. Each mode is fine-tuned to match a different writing style and audience.",
      color: "#7c3aed",
    },
    {
      number: "03",
      icon: "✍️",
      title: "Get Human Writing",
      description:
        "In seconds, receive naturally flowing text that reads as if a real person wrote it — ready to publish, submit, or send.",
      color: "#06b6d4",
    },
  ];

  return (
    <section
      id="how-it-works"
      style={{
        padding: "6rem 1.5rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "var(--radius-full)",
            background: "rgba(6,182,212,0.1)",
            border: "1px solid rgba(6,182,212,0.25)",
            fontSize: "0.8rem",
            fontWeight: 700,
            color: "#06b6d4",
            marginBottom: "1.25rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          How It Works
        </div>
        <h2 style={{ marginBottom: "1rem" }}>
          Three steps to{" "}
          <span
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            undetectable
          </span>{" "}
          content
        </h2>
        <p
          style={{
            color: "var(--color-text-muted)",
            fontSize: "1.1rem",
            maxWidth: "500px",
            margin: "0 auto",
          }}
        >
          No prompts to write, no settings to tweak. Just paste, click, done.
        </p>
      </div>

      {/* Steps */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          position: "relative",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={step.number}
            style={{
              position: "relative",
              padding: "2rem",
              borderRadius: "var(--radius-xl)",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid var(--color-border)",
              transition: "all 0.3s ease",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "rgba(255,255,255,0.05)";
              el.style.borderColor = "rgba(255,255,255,0.12)";
              el.style.transform = "translateY(-4px)";
              el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px ${step.color}33`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = "rgba(255,255,255,0.03)";
              el.style.borderColor = "var(--color-border)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
          >
            {/* Step number watermark */}
            <div
              style={{
                position: "absolute",
                top: "-10px",
                right: "1.5rem",
                fontFamily: "var(--font-heading)",
                fontSize: "5rem",
                fontWeight: 900,
                color: `${step.color}0d`,
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              {step.number}
            </div>

            {/* Icon */}
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "var(--radius-md)",
                background: `${step.color}18`,
                border: `1px solid ${step.color}33`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.75rem",
                marginBottom: "1.5rem",
              }}
            >
              {step.icon}
            </div>

            {/* Step badge */}
            <div
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: step.color,
                marginBottom: "0.5rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Step {index + 1}
            </div>

            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.3rem",
                fontWeight: 700,
                marginBottom: "0.75rem",
                color: "var(--color-text)",
              }}
            >
              {step.title}
            </h3>
            <p style={{ color: "var(--color-text-muted)", lineHeight: 1.7, fontSize: "0.95rem" }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
