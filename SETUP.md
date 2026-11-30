# Content Studio: setup in a new session

```bash
cd studio && npm install && cd ..
python3 -m venv ~/.venv && ~/.venv/bin/pip install faster-whisper
mkdir -p ~/.claude/skills && cp -R skills/persian-video-studio ~/.claude/skills/
mkdir -p ~/.fonts && cp studio/assets/fonts/*.ttf studio/assets/fonts/static/*.ttf ~/.fonts/ && fc-cache -f
```

Models download on first use (Whisper large-v3-turbo ~1.6 GB; RVM: see skills/persian-video-studio/references/setup.md).
onnxruntime-node: install with `ONNXRUNTIME_NODE_INSTALL=skip npm i onnxruntime-node@1.21.1` (CPU only).

## Remotion (second video engine)
```bash
cd remotion && npm install
npx remotion render HelloWorld out/test.mp4
```
`remotion.config.ts` uses the pre-installed headless Chromium in cloud sessions. Remotion is free for individuals and teams of up to 3 (see remotion.dev/docs/license).
