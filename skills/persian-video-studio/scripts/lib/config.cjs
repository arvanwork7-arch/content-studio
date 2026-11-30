// Machine paths for every script in this skill, resolved in this order:
//   environment variable → config.local.json (skill root, per machine, never shared) → ~/.persian-video-studio/…
const fs = require("fs"), path = require("path"), os = require("os");
const root = path.resolve(__dirname, "../..");
let local = {};
try { local = JSON.parse(fs.readFileSync(path.join(root, "config.local.json"), "utf8")); } catch {}
const home = path.join(os.homedir(), ".persian-video-studio");
module.exports = {
  root,
  ffmpeg: process.env.FFMPEG || local.ffmpeg,
  ffprobe: process.env.FFPROBE || local.ffprobe,
  // models/: rvm_resnet50_fp32.onnx, whisper/ (faster-whisper cache)
  models: process.env.PVS_MODELS || local.models || path.join(home, "models"),
  // a node_modules folder that contains onnxruntime-node (for RVM)
  nodeModules: process.env.PVS_NODE_MODULES || local.nodeModules || path.join(home, "node_modules"),
  // python of the faster-whisper venv
  whisperPython: process.env.PVS_WHISPER_PY || local.whisperPython || path.join(home, "whisper-venv", process.platform === "win32" ? "Scripts/python.exe" : "bin/python"),
};
