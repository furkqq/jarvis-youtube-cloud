# Jarvis Shorts Studio

A Turkish-first, original 2D cartoon storytelling pipeline for vertical YouTube Shorts.

## What it makes

- 45–60 second vertical stories (1080×1920, 30 fps, H.264)
- Original recurring protagonist and supporting cast
- Everyday comedy, absurd situations, mysteries, and twist endings
- Turkish narration, word-synchronised captions, music and timed sound effects
- Scene-by-scene motion, camera moves, transitions, and final quality checks

The visual direction may use broad references such as bold outlined cartoon characters, expressive faces, cinematic backgrounds, and fast readable storytelling. It must not copy another creator's character, exact design, scripts, shots, or branding.

## Agent skill

The main skill is in:

`.claude/skills/shorts-story-studio/SKILL.md`

Open that file in an agent that supports the Agent Skills format. The skill directs the agent to plan, build, render, and inspect a complete short.

## Recommended stack

- Remotion for deterministic, code-based 2D scene composition and MP4 rendering
- SVG/HTML/CSS for original 2D characters, props, and backgrounds
- FFmpeg for final audio/video muxing and technical checks
- A Turkish TTS provider or local TTS engine for narration
- Word-level timestamps for captions and visual/audio synchronisation

## Important

This repository stores the production skill and project instructions. Rendering requires a compatible local or hosted runtime with Node.js, FFmpeg, Remotion dependencies, and an available voice engine. Optional cloud image/video/voice providers may require separate API keys and may incur charges. No API key is included here.

## GitHub sources consulted

- [Remotion Agent Skills](https://github.com/remotion-dev/skills)
- [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft)
- [Claude Animated Shorts](https://github.com/mromidev/claude-animated-shorts)
- [OpenMontage](https://github.com/calesthio/OpenMontage)

This project uses original instructions and does not vendor their source code. Check each upstream project's licence before separately installing or reusing its code.
