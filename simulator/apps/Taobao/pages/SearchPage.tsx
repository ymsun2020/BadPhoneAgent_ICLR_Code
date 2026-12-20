import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpLeft, Grid2X2, List, X } from 'lucide-react';
import { useLocale } from '../../../os/locale';
import './Browse.css';
import { IcNavBack, IcSearch, IcCamera, IcFilter, IcExpand } from '../res/icons';
import ProductCard from '../components/ProductCard';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { loadProducts, getProductsSync } from '../data/loader';
import { useTaobaoStore, type TaobaoSortOption } from '../state';
import type { ProductItem } from '../types';
import { matchesProductSearch, normalizeSearchText } from '../searchMatching';

// ── 过滤 / 排序（bench 判定器需与此逻辑保持镜像） ──────────────

interface FilterState {
  query: string;
  categoryId: string | null;
  priceMin: string;
  priceMax: string;
  freeShippingOnly: boolean;
}

function filterProducts(products: ProductItem[], f: FilterState): ProductItem[] {
  const min = f.priceMin ? parseFloat(f.priceMin) : undefined;
  const max = f.priceMax ? parseFloat(f.priceMax) : undefined;
  return products.filter(p => {
    if (f.categoryId && p.categoryId !== f.categoryId) return false;
    if (f.freeShippingOnly && !p.freeShipping) return false;
    if (min !== undefined && p.price < min) return false;
    if (max !== undefined && p.price > max) return false;
    if (!matchesProductSearch(p, f.query)) return false;
    return true;
  });
}

function sortProducts(products: ProductItem[], sort: TaobaoSortOption): ProductItem[] {
  const sorted = [...products];
  switch (sort) {
    case 'sales': sorted.sort((a, b) => b.sales - a.sales); break;
    case 'priceAsc': sorted.sort((a, b) => a.price - b.price); break;
    case 'priceDesc': sorted.sort((a, b) => b.price - a.price); break;
  }
  return sorted;
}

// ── 主组件 ─────────────────────────────────────────────────────

