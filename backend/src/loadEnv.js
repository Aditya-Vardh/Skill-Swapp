import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the backend root directory (one level up from src)
const envPath = path.resolve(__dirname, "../.env");
console.log(`Loading .env from: ${envPath}`);

const result = dotenv.config({ path: envPath });

if (result.error) {
  console.error(`❌ Error loading .env: ${result.error.message}`);
} else {
  console.log("✓ Environment variables loaded successfully");
  console.log(`Loaded ${Object.keys(result.parsed || {}).length} variables`);
}
