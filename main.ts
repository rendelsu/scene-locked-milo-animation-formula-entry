import fs from "fs";
import path from "path";

const LOCK =
  "MILO LOCK: orange tabby, green eyes, white chest patch, red scarf, head:body 2:3 — paste this block verbatim in every scene prompt; one reference image, seed 42, never reword it.";
const CHAIN =
  "CHAIN: Kling 2.1 img2vid 24fps + ElevenLabs voice/music + CapCut; teal-amber LUT, 16:9, same grade all scenes.";
const SOUND =
  "SOUND: rain loop -18dB every scene; lantern hum 220Hz from S3; music-box theme, same 8 bars, no new tracks. VOICE: soft narrator, same take, no new voices.";
const LIGHT =
  "LIGHT: cool blue rain light in S1-S2, warm amber from S3, glow ramps 30% to 100% across S3-S5.";
const SCENES =
  "S1 Rainy street: wide shot, Milo under awning, rain streaks, lantern dark. " +
  "S2 Finds lantern: close-up, paw touches glass, first flicker. " +
  "S3 Lantern lights: warm glow spreads, rain softens, camera pushes in. " +
  "S4 Storm: Milo shields lantern, scarf flutters, low angle. " +
  "S5 Glow finale: lantern rises, street glows amber, Milo watches, slow pull-back.";
const CHECK =
  "CHECK: same cat, seed, LUT, rain and hum in every frame before export.";

const FORMULA = [LOCK, CHAIN, SOUND, LIGHT, SCENES, CHECK].join(" ");
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error("entry length " + FORMULA.length + " outside gate 1-1000");
}

const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, FORMULA, "utf8");
fs.chmodSync(outFile, 0o644);
