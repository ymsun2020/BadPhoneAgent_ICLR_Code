import React, { useEffect, useMemo, useState } from 'react';
import TabBar from '../components/TabBar';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { loadProducts, getProductsSync } from '../data/loader';
import type { ProductItem } from '../types';

const POSTS = [
  { user: '穿搭日记酱', text: '这条裙子也太显瘦了吧，直接拿捏通勤风！', likes: '2.3万' },
  { user: '数码测评君', text: '上手一周，这个降噪耳机通勤太香了。', likes: '1.8万' },
  { user: '家居研究所', text: '奶油风客厅改造分享，全屋好物清单在这。', likes: '8996' },
  { user: '美食收藏家', text: '办公室零食天花板，一箱囤起来！', likes: '6271' },
  { user: '健身打卡中', text: '新跑鞋开箱，缓震真的顶。', likes: '5132' },
  { user: '铲屎官联盟', text: '换了这款猫砂之后，家里终于没味儿了。', likes: '1.1万' },
];

const ExplorePage: React.FC = () => {
  const s = useTaobaoStrings();
  const [allProducts, setAllProducts] = useState<ProductItem[]>(getProductsSync() ?? []);
  useEffect(() => { if (!allProducts.length) loadProducts().then(setAllProducts); }, [allProducts.length]);

  const posts = useMemo(() => {
    const stride = Math.max(1, Math.floor(allProducts.length / POSTS.length));
    return POSTS.map((post, i) => ({ ...post, image: allProducts[(i * stride + 7) % Math.max(1, allProducts.length)]?.image }));
  }, [allProducts]);

  return (
    <div className="h-full bg-app-bg flex flex-col" data-status-bar-foreground="dark">
      <header className="flex-shrink-0 pt-10 bg-white">
        <div className="h-11 px-4 flex items-center justify-between">
          <span className="text-[19px] font-black tracking-tight text-gray-950">{s.explore_title}</span>
          <span className="rounded-full bg-[#fff1e9] px-3 py-1.5 text-[11px] font-semibold text-app-primary">{s.explore_publish}</span>
        </div>
        <div className="h-9 flex items-center justify-center gap-9 text-[13px]">
          <span className="text-gray-400">{s.explore_following}</span>
          <span className="relative font-semibold text-gray-950">{s.explore_recommend}<span className="absolute -bottom-2 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-app-primary" /></span>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto no-scrollbar px-2 py-2" data-scroll-container="main" data-scroll-direction="vertical">
        <div className="grid grid-cols-2 gap-2 items-start">
          {posts.map((post, i) => (
            <article key={post.user} className="bg-white rounded-[13px] overflow-hidden shadow-[0_2px_10px_rgba(82,45,25,0.05)]">
              <div className={`${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/5]'} relative bg-[#f2efed] overflow-hidden`}>
                {post.image && <img src={post.image} className="w-full h-full object-cover" alt={post.text} loading="lazy" />}
                {i < 2 && <span className="absolute top-2 left-2 rounded-full bg-black/45 px-2 py-1 text-[9px] text-white backdrop-blur-sm">{s.explore_live}</span>}
              </div>
              <div className="p-2.5">
                <p className="text-[13px] font-medium text-gray-950 line-clamp-2 leading-[1.4]">{post.text}</p>
                <div className="flex items-center mt-2">
                  <div className="w-5 h-5 rounded-[7px] bg-[linear-gradient(145deg,#ff9a59,#ff4d00)] flex items-center justify-center text-[9px] font-bold text-white">{post.user.charAt(0)}</div>
                  <span className="text-[10px] text-gray-500 ml-1.5 truncate flex-1">{post.user}</span>
                  <span className="text-[10px] text-gray-400">♡ {post.likes}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <TabBar />
    </div>
  );
};

export default ExplorePage;
