import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { IcNavBack, IcOrderList } from '../res/icons';
import { ORDER_TABS } from '../constants';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useTaobaoStore } from '../state';
import type { Order } from '../types';

const OrderListPage: React.FC = () => {
  const location = useLocation();
  const { bindTap, bindBack, go } = useTaobaoGestures();
  const s = useTaobaoStrings();

  const orders = useTaobaoStore(st => st.orders);
  const startPayment = useTaobaoStore(st => st.startPayment);

  const activeTab = useMemo(() => {
    const tab = new URLSearchParams(location.search).get('tab');
    return ORDER_TABS.some(t => t.id === tab) ? (tab as string) : 'all';
  }, [location.search]);

  const filtered = useMemo(
    () => (activeTab === 'all' ? orders : orders.filter(o => o.status === activeTab)),
    [orders, activeTab],
  );

  const statusLabel = (order: Order) => {
    switch (order.status) {
      case 'unpaid': return s.order_status_unpaid;
      case 'unshipped': return s.order_status_unshipped;
      case 'shipped': return s.order_status_shipped;
      default: return s.order_status_review;
    }
  };

  return (
    <div className="h-full bg-app-bg flex flex-col" data-status-bar-foreground="dark">
      {/* 顶栏 */}
      <header className="flex-shrink-0 pt-10 px-3 pb-3 flex items-center bg-white">
        <div {...bindBack()} className="cursor-pointer h-8 w-8 rounded-full bg-[#f7f5f3] flex items-center justify-center active:scale-90 transition-transform">
          <IcNavBack size={22} className="text-gray-800" />
        </div>
        <span className="ml-2 text-[17px] font-black tracking-tight text-gray-950">{s.orders_title}</span>
      </header>

      {/* 状态 tabs */}
      <nav className="flex-shrink-0 flex bg-white border-b border-black/[0.04]">
        {ORDER_TABS.map(tab => {
          const active = activeTab === tab.id;
          return (
            <div
              key={tab.id}
              {...bindTap('orders.tab.switch', { params: { tab: tab.id } })}
              className="flex-1 py-2.5 flex flex-col items-center cursor-pointer active:scale-95 transition-transform"
            >
                <span className={`text-[12px] ${active ? 'text-app-primary font-semibold' : 'text-gray-700'}`}>
                {s[tab.labelKey]}
              </span>
              <span className={`w-5 h-0.5 rounded-full mt-1 ${active ? 'bg-app-primary' : 'bg-transparent'}`} />
            </div>
          );
        })}
      </nav>

      {/* 订单列表 */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-2 py-2 space-y-2" data-scroll-container="order_list" data-scroll-direction="vertical">
        {filtered.length === 0 ? (
          <div className="pt-20 flex flex-col items-center">
            <div className="w-20 h-20 rounded-[26px] bg-[linear-gradient(145deg,#fff1e8,#ffe0cc)] flex items-center justify-center mb-4">
              <IcOrderList size={32} className="text-app-primary" strokeWidth={1.7} />
            </div>
            <div className="text-[14px] font-semibold text-gray-700">{s.orders_empty}</div>
          </div>
        ) : (
          filtered.map(order => (
            <article key={order.id} className="bg-white rounded-[17px] px-3.5 py-3 shadow-[0_3px_12px_rgba(82,45,25,0.04)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-semibold text-gray-950">{order.shopName}</span>
                <span className="rounded-[5px] bg-[#fff0e8] px-1.5 py-1 text-[10px] font-medium text-app-primary">{statusLabel(order)}</span>
              </div>
              {order.items.map((item, i) => (
                <div key={`${item.productId}_${i}`} className="flex py-1.5">
                  <div className="w-[68px] h-[68px] rounded-[13px] overflow-hidden bg-[#f4f1ee] flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
                  </div>
                  <div className="ml-2.5 flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-gray-950 line-clamp-2 leading-[1.4]">{item.title}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{item.skuLabel}</div>
                  </div>
                  <div className="ml-2 text-right flex-shrink-0">
                    <div className="text-[13px] text-gray-900">¥{(item.priceCents / 100).toFixed(2)}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">×{item.qty}</div>
                  </div>
                </div>
              ))}
              <div className="flex items-baseline justify-end pt-2.5 mt-1 border-t border-black/[0.04]">
                <span className="text-xs text-gray-500">
                  {s.order_items_total.replace('{count}', String(order.items.reduce((n, it) => n + it.qty, 0)))}
                </span>
                <span className="text-gray-900 text-xs font-medium">¥</span>
                <span className="text-gray-950 text-[17px] font-black tabular-nums">{(order.totalCents / 100).toFixed(2)}</span>
              </div>
              {order.status === 'unpaid' && (
                <div className="flex justify-end pt-2">
                  <button
                    {...bindTap<HTMLButtonElement>(
                      { kind: 'action', id: 'order.pay.now' },
                      { params: { orderId: order.id }, onTrigger: () => { if (startPayment([order.id])) go('order.payment.open'); } },
                    )}
                    className="h-8 px-4 rounded-full text-[12px] font-semibold text-white bg-[linear-gradient(135deg,#ff5c22,#ff2f0a)] active:scale-95 transition-transform"
                  >
                    {s.order_pay_now}
                  </button>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderListPage;
