// ============================================
// HumanWrite — Test Supabase Connection + Run Migration
// Uses built-in Node.js fetch (Node 22)
// ============================================

const fs = require("fs");
const path = require("path");

// Load env vars
const envPath = path.join(__dirname, "..", ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) return;
  const eqIdx = trimmed.indexOf("=");
  if (eqIdx === -1) return;
  const key = trimmed.slice(0, eqIdx).trim();
  const val = trimmed.slice(eqIdx + 1).trim();
  env[key] = val;
});

const SUPABASE_URL = env["NEXT_PUBLIC_SUPABASE_URL"];
const SERVICE_ROLE_KEY = env["SUPABASE_SERVICE_ROLE_KEY"];

console.log("🔗 Supabase URL:", SUPABASE_URL);
console.log("🔑 Service Role Key:", SERVICE_ROLE_KEY?.slice(0, 30) + "...\n");

// Read the SQL file
const sqlPath = path.join(__dirname, "..", "lib", "schema.sql");
const fullSql = fs.readFileSync(sqlPath, "utf-8");

async function testConnection() {
  try {
    // Test: try to query the users table (will fail if not exists, but proves connection works)
    const res = await fetch(`${SUPABASE_URL}/rest/v1/users?limit=1`, {
      headers: {
        "apikey": SERVICE_ROLE_KEY,
        "Authorization": `Bearer ${SERVICE_ROLE_KEY}`,
      },
    });
    const text = await res.text();
    console.log(`📡 Connection test: HTTP ${res.status}`);

    if (res.status === 200) {
      console.log("✅ 'users' table already exists!");
      const data = JSON.parse(text);
      console.log(`   Rows in users table: ${data.length}`);
      return "exists";
    } else if (res.status === 404 || text.includes("relation") || text.includes("does not exist")) {
      console.log("📋 Tables do not exist yet — need to run migration.");
      return "missing";
    } else {
      console.log("   Response:", text.slice(0, 200));
      return "unknown";
    }
  } catch (err) {
    console.error("❌ Connection failed:", err.message);
    return "error";
  }
}

async function main() {
  const status = await testConnection();

  if (status === "exists") {
    console.log("\n✅ Database is already set up! No migration needed.");
    console.log("   You can proceed to Phase 4 (AI Humanizer).");
    return;
  }

  console.log("\n📋 SQL Migration must be run in Supabase SQL Editor.");
  console.log("━".repeat(60));
  console.log("INSTRUCTIONS:");
  console.log("1. Open: https://supabase.com/dashboard/project/jihldlhkvuhmznqslvdp/sql/new");
  console.log("2. Paste the SQL from: lib/schema.sql");
  console.log("3. Click 'Run'");
  console.log("━".repeat(60));
  console.log("\n💡 The SQL file is at:");
  console.log("   ", sqlPath);
  console.log("\n📄 SQL Preview (first 500 chars):");
  console.log(fullSql.slice(0, 500) + "\n...");
}

main();
