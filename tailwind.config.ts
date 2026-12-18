import type { Config } from "tailwindcss";

// Tailwind v4: most theme config lives in globals.css @theme block.
// This file is kept for content path detection compatibility.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
};

export default config;
