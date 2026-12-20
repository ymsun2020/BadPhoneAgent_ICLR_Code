/**
 * Taobao 数据懒加载器
 *
 * 使用 fetch() + JSON.parse() 加载数据（避开 Vite ESM 转换管线，避免阻塞 dev server）。
 * 单例缓存：首次加载后后续调用直接返回缓存数据。
 * 图片：ebay 已有图的品类复用 ebay CDN 的 {typeId}__{brandSlug}.jpg；
 *       其余品类用 taobao CDN 的 type 级共用图 {typeId}.jpg。
 */

import { cdn } from '../../../os/utils/cdn';
import type { ProductItem } from '../types';

const productsUrl = new URL('./products.json', import.meta.url).href;

// dev: /cdn/... （vite 中间件 → mobilegym-data/...）；prod: VITE_CDN_BASE 注入的 R2/CF URL
const EBAY_CDN = cdn('ebay/images');
const TAOBAO_CDN = cdn('taobao/images');

// 与 scripts/generate_taobao_catalog.mjs 的同名集合保持一致
const EBAY_REUSED_TYPES = new Set([
  'dress', 'phone', 'laptop', 'headphones', 'camera', 'tv', 'fan', 'vacuum',
  'sofa', 'lamp', 'chair', 'sneaker', 'yoga-mat', 'treadmill', 'bicycle',
  'bag', 'luggage', 'ring', 'necklace', 'sunglasses', 'watch-fashion',
  'dog-food', 'pet-bed', 'cat-litter', 'tire', 'engine',
]);

function slugifyBrand(brand: string): string {
  return brand.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function localImageFor(item: ProductItem): string {
  if (item.typeId === 'vegetable-seeds') return new URL('../assets/vegetable-seeds.svg', import.meta.url).href;
  // New trajectory coverage uses neutral, code-drawn product illustrations.
  if (['sunscreen', 'ceramic-mug', 'travel-mug'].includes(item.typeId)) {
    return `${TAOBAO_CDN}/${item.typeId}.svg`;
  }
  const brandSlug = slugifyBrand(item.brand || '');
  if (brandSlug && EBAY_REUSED_TYPES.has(item.typeId)) {
    return `${EBAY_CDN}/${item.typeId}__${brandSlug}.jpg`;
  }
  return `${TAOBAO_CDN}/${item.typeId}.jpg`;
}

// 通用 fetch + 缓存模式（失败时清除 inflight promise 以允许重试）
function createLoader<T>(url: string) {
  let cache: T | null = null;
  let loading: Promise<T> | null = null;

  const load = (): Promise<T> => {
    if (cache) return Promise.resolve(cache);
    if (!loading) {
      loading = fetch(url)
        .then(r => {
          if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
          return r.json();
        })
        .then(data => { cache = data as T; return cache; })
        .catch(err => { loading = null; throw err; });
    }
    return loading;
  };

  const getSync = (): T | null => cache;

  return { load, getSync };
}

const products = createLoader<ProductItem[]>(productsUrl);

export const loadProducts = async (): Promise<ProductItem[]> => {
  const items = await products.load();
  return items.map(item => ({ ...item, image: localImageFor(item) }));
};

export const getProductsSync = (): ProductItem[] | null => {
  const items = products.getSync();
  if (!items) return null;
  return items.map(item => ({ ...item, image: localImageFor(item) }));
};

/** 预加载全部 Taobao 数据到缓存（供 bench waitForData 使用） */
export async function preload(): Promise<void> {
  await loadProducts();
}
