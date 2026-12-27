// Keep optional host permissions in manifest.json aligned with scannable SOURCES.
// This intentionally grants only exact HTTPS origins present in data.js.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(dir);
const ctx = { self: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), ctx);
const sources = ctx.self.SOURCES;
if (!Array.isArray(sources)) throw new Error('data.js 沒有有效的 self.SOURCES');
const manifestPath = path.join(root, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const staticPermissions = new Set(manifest.host_permissions || []);
// Google 快訊 RSS：使用者自己加快訊時才會要求授權
const EXTRA = ['https://www.google.com/*'];
const optional = [...new Set([...sources
  .filter(s => s && s.url && s.scanMethod !== 'manual' && s.readable !== false)
  .map(s => `${new URL(s.url).origin}/*`), ...EXTRA]
  .filter(pattern => !staticPermissions.has(pattern)))].sort();
manifest.optional_host_permissions = optional;
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`已同步 ${optional.length} 個精確網域權限；未要求所有網站的廣泛權限。`);
