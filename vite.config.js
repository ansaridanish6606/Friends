import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base keeps assets working on GitHub Pages project sites.
export default defineConfig({
  plugins: [react()],
  base: "./"
});