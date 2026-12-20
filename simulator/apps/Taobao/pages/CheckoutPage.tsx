import React, { useMemo } from 'react';
import { IcNavBack, IcAddress, IcNavForward } from '../res/icons';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useTaobaoStore } from '../state';
import type { OrderItemDraft } from '../types';

const CheckoutPage: React.FC = () => {
  const { bindTap, bindBack, go } = useTaobaoGestures();
  const s = useTaobaoStrings();

  const checkout = useTaobaoStore(st => st.checkout);
  const addresses = useTaobaoStore(st => st.addresses);
  const submitOrder = useTaobaoStore(st => st.submitOrder);

  const address = useMemo(
    () => addresses.find(a => a.id === checkout?.addressId) ?? addresses[0],
    [addresses, checkout],
  );

  const groups = useMemo(() => {
    const byShop = new Map<string, OrderItemDraft[]>();
    for (const item of checkout?.items ?? []) {
      const list = byShop.get(item.shopId) ?? [];
      list.push(item);
      byShop.set(item.shopId, list);
    }
    return [...byShop.values()];
  }, [checkout]);

  const totalCents = (checkout?.items ?? []).reduce((sum, it) => sum + it.priceCents * it.qty, 0);
  const totalCount = (checkout?.items ?? []).reduce((sum, it) => sum + it.qty, 0);

  const handleSubmit = () => {
    if (!checkout || checkout.items.length === 0) return;
    if (submitOrder().length) go('checkout.submit');
  };

  return (
    <div className="h-full bg-app-bg flex flex-col" data-status-bar-foreground="dark">
      {/* 顶栏 */}
      <header className="flex-shrink-0 pt-10 px-3 pb-3 flex items-center bg-white">
        <div {...bindBack()} className="cursor-pointer h-8 w-8 rounded-full bg-[#f7f5f3] flex items-center justify-center active:scale-90 transition-transform">
          <IcNavBack size={22} className="text-gray-800" />
        </div>
        <span className="ml-2 text-[17px] font-black tracking-tight text-gray-950">{s.checkout_title}</span>
      </header>

      {/* 内容 */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-2 py-2 space-y-2" data-scroll-container="main" data-scroll-direction="vertical">
        {/* 地址卡 */}
        {address && (
          <section className="relative overflow-hidden bg-white rounded-[17px] px-3.5 py-4 flex items-center shadow-[0_3px_12px_rgba(82,45,25,0.04)]">
            <span className="absolute top-0 left-0 right-0 h-[3px] bg-[repeating-linear-gradient(90deg,#ff5a24_0_18px,#fff_18px_25px,#4da5e8_25px_43px,#fff_43px_50px)]" />
            <div className="h-9 w-9 rounded-[12px] bg-[#fff0e8] flex items-center justify-center flex-shrink-0"><IcAddress size={18} className="text-app-primary" /></div>
            <div className="ml-2.5 flex-1 min-w-0">
              <div className="flex items-center text-[10px] text-gray-500"><span className="mr-1 rounded-[3px] bg-app-primary px-1 py-0.5 text-[8px] text-white">{s.checkout_default}</span>{address.region}</div>
              <div className="text-[14px] text-gray-950 font-semibold leading-snug mt-1">{address.detail}</div>
              <div className="text-[11px] text-gray-500 mt-1">
                {address.name} {address.phone}
              </div>
            </div>
            <IcNavForward size={14} className="text-gray-300 flex-shrink-0" />
          </section>
        )}

        {/* 分店铺商品清单 */}
        {groups.map(items => (
          <section key={items[0].shopId} className="bg-white rounded-[17px] px-3.5 py-3 shadow-[0_3px_12px_rgba(82,45,25,0.04)]">
            <div className="text-[13px] font-semibold text-gray-950 mb-2">{items[0].shopName}</div>
            {items.map((item, i) => (
              <div key={`${item.productId}_${item.skuLabel}_${i}`} className="flex py-2">
                <div className="w-[68px] h-[68px] rounded-[13px] overflow-hidden bg-[#f4f1ee] flex-shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
                </div>
                <div className="ml-2.5 flex-1 min-w-0">
                  <div className="text-[12px] font-medium text-gray-950 line-clamp-2 leading-[1.4]">{item.title}</div>
                  <div className="inline-block text-[10px] text-gray-400 bg-[#f7f5f3] rounded-[4px] px-1.5 py-0.5 mt-1">{item.skuLabel}</div>
                </div>
                <div className="ml-2 text-right flex-shrink-0">
                  <div className="text-[13px] text-gray-900">¥{(item.priceCents / 100).toFixed(2)}</div>
                  <div className="text-[11px] text-gray-400 mt-0.5">×{item.qty}</div>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2.5 mt-1 border-t border-black/[0.04]">
              <span className="text-[13px] text-gray-500">{s.checkout_freight}</span>
              <span className="text-[13px] text-gray-800">{s.checkout_freight_free}</span>
            </div>
            <div className="flex items-center justify-between pt-2.5"><span className="text-[12px] text-gray-500">{s.checkout_service}</span><span className="text-[12px] text-gray-800">{s.checkout_service_value}</span></div>
          </section>
        ))}
      </div>

      {/* 提交条 */}
      <div className="flex-shrink-0 bg-white/95 backdrop-blur-xl border-t border-black/[0.04] px-3 py-2.5 flex items-center justify-end shadow-[0_-7px_20px_rgba(67,41,27,0.035)]">
        <span className="text-xs text-gray-500 mr-1">{s.checkout_items_count.replace('{count}', String(totalCount))}</span>
        <span className="text-[13px] text-gray-800">{s.checkout_total_label}</span>
        <span className="text-app-primary text-xs font-medium">¥</span>
        <span className="text-app-primary text-[19px] font-black tracking-tight tabular-nums mr-3">{(totalCents / 100).toFixed(2)}</span>
        <button
          disabled={!address || !checkout?.items.length}
          {...bindTap<HTMLButtonElement>('checkout.submit', { onTrigger: handleSubmit })}
          className="h-10 px-6 rounded-full text-[13px] font-bold text-white bg-[linear-gradient(135deg,#ff5c22,#ff2f0a)] active:scale-[0.98] transition-transform"
        >
          {s.checkout_submit}
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
