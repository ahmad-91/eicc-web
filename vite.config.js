import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import jsconfigPaths from "vite-jsconfig-paths";

export default defineConfig({
   base: "https://zhajjali.com/",
  plugins: [react(), tailwindcss(), jsconfigPaths()],
  resolve: {
    ///  extensions: [".ts", ".tsx", ".js", ".jsx"], // ← ترتيب مهم

    alias: {
      "@": "/src",
    },
    
  },
});