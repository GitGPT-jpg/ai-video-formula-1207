// Best AI Video Formula for Animation — entry program.
// Writes the character/sound/quality-lock formula to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Formula structure: lock the character first (sheet + reference image +
// fixed seed), then lock sound and quality, generate keyframes before
// motion, and carry the same locks verbatim across all three scenes so
// only the action and setting change.
const LINE = `CHAR LOCK: [C]='Milo, small orange tabby, big green eyes, blue knitted scarf'; sheet(front/side/3-4,4 expr)+ref milo_ref.png+seed 4217, all scenes. SOUND LOCK: Milo=warm soft meow (ElevenLabs clone, stab .7); rain loop -18dB all scenes; piano 8-bar motif (Suno fixed seed). QUALITY: Pixar 3D, warm light, 9:16 1080x1920, 24fps, motion .45, slow dolly. TOOLS: Midjourney v6 (--cref milo_ref.png --cw 80 --seed 4217) keyframes -> Runway Gen-4 (5s, seed 4217) -> CapCut; N last frame=N+1 first. FLOW: 1 sheet+ref+seed 2 keyframe/scene 3 animate 4 voice/SFX/music 5 check eyes/scarf vs ref, regen drift. TEMPLATE: '[C] [action], [setting], Pixar 3D, soft warm light, consistent character --seed 4217'. SCENES: S1 '[C] walks alone in rain, unlit lantern, puddle reflections'. S2 'same [C], lantern lights warm gold, rain turns to sparkles, eyes widen'. S3 'same [C] shares light with friends under big umbrella, cozy glow'. CARRY: reuse [C]+seed+ref+voice+motif verbatim; change only action/setting.`;

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 1000)
  throw new Error(`entry must be 1-1000 chars, got ${LINE.length}`);
for (const lock of ["CHAR LOCK", "SOUND LOCK", "QUALITY", "TEMPLATE", "SCENES", "CARRY"])
  if (!LINE.includes(lock)) throw new Error(`entry is missing the ${lock} section`);
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
