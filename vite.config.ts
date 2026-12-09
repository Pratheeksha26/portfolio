import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "node:fs";

const rawPort = process.env.PORT || "5173";
const port = Number(rawPort);
const exposeDev = process.env.EXPOSE_DEV === "1";
const resumeAvailable = fs.existsSync(
  path.resolve(process.cwd(), "public/resume.pdf"),
);
const profileAvailable = fs.existsSync(
  path.resolve(process.cwd(), "public/profile.jpg"),
);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const prerenderedProjectPreview: Plugin = {
  name: "prerendered-project-preview",
  configurePreviewServer(server) {
    server.middlewares.use((request, response, next) => {
      const pathname = request.url?.split("?")[0] ?? "";
      const match = pathname.match(/^\/projects\/([a-z0-9-]+)$/);
      if (!match) return next();

      const outputRoot = path.resolve(process.cwd(), "dist", "projects");
      const htmlPath = path.resolve(outputRoot, match[1], "index.html");
      if (
        !htmlPath.startsWith(`${outputRoot}${path.sep}`) ||
        !fs.existsSync(htmlPath)
      ) {
        return next();
      }

      response.statusCode = 200;
      response.setHeader("Content-Type", "text/html; charset=utf-8");
      response.end(fs.readFileSync(htmlPath));
    });
  },
};

export default defineConfig({
  define: {
    __RESUME_AVAILABLE__: JSON.stringify(resumeAvailable),
    __PROFILE_AVAILABLE__: JSON.stringify(profileAvailable),
  },
  plugins: [react(), tailwindcss(), prerenderedProjectPreview],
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
    // The lazy 3D Stage (Three.js, R3F, Drei) is intentionally a large chunk.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const packagePath = id.split("node_modules/").at(-1) ?? "";
          if (
            packagePath.startsWith("react/") ||
            packagePath.startsWith("react-dom/") ||
            packagePath.startsWith("scheduler/") ||
            packagePath.startsWith("use-sync-external-store/")
          ) {
            return "vendor-react";
          }
          if (packagePath.startsWith("framer-motion/")) {
            return "vendor-motion";
          }
          if (
            packagePath.startsWith("@radix-ui/") ||
            packagePath.startsWith("cmdk/")
          ) {
            return "vendor-ui";
          }
        },
      },
    },
  },
  server: {
    port,
    ...(exposeDev ? { host: "0.0.0.0", allowedHosts: true } : {}),
  },
  preview: {
    port,
    ...(exposeDev ? { host: "0.0.0.0", allowedHosts: true } : {}),
  },
});
