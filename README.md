# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/suoyawangluo/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/suoyawangluo/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A production-ready formula for AI animation video of Milo the Orange Cat and the Rain Lantern: a verbatim character lock, a prompt template, a sound lock, a concrete workflow with tool chain and settings, and a scene-by-scene application from the first rainy street to the lantern's glow.

## Entry

> MILO LOCK (paste verbatim in every scene): Milo, orange tabby, white chest/paws, green eyes, pink nose, red scarf, 2:3 head-body ratio. Seed 42.
> TEMPLATE: [LOCK] + [SCENE] + 'cinematic, amber lantern light vs blue rain, shallow depth, 24fps, 16:9, --neg morphing, extra limbs, text'.
> SOUND: rain loop -18dB all scenes; lantern hum 120Hz drone; piano 4-note C-major theme; no dialogue; one meow max/scene.
> FLOW: storyboard 4 scenes > lock seed+LOCK > 3 takes/scene, keep best > upscale 1080p > teal-amber LUT > mix stems.
> S1 rainy street: Milo under awning, wide, rain streaks. S2 alley puddle: lantern reflection, low angle. S3 lantern stall: paw to lantern, close-up, glow on fur. S4 lantern's glow: Milo carries lantern home, slow push-in, rain stops, hum swells.
> TOOLS: Runway Gen-4/Kling 2.1, 24fps, 5s/scene, CFG 7, motion 5; CapCut edit, DaVinci grade.
> CHECK: freeze LOCK + seed; if a take drifts, regen that scene only, never reword LOCK.

## Run

```sh
node main.ts
```

Writes `entry.txt` (945 characters) to `$MAKEFUN_OUTPUT_DIR` (defaults to `/output`).
