// Integrated loudness (LUFS) and true-peak of a media file, read from ffmpeg's ebur128 filter.
const { spawnSync } = require("child_process");
const { FF } = require("./ff.cjs");
module.exports = function loudness(file) {
  const r = spawnSync(FF, ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 26 });
  const s = r.stderr || "";
  const I = s.match(/I:\s+(-?[\d.]+) LUFS/g), P = s.match(/Peak:\s+(-?[\d.]+) dBFS/g);
  return { lufs: I ? +I.at(-1).match(/-?[\d.]+/)[0] : NaN, peak: P ? +P.at(-1).match(/-?[\d.]+/)[0] : NaN };
};
