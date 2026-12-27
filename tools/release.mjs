// 產生 version.json：插件靠它知道有沒有新版、要換哪些檔案。
// 用法：在 git 資料夾先提交這次的修改，再執行
//   node tools/release.mjs "只有程式改版才寫的一句話"
// 然後把 version.json 另外提交一次、推 main。檔案固定從前一次提交下載，不會讀到更新到一半的內容。
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import vm from "node:vm";

const git = (...a) => execFileSync("git", a, { maxBuffer: 1 << 28 });
if (git("status", "--porcelain").toString().trim()) throw new Error("還有沒提交的修改");
const ctx = { self: {}, TextEncoder, TextDecoder };
vm.runInNewContext(fs.readFileSync("update.js", "utf8"), ctx);
const { version } = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
let old = {};
try { old = JSON.parse(fs.readFileSync("version.json", "utf8")); } catch {}
const note = process.argv[2] || (old.version === version ? old.note : "") || "";
if (old.version !== version && !note) throw new Error("換了版本號，要寫一句改了什麼");
const files = Object.fromEntries(git("ls-tree", "-r", "-z", "--name-only", "HEAD").toString().split("\0")
  .filter(p => p && !p.startsWith(".") && p !== "version.json")
  .map(p => [p, createHash("sha256").update(git("show", "HEAD:" + p)).digest("hex")]));
const info = { version, build: new Date().toISOString().slice(0, 19) + "Z", commit: git("rev-parse", "HEAD").toString().trim(), note, files };
if (!ctx.self.RadarUpdate.parseInfo(info)) throw new Error("產生的 version.json 格式不對");
fs.writeFileSync("version.json", JSON.stringify(info, null, 1) + "\n");
console.log(version, info.build, Object.keys(files).length + " 個檔案");
