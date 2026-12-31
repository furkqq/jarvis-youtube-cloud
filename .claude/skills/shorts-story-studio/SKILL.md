---
name: shorts-story-studio
description: Create original Turkish 2D cartoon story Shorts from an automatic or user-supplied idea. Use for 45–60 second vertical comedy, everyday-life stories, mysteries, and twist endings with a recurring original character, Turkish voiceover, timed captions, sound design, Remotion rendering, and final QA.
---

# Shorts Story Studio

## Mission

Produce a finished, original, Turkish-language 2D cartoon story short. The default task is end-to-end production, not merely writing a prompt or storyboard. If the user says only "video üret", choose the topic, write the story, design the shots, create the assets, generate narration, assemble the timeline, render, inspect, and deliver the MP4 when the runtime supports those operations.

Do not repeatedly ask the user to choose a topic, character, music, or scene style. Make sensible creative decisions. Ask only when a missing input blocks production or a paid provider would be used without prior approval.

## Default delivery specification

- Duration: 45–60 seconds; target 52–56 seconds.
- Canvas: 1080×1920, 9:16, 30 fps.
- Video: H.264 MP4, yuv420p, fast-start metadata.
- Audio: AAC, 48 kHz, stereo; narration intelligible and foregrounded.
- Language: natural Turkish, conversational delivery, correct pronunciation and punctuation.
- Captions: Turkish, burned in, timed to spoken words or short phrases; high contrast and safe-zone aware.
- Visuals: fully 2D. Use original SVG/Canvas/HTML vector artwork and 2D compositing. Never switch to 3D, photorealistic CGI, or live action unless the user explicitly changes the requirement.
- Story: everyday comedy, awkward situations, surprising misunderstandings, mini-mysteries, or absurd but harmless events. Avoid becoming an educational explainer by default.
- Ending: a clear payoff, reversal, callback, or punchline. Do not end with an unrelated subscribe request.

## Original recurring protagonist

Use the project character bible at `references/character-bible.md`. Keep the protagonist recognisable from episode to episode, but allow pose, expression, and props to change. The character must be original and visually distinct from any supplied reference.

Do not copy a reference creator's character silhouette, face, hairstyle, clothes, colour arrangement, names, logo, dialogue, exact shot sequence, or backgrounds. References may inform only broad principles such as readable cartoon staging, thick outlines, expressive posing, colourful environments, and quick comedic pacing.

## Production workflow

### 1. Select a story

If the user supplies a topic, use it. Otherwise select one original everyday premise with a visual hook and a strong twist. Prefer ideas that can be understood without explanation and can be staged in 6–9 shots.

Reject ideas that depend on dangerous stunts, real-world harm, humiliating a person, age-restricted activities, or graphic content. Keep conflict harmless and suitable for a broad young audience.

Before scripting, write a one-sentence premise and identify:
- the opening visual hook,
- the protagonist's goal,
- the escalating complication,
- the reveal or twist,
- the final visual punchline.

### 2. Write the Turkish script

Target approximately 95–125 spoken Turkish words, adjusted to the selected voice and measured duration. Avoid robotic exposition. Use short, speakable sentences and natural dialogue.

Structure:
1. 0–3 s: immediate visual hook; no long intro.
2. 3–12 s: establish the ordinary situation and what the protagonist wants.
3. 12–35 s: two or three escalating complications.
4. 35–48 s: reveal, reversal, or misunderstanding.
5. 48–56 s: visual punchline or callback.

Write narration and character dialogue in separate fields. Never let the narrator describe exactly what is already obvious on screen. Make every line add a new fact, reaction, joke, or change in stakes.

### 3. Create the shot plan

Create 6–9 shots. Each shot must specify:
- start/end time or frame range,
- background and location,
- character pose, facial expression, and action,
- camera framing and movement,
- dialogue/narration segment,
- caption segment,
- sound effect or music cue,
- transition to the next shot.

Use purposeful camera language: push-in for a reveal, pan to expose a visual clue, quick cut for a reaction, short hold before a punchline. Avoid random zooms and constant motion. Every shot must change the story or reveal information.

### 4. Build original 2D artwork

Use SVG or Remotion-compatible HTML/CSS/Canvas components. Build reusable character parts and pose variants so the same protagonist stays consistent.

Visual rules:
- strong, clean outlines;
- simple readable silhouettes;
- expressive eyes, brows, and mouth shapes;
- layered 2D backgrounds with foreground/midground/background separation;
- restrained shadows and highlights;
- consistent palette and line weight;
- props large enough to read on a phone;
- no Instagram/Reels UI, copied channel branding, watermarks, or fake engagement counts.

