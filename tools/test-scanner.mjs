import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sandbox = { URL, AbortController, setTimeout, clearTimeout, Date, Math, String, Set, Map, Promise, RegExp, Error };
sandbox.self = sandbox;
vm.runInNewContext(fs.readFileSync(new URL('../source-scanner.js', import.meta.url), 'utf8'), sandbox);
const scanner = sandbox.OpenCallScanner;
assert.ok(scanner, 'scanner API should be exported');

const html = `<!doctype html><html><head><title>Photography Open Calls</title></head><body>
  <article><h2>Photography Open Call 2027</h2><p>Photographers worldwide may submit a project.</p><a href="https://example.org/call?utm_source=test">Apply now</a></article>
  <article><h2>Painting Prize</h2><p>Open call for painting and sculpture.</p><a href="https://example.org/painting">Read details</a></article>
  <article><h2>Photobook Dummy Award 2027</h2><p>Photographers submit a dummy book.</p><a href="https://example.org/photobook-rules.pdf">Application guidelines</a></article>
</body></html>`;
const photoSource = { id: 'test-photo', tags: ['photo'], defaultCategory: 'photo' };
const anchors = scanner.parseAnchors(html, 'https://example.org/opportunities', photoSource, 'Photography Open Calls');
assert.equal(anchors.length, 2, 'photography and photobook opportunities should be discovered, unrelated painting should be excluded');
assert.equal(anchors[0].category, 'photo');
assert.equal(anchors[0].url, 'https://example.org/call');
assert.match(anchors[0].title, /Apply now|Photography Open Call/i);
assert.equal(anchors[1].url, 'https://example.org/photobook-rules.pdf');

const feed = `<?xml version="1.0"?><rss><channel><item><title>Photobook Dummy Award 2027</title><link>https://books.example/award</link><description>Open for unpublished photobook dummies.</description><pubDate>Tue, 16 Dec 2026 08:00:00 GMT</pubDate></item></channel></rss>`;
const bookSource = { id: 'test-book', tags: ['photobook'] };
const feedItems = scanner.parseFeed(feed, 'https://books.example/feed.xml', bookSource);
assert.equal(feedItems.length, 1);
assert.equal(feedItems[0].category, 'photobook');
assert.equal(scanner.canonicalUrl('https://example.org/call/?utm_campaign=x'), 'https://example.org/call');
assert.notEqual(scanner.canonicalUrl('https://example.org/Photo/Call'), scanner.canonicalUrl('https://example.org/photo/call'),
  'canonical URLs must preserve case-sensitive paths');
const jsonLd = `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Event","name":"Photography Exhibition Open Call 2027","description":"Photographers may submit a series","url":"https://example.org/call-2027"}</script>`;
assert.equal(scanner.parseJsonLd(jsonLd, 'https://example.org/', photoSource).length, 1,
  'JSON-LD opportunity metadata should be discovered');
const sitemap = `<?xml version="1.0"?><urlset><url><loc>https://example.org/open-call/2027</loc><lastmod>2026-12-15</lastmod></url></urlset>`;
assert.equal(scanner.sitemapLocations(sitemap)[0].url, 'https://example.org/open-call/2027',
  'sitemap URLs should be extracted');

const curatorSource = { id: 'test-curator', tags: ['curator'] };
assert.equal(scanner.classify('Curatorial Residency 2027', curatorSource).category, 'curator');
assert.equal(scanner.classify('Sculpture open call 2027', { tags: ['photo'] }), null);
const contestHtml = `<article><h2>World Photography Contest 2027</h2><p>International photographers can enter this competition.</p><a href="https://example.org/contest">Enter now</a></article>`;
assert.equal(scanner.parseAnchors(contestHtml, 'https://example.org/opportunities', { tags: ['photo'] }, 'Photography').length, 1,
  'photo contests should be discoverable even when the page does not say open call');
console.log('Source scanner tests passed (HTML relevance, RSS parsing, taxonomy, canonical URL).');

