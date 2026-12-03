import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "node:fs";

const rawPort = process.env.PORT || "5173";
const port = Number(rawPort);
const resumeAvailable = fs.existsSync(path.resolve(process.cwd(), "public/resume.pdf"));
const profileAvailable = fs.existsSync(path.resolve(process.cwd(), "public/profile.jpg"));

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

export default defineConfig({
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
    __PROFILE_AVAILABLE__: JSON.stringify(profileAvailable),
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: process.cwd(),
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