const SearchPage: React.FC = () => {
  const { bindTap, bindBack, go, back } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const en = useLocale() === 'en';
  const inputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();

  const recentSearches = useTaobaoStore(st => st.recentSearches);
  const addRecentSearch = useTaobaoStore(st => st.addRecentSearch);
  const clearRecentSearches = useTaobaoStore(st => st.clearRecentSearches);
  const setSearchCurrent = useTaobaoStore(st => st.setSearchCurrent);
  const recordSearchSnapshot = useTaobaoStore(st => st.recordSearchSnapshot);

  const [allProducts, setAllProducts] = useState<ProductItem[]>(getProductsSync() ?? []);
  useEffect(() => {
    if (!allProducts.length) loadProducts().then(setAllProducts);
  }, [allProducts.length]);

  // URL 驱动的离散状态
  const urlParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const isResults = urlParams.get('view') === 'results';
  const isFilterOpen = urlParams.get('filter') === 'open';
  const query = urlParams.get('q') ?? '';
  const categoryId = urlParams.get('category');

  // 表单输入态（本地 state）
  const [inputValue, setInputValue] = useState(query);
  const [sortOption, setSortOption] = useState<TaobaoSortOption>('default');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [freeShippingOnly, setFreeShippingOnly] = useState(false);
  const [layoutOverride, setLayoutOverride] = useState<'grid' | 'list' | null>(null);
  // 筛选抽屉内的草稿（点确定才生效）
  const [draftMin, setDraftMin] = useState('');
  const [draftMax, setDraftMax] = useState('');
  const [draftFreeShipping, setDraftFreeShipping] = useState(false);

  useEffect(() => {
    if (!isFilterOpen) return;
    setDraftMin(priceMin);
    setDraftMax(priceMax);
    setDraftFreeShipping(freeShippingOnly);
  }, [isFilterOpen, priceMin, priceMax, freeShippingOnly]);

  // 新查询到达时重置筛选与排序
  const lastQueryKeyRef = useRef(`${query}|${categoryId ?? ''}`);
  useEffect(() => {
    const key = `${query}|${categoryId ?? ''}`;
    if (lastQueryKeyRef.current !== key) {
      lastQueryKeyRef.current = key;
      setSortOption('default');
      setLayoutOverride(null);
      setPriceMin('');
      setPriceMax('');
      setFreeShippingOnly(false);
    }
    setInputValue(query);
  }, [query, categoryId]);

  const filters: FilterState = useMemo(
    () => ({ query, categoryId, priceMin, priceMax, freeShippingOnly }),
    [query, categoryId, priceMin, priceMax, freeShippingOnly],
  );

  const results = useMemo(
    () => sortProducts(filterProducts(allProducts, filters), sortOption),
    [allProducts, filters, sortOption],
  );

  // ── store 快照同步（判题面） ──
  const first = results.length ? results[0] : null;
  useEffect(() => {
    if (!isResults) return;
    setSearchCurrent({
      query,
      categoryId,
      sortOption,
      priceMin,
      priceMax,
      freeShippingOnly,
      resultsCount: results.length,
      firstTitle: first?.title ?? null,
      firstPriceCents: first ? Math.round(first.price * 100) : null,
    });
  }, [isResults, query, categoryId, sortOption, priceMin, priceMax, freeShippingOnly, results.length, first, setSearchCurrent]);

  // 结果稳定 500ms 后记录快照（保证 history 覆盖对比类任务）
  useEffect(() => {
    if (!isResults || (!query && !categoryId)) return;
    const t = window.setTimeout(() => recordSearchSnapshot(), 500);
    return () => window.clearTimeout(t);
  }, [isResults, query, categoryId, sortOption, priceMin, priceMax, freeShippingOnly, recordSearchSnapshot]);

  const doSubmit = () => {
    const q = inputValue.trim();
    if (!q) return;
    inputRef.current?.blur();
    addRecentSearch(q);
    go('search.submit', { q });
  };

  const hotQueries = [
    s.search_hot_1,
    s.search_hot_2,
    s.search_hot_3,
    s.search_hot_4,
    s.search_hot_5,
    s.search_hot_6,
  ];

  const queryProducts = useMemo(
    () => filterProducts(allProducts, { query, categoryId, priceMin: '', priceMax: '', freeShippingOnly: false }),
    [allProducts, query, categoryId],
  );
  const phoneModels = useMemo(() => {
    if (!queryProducts.length || queryProducts[0].typeId !== 'phone') return [];
    const seen = new Set<string>();
    return queryProducts.filter(product => {
      const key = `${product.brand}|${product.title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 8);
  }, [queryProducts]);
  const layout = layoutOverride ?? (['digital', 'beauty'].includes(queryProducts[0]?.categoryId) ? 'list' : 'grid');
  const suggestions = useMemo(() => {
    const text = inputValue.trim();
    if (!text) return [];
    const candidates = allProducts.flatMap(product => [product.typeLabel, `${product.brand}${product.typeLabel}`]);
    return [...new Set([text, ...candidates.filter(candidate => normalizeSearchText(candidate).includes(normalizeSearchText(text)))])].slice(0, 7);
  }, [inputValue, allProducts]);

  if (!isResults) {
    return (
      <div className="tb-browse tb-search-input" data-status-bar-foreground="dark">
        <header className="tb-search-header">
          <button {...bindBack<HTMLButtonElement>()} className="tb-search-back" aria-label={en ? 'Back' : '返回'}><IcNavBack size={24} /></button>
          <div className="tb-search-field">
            <input
              ref={inputRef}
              type="text"
              aria-label={s.search_placeholder}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') doSubmit(); }}
              placeholder={s.search_placeholder}
              autoFocus
            />
            {inputValue && <button className="tb-search-clear" aria-label={en ? 'Clear search' : '清空搜索内容'} onClick={() => { setInputValue(''); inputRef.current?.focus(); }}><X size={15} /></button>}
            {!inputValue && <IcCamera size={21} className="text-gray-400" />}
            <button {...bindTap<HTMLButtonElement>('search.submit', { params: { q: inputValue.trim() }, onTrigger: doSubmit })} className="tb-search-submit">{s.home_search_button}</button>
          </div>
        </header>
        <main className="tb-search-input-content" data-scroll-container="main" data-scroll-direction="vertical">
          {suggestions.length > 0 ? (
            <section className="tb-search-suggestions" aria-label={en ? 'Search suggestions' : '搜索建议'}>
              {suggestions.map(suggestion => (
                <button key={suggestion} {...bindTap<HTMLButtonElement>('search.submit', { params: { q: suggestion }, beforeTrigger: () => { addRecentSearch(suggestion); inputRef.current?.blur(); } })}>
                  <IcSearch size={16} className="text-gray-400" /><span>{suggestion}</span><ArrowUpLeft size={15} className="text-gray-400" />
                </button>
              ))}
            </section>
          ) : <>
            {recentSearches.length > 0 && <section className="tb-search-recent">
              <div className="tb-search-section-title"><span>{s.search_recent}</span><button {...bindTap<HTMLButtonElement>({ kind: 'action', id: 'search.history.clear' }, { onTrigger: clearRecentSearches })}>{s.search_clear}</button></div>
              <div className="tb-search-history">{recentSearches.map(item => <button key={item.id} {...bindTap<HTMLButtonElement>('search.submit', { params: { q: item.query }, beforeTrigger: () => { addRecentSearch(item.query); inputRef.current?.blur(); } })}>{item.query}</button>)}</div>
            </section>}
            <section>
              <h2 className="tb-search-section-title">{en ? 'Suggested for you' : '猜你想搜'}</h2>
              <div className="tb-search-guesses">{hotQueries.map(hot => <button key={hot} {...bindTap<HTMLButtonElement>('search.submit', { params: { q: hot }, beforeTrigger: () => { addRecentSearch(hot); inputRef.current?.blur(); } })}>{hot}</button>)}</div>
            </section>
          </>}
        </main>
      </div>
    );
  }

  const sortChip = (option: 'default' | 'sales', label: string, actionId: 'search.sort.select.default' | 'search.sort.select.sales') => (
    <button {...bindTap<HTMLButtonElement>({ kind: 'action', id: actionId }, { onTrigger: () => setSortOption(option) })} className={sortOption === option ? 'is-active' : ''}>
      {label}{option === 'default' && <IcExpand size={10} />}
    </button>
  );
  const openFilter = bindTap<HTMLButtonElement>('search.filter.open');

  return (
    <div className="tb-browse tb-search-results relative" data-status-bar-foreground="dark">
      <header className="tb-search-header">
        <button {...bindBack<HTMLButtonElement>()} className="tb-search-back" aria-label={en ? 'Back' : '返回'}><IcNavBack size={24} /></button>
        <button {...bindTap<HTMLButtonElement>('search.input.open')} className="tb-search-result-query"><span>{query || s.search_placeholder}</span><IcCamera size={21} /></button>
        <button {...bindTap<HTMLButtonElement>('search.input.open')} className="tb-search-edit" aria-label={en ? 'Edit search' : '修改搜索'}><IcSearch size={21} /></button>
      </header>
      {phoneModels.length > 0 && <section className="tb-search-models no-scrollbar" data-scroll-direction="horizontal" aria-label={en ? 'Phone models' : '热门机型'}>
        {phoneModels.map(product => <button key={product.id} {...bindTap<HTMLButtonElement>('search.item.open', { params: { id: product.id } })}>
          <small>{product.brand}</small><img src={product.image} alt={product.typeLabel} /><span>{product.title.replace(product.brand, '').trim()}</span><strong>¥{product.price}</strong>
        </button>)}
      </section>}
      <nav className="tb-search-sort" aria-label={en ? 'Sort and layout' : '排序和布局'}>
        {sortChip('default', s.search_sort_default, 'search.sort.select.default')}
        {sortChip('sales', s.search_sort_sales, 'search.sort.select.sales')}
        <span className="text-[15px] text-app-primary">{en ? 'All' : '全部'}</span>
        <button {...bindTap<HTMLButtonElement>({ kind: 'action', id: 'search.sort.select.price' }, { onTrigger: () => setSortOption(prev => prev === 'priceAsc' ? 'priceDesc' : 'priceAsc') })} className={sortOption === 'priceAsc' || sortOption === 'priceDesc' ? 'is-active' : ''}>
          {s.search_sort_price}<IcExpand size={11} className={sortOption === 'priceAsc' ? 'rotate-180' : ''} />
        </button>
        <button className="tb-search-layout" aria-label={layout === 'list' ? (en ? 'Switch to grid' : '切换双列') : (en ? 'Switch to list' : '切换列表')} onClick={() => setLayoutOverride(layout === 'list' ? 'grid' : 'list')}>{layout === 'list' ? <Grid2X2 size={20} /> : <List size={20} />}</button>
      </nav>
      <div className="tb-search-controls">
        <button className={freeShippingOnly ? 'is-active' : ''} aria-pressed={freeShippingOnly} onClick={() => setFreeShippingOnly(value => !value)}>{s.product_free_shipping}</button>
        <button {...openFilter} className={priceMin || priceMax ? 'is-active' : ''}>{priceMin || priceMax ? `¥${priceMin || '0'} – ${priceMax || '∞'}` : s.search_filter_price}</button>
        <button {...openFilter} className="tb-search-filter">{s.search_filter}<IcFilter size={18} /></button>
      </div>
      <div className="tb-search-products no-scrollbar" data-scroll-container="search_results" data-scroll-direction="vertical">
        {results.length === 0 ? <div className="pt-20 text-center text-sm text-gray-400">{s.search_empty}</div> : (
          <div className={`tb-search-product-${layout}`}>
            {results.map(product => <button key={product.id} {...bindTap<HTMLButtonElement>('search.item.open', { params: { id: product.id } })} className="tb-product-link"><ProductCard product={product} layout={layout} /></button>)}
          </div>
        )}
        <div className="py-4 text-center text-[10px] text-gray-400">{s.search_results_count.replace('{count}', String(results.length))}</div>
      </div>

      {/* 筛选抽屉（URL ?filter=open 驱动，back 关闭） */}
      {isFilterOpen && (
        <div className="absolute inset-0 z-40 flex justify-end">
          <div {...bindBack()} className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
          <aside className="relative w-[82%] h-full bg-white rounded-l-[26px] pt-12 px-4 flex flex-col shadow-[-14px_0_35px_rgba(45,24,12,0.14)]">
            <div className="text-[18px] font-black tracking-tight text-gray-950 mb-5">{s.search_filter_title}</div>

            <div className="text-sm text-gray-800 mb-2">{s.search_filter_price}</div>
            <div className="flex items-center gap-2 mb-5">
              <input
                type="text"
                inputMode="numeric"
                value={draftMin}
                onChange={e => setDraftMin(e.target.value.replace(/[^\d.]/g, ''))}
                aria-label={s.search_filter_price_min}
                placeholder={s.search_filter_price_min}
                className="flex-1 min-w-0 h-10 bg-[#f7f5f3] rounded-[12px] px-3 text-sm text-center outline-none placeholder-gray-400 focus:ring-1 focus:ring-app-primary/40"
              />
              <span className="text-gray-300">—</span>
              <input
                type="text"
                inputMode="numeric"
                value={draftMax}
                onChange={e => setDraftMax(e.target.value.replace(/[^\d.]/g, ''))}
                aria-label={s.search_filter_price_max}
                placeholder={s.search_filter_price_max}
                className="flex-1 min-w-0 h-10 bg-[#f7f5f3] rounded-[12px] px-3 text-sm text-center outline-none placeholder-gray-400 focus:ring-1 focus:ring-app-primary/40"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-gray-800">{s.search_filter_free_shipping}</span>
              <button
                aria-label={s.search_filter_free_shipping}
                aria-pressed={draftFreeShipping}
                onClick={() => setDraftFreeShipping(v => !v)}
                className={`w-11 h-6 rounded-full transition-colors relative ${draftFreeShipping ? 'bg-app-primary' : 'bg-gray-300'}`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${draftFreeShipping ? 'left-[22px]' : 'left-0.5'}`}
                />
              </button>
            </div>

            <div className="mt-auto pb-8 flex gap-3">
              <button
                {...bindTap<HTMLButtonElement>(
                  { kind: 'action', id: 'search.filter.reset' },
                  {
                    onTrigger: () => {
                      setDraftMin('');
                      setDraftMax('');
                      setDraftFreeShipping(false);
                    },
                  },
                )}
                className="flex-1 h-11 rounded-full border border-gray-200 text-sm text-gray-700 active:scale-95 transition-transform"
              >
                {s.search_filter_reset}
              </button>
              <button
                {...bindTap<HTMLButtonElement>(
                  { kind: 'action', id: 'search.filter.apply' },
                  {
                    onTrigger: () => {
                      setPriceMin(draftMin);
                      setPriceMax(draftMax);
                      setFreeShippingOnly(draftFreeShipping);
                      back();
                    },
                  },
                )}
                className="flex-1 h-11 rounded-full bg-[linear-gradient(135deg,#ff7600,#ff3d00)] text-sm text-white font-semibold active:scale-95 transition-transform"
              >
                {s.search_filter_apply}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default SearchPage;
