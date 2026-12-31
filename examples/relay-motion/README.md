# Relay in motion

[Watch the 24-second film](https://www.janeduru.site/demos/index.html#video) · [Try the workflow](https://www.janeduru.site/demos/index.html#relay)

Maya submits an enquiry twice. Leo submits once, but his sales alert fails. Watch the contact and alert counts as Relay skips a duplicate and retries the failed step. Both leads are fictional.

[relay-reel.cjs](relay-reel.cjs) draws the interface, pointer and transitions on a canvas. [relay-audio.cjs](relay-audio.cjs) synthesises the score and sound effects. Both use a timeline in seconds so you can change a cue and its animation together.

## Render locally

Use Node.js 20 or newer, npm and an FFmpeg build with the libx264 and AAC encoders. From the repository root in a Bash shell, copy the two scripts into a scratch directory to keep the portfolio dependencies unchanged.

```bash
work=$(mktemp -d)
cp examples/relay-motion/relay-*.cjs "$work/"
cd "$work"
npm init -y
npm install @napi-rs/canvas@0.1.100
```

The renderer looks for DM Sans and Space Grotesk, then falls back to a system sans serif. For the original typography, put `DMSans_400Regular.ttf`, `DMSans_700Bold.ttf` and `SpaceGrotesk_700Bold.ttf` in a `fonts` folder next to the scripts, or point `RELAY_FONT_DIR` to a folder containing those files. Fonts are optional.

Preview the composition and generate the soundtrack.

```bash
node relay-reel.cjs
node relay-audio.cjs
```

Open `relay-cover.png` and `relay-frames.png` to check the title and ten key frames. The soundtrack is a 48 kHz stereo file named `relay-audio.pcm`. The next command streams all 576 frames directly to FFmpeg.

```bash
set -o pipefail
node relay-reel.cjs render | ffmpeg -nostdin \
  -f rawvideo -pix_fmt rgba -s 1280x720 -r 24 -i pipe:0 \
  -f s16le -ar 48000 -ac 2 -i relay-audio.pcm \
  -c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -movflags +faststart relay.mp4
```

Play `relay.mp4` from the scratch directory. The contact count should stay at one during the replay and end at two when the final alert arrives.
