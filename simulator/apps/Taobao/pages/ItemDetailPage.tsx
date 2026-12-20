import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { IcNavBack, IcCart, IcShop, IcService, IcStar, IcCoupon, IcNavForward } from '../res/icons';
import SkuSheet from '../components/SkuSheet';
import { formatSales } from '../components/ProductCard';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { loadProducts, getProductsSync } from '../data/loader';
import type { ProductItem } from '../types';
import { useLocale } from '../../../os/locale';
import { useTaobaoStore } from '../state';
import { getQuestionFixtures } from '../data/questions';
import '../Purchase.css';

// 稳定伪随机（评价数据按商品 id 派生，刷新不变）
function stableHash(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

const REVIEWERS = ['t**8', '爱**购', '小**7', '阳**光', 'm**2', '淘**客'];
const REVIEW_TEXTS = [
  '质量很好，和描述一致，物流很快，满意！',
  '包装很仔细，用了几天没有问题，值得回购。',
  '性价比很高，客服态度也好，推荐购买。',
  '收到货比想象中好，做工不错，好评。',
];

const ItemDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { bindTap, bindBack, go } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const zh = useLocale() === 'zh-Hans';
  const questions = useTaobaoStore(st => st.questions);
  const ensureShopConversation = useTaobaoStore(st => st.ensureShopConversation);
  const [activeSection, setActiveSection] = useState('product');
  const content = useRef<HTMLDivElement>(null);
  const reviewSection = useRef<HTMLElement>(null);
  const detailSection = useRef<HTMLElement>(null);
  const shopSection = useRef<HTMLElement>(null);
  const showSection = (section: string) => {
    setActiveSection(section);
    const target = section === 'reviews' ? reviewSection.current : section === 'detail' ? detailSection.current : section === 'shop' ? shopSection.current : null;
    if (target && content.current) content.current.scrollTop += target.getBoundingClientRect().top - content.current.getBoundingClientRect().top;
    else if (content.current) content.current.scrollTop = 0;
  };

  const [allProducts, setAllProducts] = useState<ProductItem[]>(getProductsSync() ?? []);
  useEffect(() => {
    if (!allProducts.length) loadProducts().then(setAllProducts);
  }, [allProducts.length]);

  const product = useMemo(() => allProducts.find(p => p.id === id) ?? null, [allProducts, id]);

  const skuMode = useMemo(() => {
    const v = new URLSearchParams(location.search).get('sku');
    return v === 'cart' || v === 'buy' ? v : null;
  }, [location.search]);

  if (!product) {
    return (
      <div className="h-full bg-app-surface flex flex-col" data-status-bar-foreground="dark">
        <div className="pt-10 px-3 py-2 flex items-center">
          <div {...bindBack()} className="cursor-pointer p-1">
            <IcNavBack size={22} className="text-gray-800" />
          </div>
          <span className="ml-2 text-base font-medium text-gray-900">{s.item_title}</span>
        </div>
        <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
          {allProducts.length ? s.item_not_found : '...'}
        </div>
      </div>
    );
  }

  const h = stableHash(product.id);
  const positivePct = (96 + (h % 40) / 10).toFixed(1);
  const [yuan, jiao] = product.price.toFixed(2).split('.');
  const shopRating = product.rating.toFixed(1);

  return (
    <div className="h-full bg-app-bg flex flex-col relative" data-status-bar-foreground="dark">
      {/* 顶栏 */}
      <header className="flex-shrink-0 pt-10 px-3 py-2 flex items-center justify-between bg-white/95 backdrop-blur-xl z-10 border-b border-black/[0.03]">
        <div className="flex items-center">
          <div {...bindBack()} className="cursor-pointer h-8 w-8 rounded-full bg-[#f7f5f3] flex items-center justify-center active:scale-90 transition-transform">
            <IcNavBack size={22} className="text-gray-800" />
          </div>
          <span className="ml-2 text-[15px] font-semibold text-gray-900">{s.item_title}</span>
        </div>
        <div {...bindTap('item.cart.open')} className="cursor-pointer h-8 w-8 rounded-full bg-[#f7f5f3] flex items-center justify-center active:scale-90 transition-transform">
          <IcCart size={20} className="text-gray-800" />
        </div>
      </header>
      <nav className="tb-item-tabs" aria-label={zh ? '商品内容' : 'Product sections'}>{[['product', zh ? '宝贝' : 'Product'], ['reviews', zh ? '评价' : 'Reviews'], ['detail', zh ? '详情' : 'Details']].map(([section, label]) => <button key={section} aria-selected={activeSection === section} onClick={() => showSection(section)}>{label}</button>)}</nav>

      {/* 滚动内容 */}
      <div
        ref={content}
        className="flex-1 overflow-y-auto no-scrollbar"
        data-scroll-container="item_detail"
        data-scroll-direction="vertical"
      >
        {/* 主图 */}
        <div className="relative bg-[#f4f1ee]">
          <img src={product.image} className="w-full aspect-square object-cover" alt={product.typeLabel} />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2 py-1 text-[10px] text-white backdrop-blur-sm">1 / 1</span>
        </div>

        {/* 价格 + 标题 */}
        <section className="relative z-[1] -mt-4 mx-2 rounded-[18px] bg-white px-3.5 pt-3 pb-3.5 shadow-[0_5px_18px_rgba(83,45,24,0.07)]">
          <div className="mb-2 flex items-center rounded-[10px] bg-[linear-gradient(100deg,#fff0e7,#fff8f3)] px-2.5 py-2">
            <span className="rounded-[4px] bg-app-primary px-1.5 py-0.5 text-[9px] font-bold text-white">{s.item_price_tag}</span>
            <span className="ml-2 flex-1 text-[11px] font-medium text-[#b64318]">{s.item_coin_discount}</span>
            <span className="text-[10px] text-app-primary">{s.item_coupon_use}</span>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline">
              <span className="text-app-primary text-[13px] font-semibold">¥</span>
              <span className="text-app-primary text-[30px] leading-none font-black tracking-[-0.04em]">{yuan}</span>
              <span className="text-app-primary text-[13px] font-bold">.{jiao}</span>
              <span className="text-gray-400 text-[11px] line-through ml-2">¥{product.originalPrice.toFixed(2)}</span>
            </div>
            <span className="text-gray-400 text-[10px]">
              {s.item_sold.replace('{count}', formatSales(product.sales))}
            </span>
          </div>
          <h1 className="text-[15px] text-gray-950 font-semibold leading-[1.45] mt-2">
            <span className="mr-1 inline rounded-[3px] bg-app-primary px-1 py-0.5 align-[1px] text-[9px] font-bold text-white">{s.product_tmall}</span>
            {product.title}
          </h1>
          <div className="flex items-center justify-between text-[11px] text-gray-400 mt-2">
            <span className="truncate">
            {s.item_ship_from.replace('{location}', product.location)}
            {product.freeShipping ? ` · ${s.product_free_shipping}` : ''}
            </span>
            <span className="ml-2 flex-shrink-0 text-[#2f8d71]">{s.item_delivery_fast}</span>
          </div>
        </section>

        {/* 优惠券条 */}
        {product.couponLabel && (
          <section className="bg-white mt-2 mx-2 rounded-[15px] px-3.5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IcCoupon size={16} className="text-app-primary" />
              <span className="text-[13px] text-gray-800">{s.item_coupon_title}</span>
              <span className="text-[11px] text-app-primary bg-[#fff0e8] rounded-[4px] px-1.5 py-[2px]">
                {product.couponLabel}
              </span>
            </div>
            <span className="text-[13px] text-app-primary font-medium">{s.item_coupon_use}</span>
          </section>
        )}

        {/* 服务保障 */}
        <section className="bg-white mt-2 mx-2 rounded-[15px] px-3.5 py-3 flex items-center justify-between">
          <span className="text-[13px] text-gray-800">{s.item_services}</span>
          <IcNavForward size={14} className="text-gray-300" />
        </section>

        {/* SKU 选择入口 */}
        <div
          {...bindTap('item.sku.cart.open', { params: { id: product.id } })}
          className="bg-white mt-2 mx-2 rounded-[15px] px-3.5 py-3 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[13px] text-gray-400 flex-shrink-0">{s.item_sku_select}</span>
            <span className="text-[13px] text-gray-900 truncate">
              {product.skuSpecs.map(spec => spec.name).join(' / ')}
            </span>
          </div>
          <IcNavForward size={14} className="text-gray-300 flex-shrink-0" />
        </div>

        {/* 店铺卡 */}
        <section ref={shopSection} className="bg-white mt-2 mx-2 rounded-[17px] px-3.5 py-3.5 flex items-center shadow-[0_3px_12px_rgba(82,45,25,0.04)]">
          <div className="w-12 h-12 rounded-[15px] bg-gradient-to-br from-[var(--app-c-brand-gradient-from)] to-[var(--app-c-brand-gradient-to)] flex items-center justify-center flex-shrink-0 shadow-[0_4px_10px_rgba(255,80,0,0.2)]">
            <span className="text-white text-lg font-bold">{product.shopName.charAt(0)}</span>
          </div>
          <div className="ml-3 flex-1 min-w-0">
            <div className="text-[14px] text-gray-950 font-semibold truncate">{product.shopName}</div>
            <div className="flex items-center gap-1 mt-0.5">
              <IcStar size={12} className="text-app-primary fill-current" />
              <span className="text-[10px] text-gray-500">{s.item_shop_rating.replace('{rating}', shopRating)} · {s.item_shop_fans}</span>
            </div>
          </div>
          <span className="text-[11px] text-app-primary bg-[#fff0e8] rounded-full px-3 py-1.5 flex-shrink-0 font-medium">
            {s.item_shop_enter}
          </span>
        </section>

        {/* 评价摘要 */}
        <section ref={reviewSection} className="bg-white mt-2 mx-2 rounded-[17px] px-3.5 py-3">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] text-gray-950 font-bold">{s.item_reviews_title}</span>
              <span className="text-xs text-gray-400">({formatSales(product.reviewCount)})</span>
            </div>
            <div className="flex items-center text-xs text-app-primary">
              {s.item_reviews_rate.replace('{pct}', positivePct)}
              <IcNavForward size={12} className="ml-0.5" />
            </div>
          </div>
          {[0, 1].map(i => {
            const reviewer = REVIEWERS[(h + i) % REVIEWERS.length];
            const text = REVIEW_TEXTS[(h + i) % REVIEW_TEXTS.length];
            return (
              <div key={i} className="py-2 border-t border-gray-50">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-[8px] bg-[#f3efec] flex items-center justify-center text-[10px] text-gray-500">
                    {reviewer.charAt(0)}
                  </div>
                  <span className="text-xs text-gray-500">{reviewer}</span>
                </div>
                <p className="text-[13px] text-gray-800 leading-relaxed">{text}</p>
              </div>
            );
          })}
        </section>

        <section className="tb-item-questions">
          <button {...bindTap<HTMLButtonElement>('item.questions.open', { params: { id: product.id } })}><span>{zh ? '问大家' : 'Questions'} ({questions.filter(q => q.productId === product.id).length + getQuestionFixtures(product, zh).length})</span><IcNavForward size={15}/></button>
          <p>{questions.find(q => q.productId === product.id)?.text ?? getQuestionFixtures(product, zh)[0].text}</p>
        </section>
        {/* 图文详情 */}
        <section ref={detailSection} className="bg-white mt-2 pb-3">
          <div className="flex items-center justify-center py-3">
            <span className="w-8 h-px bg-gray-200" />
            <span className="mx-3 text-[13px] text-gray-500">{s.item_detail_section}</span>
            <span className="w-8 h-px bg-gray-200" />
          </div>
          <img src={product.image} className="w-full object-cover" alt={product.typeLabel} loading="lazy" />
          <div className="px-4 py-3 text-[13px] text-gray-700 leading-relaxed">
            {product.title} — {product.brand} {product.typeLabel}。{product.shopName}发货，
            {product.freeShipping ? '全国包邮，' : ''}支持七天无理由退换。
          </div>
          <img src={product.image} className="w-full object-cover" alt={product.typeLabel} loading="lazy" />
        </section>
      </div>

      {/* 底部操作条（flex 布局，禁 position:fixed） */}
      <div className="tb-item-footer flex-shrink-0 bg-white/95 backdrop-blur-xl border-t border-black/[0.04] px-2.5 py-2 flex items-center gap-1.5 shadow-[0_-7px_20px_rgba(67,41,27,0.035)]">
        <button onClick={() => showSection('shop')} className="flex flex-col items-center px-2">
          <IcShop size={18} className="text-gray-600" />
          <span className="text-[10px] text-gray-500 mt-0.5">{s.item_bar_shop}</span>
        </button>
        <button onClick={() => go('item.chat.open', { id: ensureShopConversation(product.shopId, product.shopName) })} className="flex flex-col items-center px-2">
          <IcService size={18} className="text-gray-600" />
          <span className="text-[10px] text-gray-500 mt-0.5">{s.item_bar_service}</span>
        </button>
        <button
          {...bindTap<HTMLButtonElement>('item.sku.cart.open', { params: { id: product.id } })}
          className="flex-1 h-10 rounded-full text-white text-[13px] font-bold bg-[linear-gradient(135deg,#ff9a18,#ff7200)] active:scale-[0.98] transition-transform"
        >
          {s.item_add_to_cart}
        </button>
        <button
          {...bindTap<HTMLButtonElement>('item.sku.buy.open', { params: { id: product.id } })}
          className="flex-1 h-10 rounded-full text-white text-[13px] font-bold bg-[linear-gradient(135deg,#ff5c22,#ff2f0a)] active:scale-[0.98] transition-transform"
        >
          {s.item_buy_now}
        </button>
      </div>

      {/* SKU 弹层（URL ?sku= 驱动） */}
      {skuMode && <SkuSheet product={product} mode={skuMode} />}
    </div>
  );
};

export default ItemDetailPage;
