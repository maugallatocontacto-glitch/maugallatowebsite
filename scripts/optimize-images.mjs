/**
 * Pre-optimizes every image of the site at build-free time:
 *   assets/source/*.jpg  →  public/img/<name>.<hash>-<width>.webp
 * and writes src/data/images.json (size + blur placeholder per image).
 *
 * The site never uses Vercel's on-demand image optimizer, so images cost
 * nothing to serve and can be cached forever (the hash changes with content).
 *
 * Run it after adding or changing an image:  npm run images
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const sourceDir = path.join(root, "assets/source");
const outDir = path.join(root, "public/img");
const manifestFile = path.join(root, "src/data/images.json");

const { deviceSizes, imageSizes } = JSON.parse(
  await readFile(path.join(root, "image-sizes.json"), "utf8"),
);
const widths = [...imageSizes, ...deviceSizes].sort((a, b) => a - b);

/** Logo tiles come with baked-in rounded corners on white: trim them off. */
const logoTile = { extract: { left: 22, top: 22, width: 372, height: 350 } };
/** Mobile screenshots: drop the 2px browser line at the top. */
const screenshot = (file) => ({ file, trimTop: 2 });

/** name → source file + optional transform */
const images = {
  "cover-t1": { file: "t1p.jpg" },
  "cover-monadic": { file: "monadicp.jpg" },
  "cover-estudio-yellow": { file: "estudiop.jpg" },

  "logo-pirma": { file: "logo-pirma.jpg", ...logoTile },
  "logo-sesen": { file: "logo-sesen.jpg", ...logoTile },
  "logo-second-story": { file: "logo-second.jpg", ...logoTile },
  "logo-cavazos": { file: "logo-cavazos.jpg", ...logoTile },
  "logo-johanna": { file: "logo-johanna.jpg", ...logoTile },
  "logo-cruz-azul": { file: "logo-cruz.jpg", ...logoTile },
  "logo-maza": { file: "logo-maza.jpg", ...logoTile },
  "logo-dicass": { file: "logo-dicass.jpg", ...logoTile },

  "site-t1": screenshot("t1website.jpg"),
  "site-pirma": screenshot("pirmawebsite.jpg"),
  "site-cavazos": screenshot("cavazoswebsite.jpg"),
  "site-sesen": screenshot("sesenwebsite.jpg"),
  "site-second-story": screenshot("secondstorywebsite.jpg"),
  "site-johanna": screenshot("momentoswebsite.jpg"),
  "site-cruz-azul": screenshot("cruzazulwebsite.jpg"),
  "site-maza": screenshot("mazatlanwebsite.jpg"),
  "site-monadic": screenshot("monadicwebsite.jpg"),
  "site-dicass": screenshot("dicasswebsite.jpg"),

  portrait: { file: "mep.jpg", extract: { left: 508, top: 0, width: 864, height: 1080 } },
  avatar: { file: "mep.jpg", extract: { left: 790, top: 215, width: 340, height: 340 } },
};

await mkdir(outDir, { recursive: true });
const previous = new Set(await readdir(outDir));
const manifest = {};

for (const [name, job] of Object.entries(images)) {
  const input = await readFile(path.join(sourceDir, job.file));
  const hash = createHash("sha1")
    .update(input)
    .update(JSON.stringify(job))
    .digest("hex")
    .slice(0, 8);

  const base = () => {
    let img = sharp(input).rotate();
    if (job.extract) img = img.extract(job.extract);
    return img;
  };

  let buffer = await base().toBuffer();
  if (job.trimTop) {
    const m = await sharp(buffer).metadata();
    buffer = await sharp(buffer)
      .extract({ left: 0, top: job.trimTop, width: m.width, height: m.height - job.trimTop })
      .toBuffer();
  }
  const { width, height } = await sharp(buffer).metadata();

  // Only generate widths smaller than the original, plus the original itself.
  const targets = [...widths.filter((w) => w < width), width];
  for (const w of targets) {
    const file = `${name}.${hash}-${w}.webp`;
    previous.delete(file);
    await sharp(buffer)
      .resize({ width: w })
      .webp({ quality: 76, effort: 6, smartSubsample: true })
      .toFile(path.join(outDir, file));
  }

  const blur = await sharp(buffer).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    src: `/img/${name}.${hash}`,
    width,
    height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`✓ ${name.padEnd(22)} ${width}×${height}  (${targets.length} sizes)`);
}

// Remove files from earlier runs that are no longer referenced.
for (const stale of previous) await rm(path.join(outDir, stale));

await writeFile(manifestFile, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\nWrote ${Object.keys(manifest).length} images → public/img, manifest → src/data/images.json`);
