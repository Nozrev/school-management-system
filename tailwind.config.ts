import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17212b",
        slatepanel: "#f4f7fb",
        brand: "#2563eb",
        mint: "#0f766e",
        coral: "#c2410c"
      }
    }
  },
  plugins: []
};

export default config;
