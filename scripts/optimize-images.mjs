/**
 * Génère des variantes WebP à côté des JPEG/PNG existants (sans les supprimer).
 * Usage : node scripts/optimize-images.mjs [dossier]
 * Dépendance : npx --yes sharp-cli n’est pas utilisé ici ; on importe sharp si présent.
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  process.argv[2] || "public",
);

async function walk(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name.startsWith(".")) continue;
      await walk(full, out);
    } else if (/\.(jpe?g|png)$/i.test(e.name)) {
      out.push(full);
    }
  }
  return out;
}

async function main() {
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.error(
      "Installez sharp en devDependency pour lancer l’optimisation : npm i -D sharp",
    );
    process.exit(1);
  }

  const files = await walk(root);
  let done = 0;
  for (const file of files) {
    const target = file.replace(/\.(jpe?g|png)$/i, ".webp");
    try {
      const existing = await stat(target).catch(() => null);
      const src = await stat(file);
      if (existing && existing.mtimeMs >= src.mtimeMs) continue;
      await sharp(file)
        .rotate()
        .webp({ quality: 78 })
        .toFile(target);
      done += 1;
      if (done % 25 === 0) console.log(`… ${done} WebP générés`);
    } catch (err) {
      console.warn(`Échec ${file}:`, err.message);
    }
  }
  console.log(`Terminé : ${done} fichier(s) WebP créé(s)/mis à jour sous ${root}`);
}

main();
