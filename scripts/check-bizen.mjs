import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync('dist/bizen/index.html','utf8');
const ids=[...html.matchAll(/id="([^"]+)"/g)].map(x=>x[1]);
for(const match of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(match[1]),match[1]);
for(const match of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
 const target='dist'+match[1];
 assert(fs.existsSync(target)||fs.existsSync(target+'index.html'),target);
}
assert(html.includes('https://kakuyu.com/bizen/'));
assert(!html.includes('editor@example.com'));
for(const removed of ['id="collection"','id="contact"','Request the Catalogue','Get in Touch','being prepared','not yet open']) assert(!html.includes(removed),removed);
for(const file of ['dist/index.html','dist/ja/index.html']) assert(fs.readFileSync(file,'utf8').includes('href="/bizen/"'));
console.log('Verified assets, article URLs, anchors, canonical and bilingual site navigation.');
