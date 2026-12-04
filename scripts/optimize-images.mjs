/**
 * Génère des WebP (+ variantes responsive) à côté des JPEG/PNG.
 * Usage : node scripts/optimize-images.mjs [dossier]
 *
 * Sorties pour `photo.jpg` :
 *   photo.webp          (max 1600px, qualité 76)
 *   photo-w480.webp
 *   photo-w800.webp
 *   photo-w1200.webp
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RESPONSIVE_WIDTHS = [480, 800, 1200];
const MAX_FULL_WIDTH = 1600;
const FORCE = process.argv.includes("--force");

const rootArg = process.argv.slice(2).find((a) => !a.startsWith("--"));
const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  rootArg || "public",
);

function isSourceRaster(name) {
  if (!/\.(jpe?g|png)$/i.test(name)) return false;
  // Ignore already-generated responsive siblings if ever saved as jpg
  return !/-w(480|800|1200)\.(jpe?g|png)$/i.test(name);
}

async function walk(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "node_modules" || e.name.startsWith(".")) continue;
      await walk(full, out);
    } else if (isSourceRaster(e.name)) {
      out.push(full);
    }
  }
  return out;
}

function webpPath(file, width) {
  const parsed = path.parse(file);
  const suffix = width ? `-w${width}` : "";
  return path.join(parsed.dir, `${parsed.name}${suffix}.webp`);
}

async function needsWrite(target, sourceMtime) {
  if (FORCE) return true;
  const existing = await stat(target).catch(() => null);
  if (!existing) return true;
  return existing.mtimeMs < sourceMtime;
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
    try {
      const srcStat = await stat(file);
      const meta = await sharp(file).metadata();
      const sourceWidth = meta.width || MAX_FULL_WIDTH;

      const pipeline = sharp(file).rotate();

      // Full WebP (capped)
      const fullTarget = webpPath(file);
      if (await needsWrite(fullTarget, srcStat.mtimeMs)) {
        let full = pipeline.clone();
        if (sourceWidth > MAX_FULL_WIDTH) {
          full = full.resize({ width: MAX_FULL_WIDTH, withoutEnlargement: true });
        }
        await full.webp({ quality: 76, effort: 4 }).toFile(fullTarget);
        done += 1;
      }

      for (const width of RESPONSIVE_WIDTHS) {
        if (sourceWidth < width * 0.9) continue;
        const target = webpPath(file, width);
        if (!(await needsWrite(target, srcStat.mtimeMs))) continue;
        await pipeline
          .clone()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: width <= 480 ? 72 : 74, effort: 4 })
          .toFile(target);
        done += 1;
      }

      if (done > 0 && done % 40 === 0) console.log(`… ${done} WebP générés`);
    } catch (err) {
      console.warn(`Échec ${file}:`, err.message);
    }
  }

  console.log(
    `Terminé : ${done} fichier(s) WebP créé(s)/mis à jour sous ${root} (full + ${RESPONSIVE_WIDTHS.join("/")})`,
  );
}

main();