Prefer vector assets that can be animated independently: head, torso, upper/lower arms, hands, legs, eyes, brows, mouth, and props. Use cutout-style 2D rigs, shape tweens, path animation, and frame-based expressions. Do not generate a static image and pretend it is a fully animated scene.

### 5. Generate and align voice

Use an available Turkish TTS or recording path. Prefer a natural, warm, expressive Turkish voice with varied intonation and clear consonants. Keep the speaking rate comfortable; do not force a fast voice merely to fit the duration.

Workflow:
- Generate narration and dialogue as separate takes where useful.
- Save clean WAV masters.
- Obtain word-level timestamps using an available aligner/transcription tool.
- Manually check names, punctuation, and timing against the audio.
- Build captions from the actual spoken audio timing, not guessed evenly spaced intervals.
- If no Turkish voice engine is installed, report the missing dependency and provide a production-ready script; do not claim audio was generated.

Never use a paid voice or media provider without the user's approval. Never ask for or expose API keys in chat; use environment variables or the provider's secure setup.

### 6. Sound design

Create an original light music bed and place sound effects on exact story beats. Use sound to support actions and punchlines, not to overwhelm the voice.

Mixing targets:
- narration is always clearly intelligible;
- music ducks under speech;
- effects are brief and controlled;
- avoid clipping and abrupt cut-offs;
- use a clean fade or designed ending.

Use only audio the project has rights to use. Do not rip music from social-media references.

### 7. Assemble in Remotion

Use the official Remotion Agent Skills as the API reference when available. Build each shot as a deterministic composition with explicit frame timing. Derive scene timing from the narration and word timestamps. Use Remotion sequences/transitions and interpolate/spring animation for character actions, camera moves, and captions.

Recommended project structure:
- `src/Root.tsx`: composition registration.
- `src/Short.tsx`: master timeline.
- `src/scenes/`: one component per shot.
- `src/characters/`: original character parts, poses, and expressions.
- `src/assets/`: original backgrounds, props, and sound assets.
- `public/audio/`: narration, music, and effects.
- `public/captions/`: timestamped caption data.
- `out/`: renders and QA reports.

Use FFmpeg only for supported post-production tasks such as audio muxing, loudness checks, format conversion, and final metadata. Keep the project source and intermediate audio so revisions are possible.

### 8. Review and revise

Inspect the rendered video at the beginning, middle, every scene transition, and ending. Also inspect a contact sheet of representative frames.

Check:
- story is understandable with sound off;
- first 2 seconds contain a strong hook;
- protagonist looks consistent;
- all animation is 2D;
- character motion is visible and not just static zooming;
- dialogue and mouth/pose reactions match the voice;
- captions match the spoken Turkish and remain inside safe zones;
- no spelling errors or clipped text;
- music/effects do not mask narration;
- no black frames, frozen sections, accidental blank frames, or abrupt audio cuts;
- export is exactly vertical 1080×1920 at 30 fps and 45–60 seconds.

Fix defects and render again. Do not report a check as passed unless it was actually performed. If the environment cannot render or inspect media, say exactly which stage is blocked.

### 9. Deliver

When rendering succeeds, provide:
- the MP4 file;
- a short Turkish title;
- a concise description;
- a small set of relevant hashtags;
- a one-line note of any known limitation.

Do not claim that the video was uploaded to YouTube. Uploading is a separate action requiring an authorised publishing integration and explicit user approval.

## Tool selection and source use

- Use Remotion for deterministic animated scenes and final rendering.
- Use FFmpeg/ffprobe for encoding, muxing, and technical validation.
- Use a Turkish TTS/alignment tool only if available and permitted.
- Use OpenMontage-style staged planning, asset review, render review, and QA gates.
- Use Video Shotcraft-style shot planning and deliberate camera movement.
- Use 2D vector rigs and original character artwork for the channel's distinctive style.

Upstream references:
- https://github.com/remotion-dev/skills
- https://github.com/Vincentwei1021/video-shotcraft
- https://github.com/mromidev/claude-animated-shorts
- https://github.com/calesthio/OpenMontage

These are references for workflow concepts and documentation. Do not copy their proprietary assets or substantial source code into this project. Review upstream licences before installing or reusing code.

## Failure handling

Never fabricate a render, voiceover, caption alignment, test result, or download link. If a required runtime, package, voice engine, API permission, or compute resource is missing, state the exact blocker and preserve the work already completed.
