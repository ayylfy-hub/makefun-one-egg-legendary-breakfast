// One Egg, One Legendary Breakfast — entry program.
// One sunny egg crowns a dome of golden turmeric leftover rice, its yolk
// dripping like lava, with sambal swirl, cabbage-carrot slaw, cucumber,
// tomato, crispy shallots and kerupuk standing up like a crown.
// Copies the photograph (entry.jpg, 1024x1024 JPEG, well under 1 MiB)
// to /output/entry.png, the file the gate checks (PNG or JPEG, <= 1 MiB),
// after verifying the shipped file really is a JPEG within the size cap.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const bytes = readFileSync(source);
const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isJpeg) throw new Error("entry.jpg is not a JPEG");
if (bytes.length > 1024 * 1024) throw new Error(`entry.jpg is ${bytes.length} bytes, over the 1 MiB gate`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
console.log(`legendary breakfast served: entry.png ${bytes.length} bytes (JPEG, 1024x1024)`);
