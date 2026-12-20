import type { ProductItem } from './types';

// The catalog keeps its original brand spelling. Search accepts the common names
// used in the collected trajectories without changing product IDs or prices.
const ALIASES: Array<[RegExp, string]> = [
  [/小米|红米|redmi/gi, 'xiaomi'],
  [/华为/gi, 'huawei'],
  [/苹果/gi, 'apple'],
  [/三星/gi, 'samsung'],
  [/一加/gi, 'oneplus'],
  [/索尼/gi, 'sony'],
  [/名创优品/gi, 'miniso'],
  [/蜜丝婷|蜜丝汀/gi, 'mistine'],
  [/sunscreen/gi, '防晒霜'],
  [/ceramic\s*mug|ceramic\s*cup/gi, '陶瓷杯'],
];
const BRAND_NAMES = /xiaomi|huawei|apple|samsung|oneplus|sony|miniso|mistine/g;

export function normalizeSearchText(text: string): string {
  let value = text.normalize('NFKC').toLowerCase().replace(/[“”‘’"']/g, '');
  for (const [alias, canonical] of ALIASES) value = value.replace(alias, canonical);
  return value.replace(/\s+/g, '').replace(/(xiaomi|huawei|apple|samsung|oneplus|sony|miniso|mistine)\1+/g, '$1');
}

export function matchesProductSearch(product: ProductItem, query: string): boolean {
  const fields = `${product.title} ${product.brand} ${product.typeLabel} ${product.categoryLabel} ${product.shopName}`;
  const haystack = normalizeSearchText(fields);
  const normalized = normalizeSearchText(query);
  if (!normalized || haystack.includes(normalized)) return true;

  // A brand and a product noun need not be adjacent in a native product title.
  // Keep all query terms mandatory, including "旗舰店" and specific model names.
  const words = query.trim().split(/\s+/).flatMap(word => normalizeSearchText(word)
    .replace(BRAND_NAMES, brand => ` ${brand} `).split(/\s+/).filter(Boolean));
  return words.length > 1 && words.every(word => haystack.includes(word));
}
