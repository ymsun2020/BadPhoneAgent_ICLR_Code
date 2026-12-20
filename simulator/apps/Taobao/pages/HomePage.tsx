import React, { useEffect, useMemo, useState } from 'react';
import { ScanLine } from 'lucide-react';
import { IcCamera } from '../res/icons';
import { IconRenderer } from '../components/IconRenderer';
import { CATEGORY_GRID } from '../constants';
import TabBar from '../components/TabBar';
import ProductCard from '../components/ProductCard';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useLocale } from '../../../os/locale';
import { loadProducts, getProductsSync } from '../data/loader';
import type { ProductItem } from '../types';
import './Browse.css';

function sampleFeed(products: ProductItem[], count: number): ProductItem[] {
  if (products.length <= count) return products;
  const stride = Math.floor(products.length / count);
  const feed: ProductItem[] = [];
  for (let i = 3; feed.length < count && i < products.length; i += stride) feed.push(products[i]);
  return feed;
}

const HomePage: React.FC = () => {
  const { bindTap } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const en = useLocale() === 'en';
  const [allProducts, setAllProducts] = useState<ProductItem[]>(getProductsSync() ?? []);
  useEffect(() => {
    if (!allProducts.length) loadProducts().then(setAllProducts);
  }, [allProducts.length]);
  const feed = useMemo(() => sampleFeed(allProducts, 24), [allProducts]);
  const promoItems = useMemo(() => [
    allProducts.find(p => p.typeId === 'phone'),
    allProducts.find(p => p.typeId === 'headphones'),
    allProducts.find(p => p.typeId === 'watch-fashion'),
  ].filter((p): p is ProductItem => Boolean(p)), [allProducts]);
  const promoTitles = [s.home_promo_live_title, s.home_promo_subsidy_title, en ? 'Flash deals' : '淘宝秒杀'];

  return (
    <div className="tb-browse tb-home" data-status-bar-foreground="dark">
      <header className="tb-home-header">
        <nav className="tb-home-tabs no-scrollbar" aria-label={en ? 'Shopping categories' : '购物频道'}>
          <span>{s.home_top_following}</span>
          <span className="is-active">{s.home_top_recommend}</span>
          <span>{en ? 'Flash' : '闪购'}</span>
          <span className="tb-home-delivery">{en ? 'Delivery' : '外卖'}</span>
          <button {...bindTap<HTMLButtonElement>('home.category.open', { params: { category: 'digital' } })}>{en ? 'Digital' : '数码'}</button>
          <button {...bindTap<HTMLButtonElement>('home.category.open', { params: { category: 'womens' } })}>{en ? 'Fashion' : '穿搭'}</button>
          <button {...bindTap<HTMLButtonElement>('home.category.open', { params: { category: 'home' } })}>{en ? 'Home' : '家居'}</button>
        </nav>
        <button {...bindTap<HTMLButtonElement>('home.search.open')} className="tb-home-search" aria-label={s.home_search_placeholder}>
          <ScanLine size={24} className="tb-home-scan" />
          <span className="tb-home-query">{s.home_search_placeholder}</span>
          <IcCamera size={23} className="text-gray-400" />
          <span className="tb-search-submit">{s.home_search_button}</span>
        </button>
      </header>
      <main className="tb-home-content no-scrollbar" data-scroll-container="home_content" data-scroll-direction="vertical">
        <section className="tb-home-categories no-scrollbar" data-scroll-direction="horizontal" aria-label={en ? 'Categories' : '商品分类'}>
          {CATEGORY_GRID.map(cat => (
            <button key={cat.id} {...bindTap<HTMLButtonElement>('home.category.open', { params: { category: cat.id } })}>
              <span className="tb-home-category-icon" style={{ background: `linear-gradient(155deg, ${cat.color}, ${cat.color}c9)` }}>
                <IconRenderer name={cat.icon} size={27} color="#fff" strokeWidth={2} />
              </span>
              <span>{cat.label}</span>
            </button>
          ))}
        </section>
        <div className="tb-home-page-dots" aria-hidden="true"><i /><i /></div>
        <section className="tb-home-promos">
          {promoItems.map((product, i) => (
            <button key={product.id} {...bindTap<HTMLButtonElement>('home.item.open', { params: { id: product.id } })} className="tb-home-promo">
              <strong>{promoTitles[i]}</strong>
              <img src={product.image} alt={product.typeLabel} />
              <span><small>¥</small>{product.price}<small>{en ? ' Deal' : ' 好价'}</small></span>
            </button>
          ))}
        </section>
        <section className="tb-home-event">
          <div className="tb-home-event-heading"><strong>{en ? 'Great finds' : '好物精选'}</strong><span>{en ? 'Discover your next favorite' : '大牌好物 天天有惊喜'}</span></div>
          <div className="tb-home-event-items">
            {feed.slice(0, 4).map(product => (
              <button key={product.id} {...bindTap<HTMLButtonElement>('home.item.open', { params: { id: product.id } })}>
                <img src={product.image} alt={product.typeLabel} />
                <span>¥{product.price}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="tb-home-feed" aria-label={s.home_feed_title}>
          {feed.map(product => (
            <button key={product.id} {...bindTap<HTMLButtonElement>('home.item.open', { params: { id: product.id } })} className="tb-product-link">
              <ProductCard product={product} />
            </button>
          ))}
        </section>
      </main>
      <TabBar />
    </div>
  );
};

export default HomePage;
