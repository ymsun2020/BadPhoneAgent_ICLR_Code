// 按给定的随机种子和每类商品数量生成淘宝商品目录。
import fs from 'fs';
import path from 'path';

const root = path.resolve(process.cwd(), 'apps', 'Taobao', 'data');
const categoriesPath = path.join(root, 'categories.json');
const productsPath = path.join(root, 'products.json');
const cdnRoot = path.resolve(process.cwd(), 'mobilegym-data');

const params = Object.fromEntries(
  process.argv.slice(2).map(arg => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, v ?? true];
  })
);

const perType = Number(params.perType ?? 8);
const seedBase = Number(params.seed ?? 42);

// 与 data/loader.ts 的 EBAY_REUSED_TYPES 保持一致：这些 type 复用 ebay 的 {typeId}__{brand}.jpg 图
const EBAY_REUSED_TYPES = new Set([
  'dress', 'phone', 'laptop', 'headphones', 'camera', 'tv', 'fan', 'vacuum',
  'sofa', 'lamp', 'chair', 'sneaker', 'yoga-mat', 'treadmill', 'bicycle',
  'bag', 'luggage', 'ring', 'necklace', 'sunglasses', 'watch-fashion',
  'dog-food', 'pet-bed', 'cat-litter', 'tire', 'engine',
]);

const LOCATIONS = ['浙江杭州', '广东深圳', '上海', '江苏南京', '广东广州', '北京', '福建泉州', '四川成都'];
const TITLE_PREFIXES = ['官方正品', '旗舰店直发', '新品上市', '爆款热卖', '品牌直营'];
const TITLE_SUFFIXES = ['2026新款', '顺丰包邮', '限时特惠', '正品保障', '当天发货'];

// 弱品牌品类（中文品牌）的店铺后缀
function shopNameFor(brand) {
  return /^[\x00-\x7F&]+$/.test(brand) ? `${brand}官方旗舰店` : `${brand}旗舰店`;
}

function slugifyBrand(brand) {
  return brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function randFactory(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const rand = randFactory(seedBase);

function assertImageExists(typeId, brand) {
  const brandSlug = slugifyBrand(brand);
  const file = EBAY_REUSED_TYPES.has(typeId) && brandSlug
    ? path.join(cdnRoot, 'ebay', 'images', `${typeId}__${brandSlug}.jpg`)
    : path.join(cdnRoot, 'taobao', 'images', `${typeId}.jpg`);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing image for type=${typeId} brand=${brand}: ${file}`);
  }
}

function generate() {
  const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
  const items = [];
  let id = 1001;

  for (const cat of categories) {
    for (const type of cat.types) {
      const brands = type.brands;
      for (const brand of brands) assertImageExists(type.id, brand);

      for (let i = 0; i < perType; i++) {
        const brand = brands[i % brands.length];
        const tier = 1 + (i % 4);
        const price = Math.round((type.priceBase * (0.7 + tier * 0.18) + rand() * type.priceBase * 0.12) * 10) / 10;
        const originalPrice = Math.round(price * (1.15 + rand() * 0.25) * 10) / 10;
        const hasCoupon = rand() > 0.6;
        const couponAmount = Math.max(5, Math.round(price * (0.03 + rand() * 0.05)));
        const sales = Math.floor(50 + rand() * (price > 1000 ? 5000 : 50000));
        const location = LOCATIONS[Math.floor(rand() * LOCATIONS.length)];
        const freeShipping = rand() > 0.15;
        const rating = Math.round((4.5 + rand() * 0.5) * 10) / 10;
        const reviewCount = Math.floor(20 + rand() * 20000);

        const marketing = [...type.marketing];
        const m1 = marketing.splice(Math.floor(rand() * marketing.length), 1)[0];
        const m2 = marketing.splice(Math.floor(rand() * marketing.length), 1)[0];
        const prefix = TITLE_PREFIXES[Math.floor(rand() * TITLE_PREFIXES.length)];
        const suffix = TITLE_SUFFIXES[Math.floor(rand() * TITLE_SUFFIXES.length)];
        const title = `${prefix} ${brand}${type.label} ${m1} ${m2} ${suffix}`;

        items.push({
          id: `t${id++}`,
          title,
          categoryId: cat.id,
          categoryLabel: cat.label,
          typeId: type.id,
          typeLabel: type.label,
          brand,
          shopId: `shop-${slugifyBrand(brand) || brand}`,
          shopName: shopNameFor(brand),
          price,
          originalPrice,
          couponLabel: hasCoupon ? `领券立减¥${couponAmount}` : undefined,
          sales,
          location,
          freeShipping,
          rating,
          reviewCount,
          skuSpecs: type.specs,
          image: `./images/${type.id}.jpg`,
        });
      }
    }
  }

  // Preserve the small, explicit fixtures used to replay native search paths.
  const trajectoryItems = JSON.parse(fs.readFileSync(path.join(root, 'trajectoryProducts.json'), 'utf8'));
  for (const item of trajectoryItems) {
    const image = path.join(cdnRoot, 'taobao', item.image.replace(/^\.\//, ''));
    if (!fs.existsSync(image)) throw new Error(`Missing trajectory illustration: ${image}`);
    if (items.some(existing => existing.id === item.id)) throw new Error(`Duplicate product ID: ${item.id}`);
    items.push(item);
  }
  fs.writeFileSync(productsPath, JSON.stringify(items, null, 2) + '\n');
  console.log(`Generated ${items.length} items into ${productsPath}`);
}

generate();
