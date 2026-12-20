import React, { useEffect, useMemo, useState } from 'react';
import { Search, Trash2, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Header, MerchantRow, useMtCopy } from '../components';
import { merchants } from '../data';
import { useMeituanNav } from '../navigation';
import { useMeituanStore } from '../state';

export default function SearchPage() {
  const t=useMtCopy();const {go,link,action}=useMeituanNav();const [params]=useSearchParams();const query=params.get('q')||'';const results=params.get('view')==='results';
  const [draft,setDraft]=useState(query);const [sort,setSort]=useState('default');const recent=useMeituanStore(s=>s.recentSearches);const city=useMeituanStore(s=>s.city);const localShops=city==='上海'?merchants:[];
  useEffect(()=>{setDraft(query);setSort('default');},[query]);
  const matches=useMemo(()=>{const q=query.toLowerCase().replace(/\s/g,'');const list=localShops.filter(shop=>!q||['团购','更多','外卖','美食'].includes(q)||[shop.name,shop.nameEn,...shop.tags].join('').toLowerCase().replace(/\s/g,'').includes(q));return sort==='rating'?[...list].sort((a,b)=>b.rating-a.rating):sort==='price'?[...list].sort((a,b)=>a.price-b.price):list;},[query,sort,city]);
  const submit=(q=draft)=>{const value=q.trim();if(!value)return;useMeituanStore.getState().rememberSearch(value);go(`/search?view=results&q=${encodeURIComponent(value)}`);};
  return <div className="mt-page mt-search-page"><Header title={t('搜索','Search')}/><form className="mt-search-bar" onSubmit={e=>{e.preventDefault();submit();}}><Search size={16}/><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder={t('搜索商家、商品或地点','Search shops, products or places')} aria-label={t('搜索关键词','Search query')}/>{draft&&<button type="button" aria-label={t('清空','Clear')} onClick={()=>setDraft('')}><X size={14}/></button>}<button type="submit">{t('搜索','Search')}</button></form>
    <main className="mt-scroll" data-scroll-container="main" data-scroll-direction="vertical">{results?<><div className="mt-search-filters"><button className={sort==='default'?'active':''} onClick={()=>setSort('default')}>{t('智能排序','Recommended')}</button><button className={sort==='rating'?'active':''} onClick={()=>setSort('rating')}>{t('评分优先','Top rated')}</button><button className={sort==='price'?'active':''} onClick={()=>setSort('price')}>{t('价格最低','Lowest price')}</button></div>{matches.length?matches.map(shop=><MerchantRow key={shop.id} merchant={shop}/>):<p className="mt-empty">{city==='上海'?t('暂无相关商家，换个关键词试试','No shops found. Try another search.'):t('该城市暂无可展示的商家','No shops are available in this city')}</p>}</>:<><section className="mt-search-history"><h2>{t('历史搜索','Recent searches')}<button aria-label={t('清除搜索历史','Clear search history')} {...action('search.history.clear',()=>useMeituanStore.getState().clearSearches())}><Trash2 size={15}/></button></h2><div>{recent.map(q=><button key={q} onClick={()=>submit(q)}>{q}</button>)}</div></section>{draft.trim()?localShops.filter(shop=>[shop.name,...shop.tags].join('').toLowerCase().includes(draft.toLowerCase())).map(shop=><button className="mt-suggestion" key={shop.id} onClick={()=>submit(shop.name)}><Search size={15}/>{t(shop.name,shop.nameEn)}</button>):<section className="mt-search-history"><h2>{t('发现','Discover')}</h2><div>{['CoCo都可','魅KTV','饺子','便利店'].map(q=><button key={q} onClick={()=>submit(q)}>{q}</button>)}</div></section>}<h2 className="mt-section-heading">{t('附近好店','Nearby shops')}</h2>{localShops.slice(0,3).map(shop=><MerchantRow key={shop.id} merchant={shop}/>)}</>}</main>
  </div>;
}