// Exercise the complete fetch/scan pipeline with a deterministic mock response.
const scanSandbox = {
  URL, AbortController, setTimeout, clearTimeout, Date, Math, String, Set, Map,
  Promise, RegExp, Error,
  fetch: async (url) => ({
    ok: true,
    status: 200,
    url: String(url),
    headers: { get: (name) => name.toLowerCase() === 'content-type' ? 'text/html; charset=utf-8' : null },
    text: async () => `<!doctype html><html><body>
      <article><h2>Photography Exhibition Open Call 2027 Alpha</h2><p>Photographers may submit a series.</p><a href="https://scan.example/calls/alpha">Apply now</a></article>
      <article><h2>Photography Residency 2027 Beta</h2><p>Photography artists may apply.</p><a href="https://scan.example/calls/beta">Read details</a></article>
      <article><h2>Photobook Dummy Award 2027 Gamma</h2><p>Unpublished photobook dummies are accepted.</p><a href="https://scan.example/calls/gamma">Submission details</a></article>
    </body></html>`
  })
};
scanSandbox.self = scanSandbox;
vm.runInNewContext(fs.readFileSync(new URL('../source-scanner.js', import.meta.url), 'utf8'), scanSandbox);
const liveScan = await scanSandbox.OpenCallScanner.scanSources([
  { id: 'mock-source', name: 'Mock Photography Source', url: 'https://scan.example/opportunities', tags: ['photo', 'photobook', 'residency'], scanMethod: 'official' }
], { concurrency: 1, timeoutMs: 3000, childLimit: 0 });
assert.equal(liveScan.scanned, 1, 'one source should be scanned');
assert.equal(liveScan.results[0].status, 'ok', 'successful HTTP response should be marked ok');
assert.equal(liveScan.candidates.length, 3, 'full scan pipeline should return three distinct opportunity leads');
assert.deepEqual([...new Set(liveScan.candidates.map(x => x.category))].sort(), ['photo', 'photobook', 'residency']);
console.log('Source scanner integration test passed (mock fetch, source scan, candidate collection).');

// Verify the fallback discovery path: homepage -> robots.txt -> sitemap -> opportunity page.
const sitemapSandbox = {
  URL, AbortController, setTimeout, clearTimeout, Date, Math, String, Set, Map,
  Promise, RegExp, Error,
  fetch: async (url) => {
    const u = String(url);
    let body = '', contentType = 'text/html; charset=utf-8';
    if (u.endsWith('/opportunities')) body = '<!doctype html><html><head><title>Photo Centre Opportunities</title></head><body><p>News and resources.</p></body></html>';
    else if (u.endsWith('/robots.txt')) { body = 'User-agent: *\nSitemap: https://sitemap.example/sitemap.xml'; contentType = 'text/plain'; }
    else if (u.endsWith('/sitemap.xml')) { body = '<urlset><url><loc>https://sitemap.example/open-call/photography-2027</loc><lastmod>2026-12-15</lastmod></url></urlset>'; contentType = 'application/xml'; }
    else if (u.includes('/open-call/photography-2027')) body = `<script type="application/ld+json">{"@type":"Event","name":"Photography Exhibition Open Call 2027 Delta","description":"Photographers may submit work","url":"https://sitemap.example/submit/delta"}</script>`;
    else return { ok: false, status: 404, url: u, headers: { get: () => contentType }, text: async () => '' };
    return { ok: true, status: 200, url: u, headers: { get: () => contentType }, text: async () => body };
  }
};
sitemapSandbox.self = sitemapSandbox;
vm.runInNewContext(fs.readFileSync(new URL('../source-scanner.js', import.meta.url), 'utf8'), sitemapSandbox);
const sitemapResult = await sitemapSandbox.OpenCallScanner.scanSources([
  { id: 'sitemap-source', name: 'Photography Centre', url: 'https://sitemap.example/opportunities', tags: ['photo'], defaultCategory: 'photo', scanMethod: 'official' }
], { concurrency: 1, timeoutMs: 3000, childLimit: 0, sitemapPageLimit: 1 });
assert.equal(sitemapResult.candidates.length, 1, 'Sitemap and JSON-LD opportunity fallback should find a relevant open call');
assert.equal(sitemapResult.candidates[0].url, 'https://sitemap.example/submit/delta');
console.log('Sitemap / JSON-LD fallback test passed.');

