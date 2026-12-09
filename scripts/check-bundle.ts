import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "dist", "assets");
const assetNames = await readdir(assetsDir);
const entryChunks = assetNames.filter(
  (name) => name.startsWith("index-") && name.endsWith(".js"),
);

if (entryChunks.length !== 1) {
  throw new Error(
    `Expected one home entry chunk in dist/assets, found ${entryChunks.length}.`,
  );
}

const checkedChunks = [
  ...entryChunks,
  ...assetNames.filter((name) =>
    /^(vendor-react|vendor-motion|vendor-ui)-.*\.js$/.test(name),
  ),
];
const maxEntryBytes = 250 * 1024;
const errors: string[] = [];

for (const name of checkedChunks) {
  const contents = await readFile(path.join(assetsDir, name));
  console.log(`${name}: ${(contents.byteLength / 1024).toFixed(2)} KB`);

  if (name === entryChunks[0] && contents.byteLength > maxEntryBytes) {
    errors.push(
      `${name} is ${(contents.byteLength / 1024).toFixed(2)} KB; limit is 250 KB.`,
    );
  }
  if (contents.includes(Buffer.from("WebGLRenderer"))) {
    errors.push(`${name} contains WebGLRenderer outside the lazy Stage chunk.`);
  }
}

if (errors.length > 0) {
  throw new Error(`Bundle checks failed:\n- ${errors.join("\n- ")}`);
}

console.log("Bundle checks passed.");
