import { execSync, spawn } from "node:child_process";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function runPnpm(args: string[], env = process.env) {
  const command = `pnpm ${args.join(" ")}`;
  execSync(command, {
    cwd: root,
    env,
    stdio: "inherit",
  });
}

function runPnpmAsync(args: string[], env = process.env): Promise<void> {
  const command = `pnpm ${args.join(" ")}`;
  return new Promise((resolve, reject) => {
    const child = spawn(command, {
      cwd: root,
      env,
      shell: true,
      stdio: "inherit",
    });
    child.once("error", reject);
    child.once("exit", (code, signal) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with ${signal ?? code}.`));
    });
  });
}

async function findPreviewPort(): Promise<number> {
  for (let port = 4173; port <= 4199; port += 1) {
    const available = await new Promise<boolean>((resolve, reject) => {
      const probe = createServer();
      probe.once("error", (error: NodeJS.ErrnoException) => {
        if (error.code === "EADDRINUSE") resolve(false);
        else reject(error);
      });
      probe.listen(port, "127.0.0.1", () => {
        probe.close((error) => {
          if (error) reject(error);
          else resolve(true);
        });
      });
    });
    if (available) return port;
  }
  throw new Error("No free preview port found between 4173 and 4199.");
}

runPnpm(["typecheck"]);
runPnpm(["check:projects"]);
runPnpm(["build"]);
runPnpm(["check:bundle"]);

const port = await findPreviewPort();
const server = await preview({
  configFile: path.join(root, "vite.config.ts"),
  preview: { host: "127.0.0.1", port, strictPort: true },
});

try {
  const address = server.httpServer.address();
  if (!address || typeof address === "string") {
    throw new Error("Could not determine the preview server address.");
  }
  const baseUrl = `http://127.0.0.1:${address.port}`;
  const response = await fetch(baseUrl);
  if (!response.ok) {
    throw new Error(`Preview server returned HTTP ${response.status}.`);
  }
  await runPnpmAsync(["check:text"], {
    ...process.env,
    BASE_URL: baseUrl,
  });
} finally {
  await new Promise<void>((resolve, reject) => {
    server.httpServer.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}
