// 下载淘宝商品目录使用的分类图片。
import fs from 'fs';
import path from 'path';

const outDir = path.resolve(process.cwd(), 'mobilegym-data', 'taobao', 'images');
fs.mkdirSync(outDir, { recursive: true });

// type 级共用图：同 type 商品共用一张（ebay 复用品类为品牌级，见 data/loader.ts）
const IMAGES = {
  'womens-coat': 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=640&q=80',
  'mens-tshirt': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=640&q=80',
  'mens-jacket': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=640&q=80',
  lipstick: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=640&q=80',
  'face-cream': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=640&q=80',
  serum: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=640&q=80',
  snack: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=640&q=80',
  nuts: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=640&q=80',
  tea: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=640&q=80',
  'baby-bottle': 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=640&q=80',
  'baby-toy': 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=640&q=80',
  'baby-clothes': 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=640&q=80',
  book: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=640&q=80',
  stationery: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=640&q=80',
};

async function download(typeId, url) {
  const dest = path.join(outDir, `${typeId}.jpg`);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 10_000) {
    console.log(`skip (exists): ${typeId}.jpg`);
    return true;
  }
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAIL ${typeId}: HTTP ${res.status}`);
    return false;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 10_000 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    console.error(`FAIL ${typeId}: not a valid JPEG (${buf.length} bytes)`);
    return false;
  }
  fs.writeFileSync(dest, buf);
  console.log(`ok: ${typeId}.jpg (${Math.round(buf.length / 1024)}KB)`);
  return true;
}

let failed = 0;
for (const [typeId, url] of Object.entries(IMAGES)) {
  if (!(await download(typeId, url))) failed++;
}
if (failed) {
  console.error(`\n${failed} image(s) failed — replace their URLs and rerun.`);
  process.exit(1);
}
console.log('\nAll images ready.');