// ───── 中文、日文、韓文 ─────
{
  const fs2 = await import('node:fs'); const vm2 = await import('node:vm'); const assert2 = (await import('node:assert/strict')).default;
  const c = { self: {}, URL, console, Date }; c.self.self = c.self;
  vm2.runInNewContext(fs2.readFileSync(new URL('../source-scanner.js', import.meta.url), 'utf8'), c);
  const S = c.self.OpenCallScanner;
  const src = { id: 't', url: 'https://example.tw/', tags: ['photo', 'curator', 'residency'] };
  const far = new Date().getFullYear() + 1;
  const page = titles => `<ul>${titles.map((t, i) => `<li><a href="/n/${i}">${t}</a></li>`).join('')}</ul>`;
  const yes = [
    `${far} 攝影創作獎助徵件`, `藝術家駐村計畫公開徵選`, `青年策展人培力計畫徵件`, `${far}年度展覽申請展開始申請（不限媒材藝術創作）`,
    `アーティスト・イン・レジデンス ${far} 公募`, `写真作品募集のお知らせ`, `${far} 레지던시 입주작가 공모`, `사진 공모전 참가자 모집`,
    `攝影書徵件開始 截止日期：${far - 1911}年3月31日`
  ];
  const no = [
    `攝影獎得獎名單公布`, `駐村藝術家甄選結果公告`, `美術館志工招募`, `水墨書法比賽徵件`, `攝影展「海的記憶」開幕`, `藝術空間整修工程招標`,
    `2024 攝影徵件 截止 2024/3/1`, `更多資訊`, `小説コンクール作品募集`
  ];
  const got = S.parseAnchors(page(yes), 'https://example.tw/', src).map(x => x.title);
  assert2.equal(got.length, yes.length, `CJK 應全部抓到，漏了：${yes.filter(t => !got.includes(t)).join('、')}`);
  const bad = S.parseAnchors(page(no), 'https://example.tw/', src).map(x => x.title);
  assert2.equal(bad.length, 0, `CJK 不該抓到：${bad.join('、')}`);
  const D = s => S.findDeadline(s);
  assert2.equal(D(`截止日期：${far - 1911}年3月31日`), `${far}-03-31`);
  assert2.equal(D(`Deadline: March 5, ${far}`), `${far}-03-05`);
  assert2.equal(D(`Applications close on 5 March ${far}`), `${far}-03-05`);
  assert2.equal(D(`收件期間 ${far}/1/2 至 ${far}/2/3 止`), `${far}-02-03`);
  assert2.equal(D(`展期 ${far}/1/2`), '');
  const known = [{ id: 'a', title: '寶藏巖國際藝術村駐村徵件', url: 'https://a.tw/1', status: 'estimated' }, { id: 'b', title: '臺北國際攝影節公開徵件', url: 'https://a.tw/2', status: 'open' }];
  assert2.equal(S.matchKnown({ title: `${far} 寶藏巖國際藝術村駐村徵件`, url: 'https://a.tw/9' }, known).update.id, 'a');
  assert2.equal(S.matchKnown({ title: '台北國際攝影節公開徵件', url: 'https://a.tw/8' }, known).known, true);
  assert2.equal(S.matchKnown({ title: '高雄駁二藝術家進駐計畫徵件', url: 'https://a.tw/7' }, known), null);
  const feed = `<feed><entry><title type="html">${far} &lt;b&gt;攝影&lt;/b&gt;創作徵件</title><link href="https://www.google.com/url?rct=j&amp;sa=t&amp;url=https://site.tw/call%3Fid%3D3&amp;ct=ga"/><content type="html">不限國籍</content></entry></feed>`;
  const f = S.parseFeed(feed, 'https://www.google.com/alerts/feeds/1/2', src);
  assert2.equal(f.length, 1); assert2.equal(f[0].url, 'https://site.tw/call?id=3'); assert2.equal(f[0].title, `${far} 攝影創作徵件`);
  console.log(`CJK tests passed（抓到 ${yes.length}／排除 ${no.length}，截止日、同名比對、Google 快訊）`);

  // 轉貼來源：用 2026/12 三個公告頁的實際標題
  const Y = new Date().getFullYear(), rp = { ...src, repost: true };
  const keep = [`「${Y + 1}縫隙計畫KMFA：IN-BETWEEN」園區空間藝術徵件活動`, `「${Y + 1} Made In Taiwan-新人推薦特區」公開徵選`, `「${Y - 1910}年藝術家駐館展覽計畫」申請(6/30)`, `${Y + 1} 金車文藝中心 藝術家駐館計畫`, `${Y + 1}臺南新藝獎徵件`, `臺北市立美術館${Y + 1}申請展徵件`, `新北市立淡水古蹟博物館${Y - 1910}年度展覽申請徵件計畫`, `MoCA Studio｜MoCA Video展覽徵件中`, `${Y - 1910}年度屏東縣政府文化處展覽(策展)徵件及展覽補助計畫`, `桃園十一份美術館第四屆徵件提案`, `${Y}世安美學獎`, `${Y}策展人學院國際交流計畫`];
  const drop = [`「${Y + 1} 藝起創變：藝術教育的賦能與未來」學術研討會徵稿`, `臺灣設計研究院「臺北時裝週AW27」品牌秀、風格展及響應活動申請資訊`, `${Y}苗栗國際陶瓷競賽展徵件`, `115學年度全國學生美術比賽`, `${Y}桃城美展`, `${Y + 1}全國兒少陶藝獎徵件`, `${Y + 1} 全國學生攝影比賽`, `《科技博物》期刊徵稿`, `美學暨藝術理論專任教師徵聘公告`, `第24屆全國百號油畫大展徵件`, `2021高雄漾藝術博覽會徵件公告`, `2020視覺藝術徵件`, `消費者保護教育宣導~歡迎分享!`];
  const k2 = S.parseAnchors(page(keep), 'https://example.tw/', rp).map(x => x.title);
  assert2.equal(k2.length, keep.length, `轉貼來源漏了：${keep.filter(t => !k2.includes(t)).join('、')}`);
  assert2.equal(S.parseAnchors(page(drop), 'https://example.tw/', rp).map(x => x.title).join('、'), '');
  const dated = d => `<ul><li><span>${d}</span><a href="/n?np_id=1">視覺藝術徵件計畫公開徵選</a></li></ul>`;
  const ago = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10).replace(/-/g, '.');
  assert2.equal(S.parseAnchors(dated(ago(10)), 'https://example.tw/', rp).length, 1, '近期公告保留');
  assert2.equal(S.parseAnchors(dated(ago(200)), 'https://example.tw/', rp).length, 0, '舊公告排除');
  // 右鍵存線索
  const c1 = S.describeClip(`新竹市美術館 「策展人培力計畫」徵件延期！收件截止日期：${Y + 1}/1/15 歡迎踴躍報名`, '(3) Facebook');
  assert2.equal(c1.category, 'curator'); assert2.equal(c1.deadline, `${Y + 1}-01-15`); assert2.ok(c1.title.includes('策展人培力計畫'));
  assert2.equal(S.describeClip('', '(12) Facebook').title, '未命名線索');
  assert2.equal(S.cleanClipUrl('https://l.facebook.com/l.php?u=https%3A%2F%2Fa.tw%2Fcall%3Fid%3D2%26fbclid%3Dx&h=AT0'), 'https://a.tw/call?id=2');
  assert2.equal(S.cleanClipUrl('javascript:alert(1)'), '');
  console.log(`轉貼來源與右鍵存線索測試通過（保留 ${keep.length}／排除 ${drop.length}）`);
}
