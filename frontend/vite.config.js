import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    // Vercel sets VERCEL_ENV during a build. The API only accepts the production
    // address, so branch previews fall back to sample products.
    __SAMPLE_CATALOG__: JSON.stringify(process.env.VERCEL_ENV === "preview")
  }
});
