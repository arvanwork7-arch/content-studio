// Finds ffmpeg / ffprobe once for all scripts: $FFMPEG/$FFPROBE or config.local.json → on PATH → a WinGet
// "Gyan.FFmpeg" install (Windows keeps those off the PATH of non-login shells).
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const cfg = require("./config.cjs");
const onPath = (bin) => { const r = spawnSync(bin, ["-version"], { stdio: "ignore", windowsHide: true }); return !r.error && r.status === 0; };
function winget(bin) {
  const base = path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Packages");
  try {
    for (const d of fs.readdirSync(base)) if (/^Gyan\.FFmpeg/i.test(d))
      for (const sub of fs.readdirSync(path.join(base, d))) {
        const p = path.join(base, d, sub, "bin", bin + ".exe");
        if (fs.existsSync(p)) return p;
      }
  } catch {}
  return null;
}
function find(bin, configured) {
  if (configured) return configured;
  if (onPath(bin)) return bin;
  const w = winget(bin);
  if (w) return w;
  throw new Error(`${bin} not found: install FFmpeg (references/setup.md) or set $${bin.toUpperCase()}`);
}
module.exports = { FF: find("ffmpeg", cfg.ffmpeg), FFP: find("ffprobe", cfg.ffprobe) };
