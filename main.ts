// Scene-Locked: The Milo Animation Formula
// Writes the production-ready animation formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `MILO LOCK (paste verbatim in every scene): Milo, orange tabby, white chest/paws, green eyes, pink nose, red scarf, 2:3 head-body ratio. Seed 42.
TEMPLATE: [LOCK] + [SCENE] + 'cinematic, amber lantern light vs blue rain, shallow depth, 24fps, 16:9, --neg morphing, extra limbs, text'.
SOUND: rain loop -18dB all scenes; lantern hum 120Hz drone; piano 4-note C-major theme; no dialogue; one meow max/scene.
FLOW: storyboard 4 scenes > lock seed+LOCK > 3 takes/scene, keep best > upscale 1080p > teal-amber LUT > mix stems.
S1 rainy street: Milo under awning, wide, rain streaks. S2 alley puddle: lantern reflection, low angle. S3 lantern stall: paw to lantern, close-up, glow on fur. S4 lantern's glow: Milo carries lantern home, slow push-in, rain stops, hum swells.
TOOLS: Runway Gen-4/Kling 2.1, 24fps, 5s/scene, CFG 7, motion 5; CapCut edit, DaVinci grade.
CHECK: freeze LOCK + seed; if a take drifts, regen that scene only, never reword LOCK.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate self-check: entry must be 1-1000 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
