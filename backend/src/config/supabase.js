import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

console.log("🔧 Environment Variables:", {
  supabaseUrl: supabaseUrl ? "✓ Loaded" : "✗ Missing",
  supabaseKey: supabaseKey ? "✓ Loaded" : "✗ Missing",
  supabaseServiceKey: supabaseServiceKey ? "✓ Loaded" : "✗ Missing",
});

if (!supabaseUrl) {
  throw new Error(
    `❌ SUPABASE_URL not found in environment variables. Please check your .env file.\nCurrent env keys: ${Object.keys(process.env).filter((k) => k.includes("SUPABASE")).join(", ")}`
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
