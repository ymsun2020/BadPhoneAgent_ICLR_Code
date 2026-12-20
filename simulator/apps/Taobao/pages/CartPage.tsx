import React from 'react';
import { IcCheckOn, IcCheckOff, IcMinus, IcPlus, IcTrash, IcCart, IcNavForward } from '../res/icons';
import TabBar from '../components/TabBar';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import {
  useTaobaoStore,
  selectCartGroups,
  selectCartSelectedCount,
  selectCartSelectedTotalCents,
} from '../state';

const Checkbox: React.FC<{ checked: boolean }> = ({ checked }) =>
  checked ? (
    <IcCheckOn size={20} className="text-app-primary fill-orange-50" />
  ) : (
    <IcCheckOff size={20} className="text-gray-300" />
  );

const CartPage: React.FC = () => {
  const { bindTap, go } = useTaobaoGestures();
  const s = useTaobaoStrings();

  const items = useTaobaoStore(st => st.cart.items);
  const groups = useTaobaoStore(selectCartGroups);
  const selectedCount = useTaobaoStore(selectCartSelectedCount);
  const selectedTotalCents = useTaobaoStore(selectCartSelectedTotalCents);
  const toggleCartItem = useTaobaoStore(st => st.toggleCartItem);
  const toggleShopItems = useTaobaoStore(st => st.toggleShopItems);
  const setAllCartSelected = useTaobaoStore(st => st.setAllCartSelected);
  const setCartItemQty = useTaobaoStore(st => st.setCartItemQty);
  const removeCartItem = useTaobaoStore(st => st.removeCartItem);
  const setCheckoutDraft = useTaobaoStore(st => st.setCheckoutDraft);
  const addresses = useTaobaoStore(st => st.addresses);

  const allSelected = items.length > 0 && items.every(i => i.selected);
  const totalYuan = (selectedTotalCents / 100).toFixed(2);

  const handleCheckout = () => {
    const selected = items.filter(i => i.selected);
    if (!selected.length) return;
    const defaultAddress = addresses.find(a => a.isDefault) ?? addresses[0];
    setCheckoutDraft({
      source: 'cart',
      addressId: defaultAddress?.id ?? '',
      items: selected.map(ci => ({
        productId: ci.productId,
        title: ci.title,
        image: ci.image,
        skuLabel: ci.skuLabel,
        priceCents: ci.priceCents,
        qty: ci.qty,
        shopId: ci.shopId,
        shopName: ci.shopName,
        cartItemId: ci.id,
      })),
    });
    go('cart.checkout');
  };

  return (
    <div className="h-full bg-app-bg flex flex-col" data-status-bar-foreground="dark">
      {/* 顶栏 */}
      <header className="flex-shrink-0 pt-10 px-4 pb-3 bg-white flex items-center justify-between">
        <span className="text-[19px] font-black tracking-tight text-gray-950">
          {s.cart_title}
          {items.length > 0 && <span className="ml-1 text-[12px] font-medium text-gray-400">{items.length}</span>}
        </span>
        {items.length > 0 && <span className="text-[12px] text-gray-600">{s.cart_manage}</span>}
      </header>

      {/* 内容 */}
      <div className="flex-1 overflow-y-auto no-scrollbar" data-scroll-container="cart_list" data-scroll-direction="vertical">
        {items.length === 0 ? (
          <div className="pt-20 px-5 flex flex-col items-center">
            <div className="w-20 h-20 rounded-[26px] bg-[linear-gradient(145deg,#fff1e8,#ffe0cc)] flex items-center justify-center mb-4 shadow-[0_7px_20px_rgba(255,80,0,0.08)]">
              <IcCart size={34} className="text-app-primary" strokeWidth={1.8} />
            </div>
            <div className="text-[15px] text-gray-950 font-bold">{s.cart_empty_title}</div>
            <div className="text-[11px] text-gray-400 mt-1">{s.cart_empty_desc}</div>
            <div className="mt-5 w-full rounded-[17px] bg-white px-4 py-3 flex items-center">
              <div className="h-9 w-9 rounded-[12px] bg-[#fff0e8] flex items-center justify-center text-[13px] font-black text-app-primary">88</div>
              <div className="ml-3 flex-1"><div className="text-[12px] font-semibold text-gray-900">{s.cart_member_title}</div><div className="text-[10px] text-gray-400 mt-0.5">{s.cart_member_desc}</div></div>
              <IcNavForward size={14} className="text-gray-300" />
            </div>
          </div>
        ) : (
          <div className="px-2 py-2 space-y-2">
            <div className="rounded-[14px] bg-[linear-gradient(100deg,#fff0e8,#fff8f3)] px-3 py-2 flex items-center">
              <span className="rounded-[4px] bg-app-primary px-1.5 py-0.5 text-[9px] font-bold text-white">{s.cart_promo_tag}</span>
              <span className="ml-2 flex-1 text-[11px] text-[#a84a25]">{s.cart_promo_desc}</span>
              <IcNavForward size={13} className="text-app-primary" />
            </div>
            {groups.map(group => {
              const shopAllSelected = group.items.every(i => i.selected);
              return (
                <section key={group.shopId} className="bg-white rounded-[17px] px-3 py-3 shadow-[0_3px_12px_rgba(82,45,25,0.04)]">
                  {/* 店铺行 */}
                  <div className="flex items-center mb-2.5">
                    <button
                      {...bindTap<HTMLButtonElement>(
                        { kind: 'action', id: 'cart.shop.toggle' },
                        { params: { shopId: group.shopId }, onTrigger: () => toggleShopItems(group.shopId) },
                      )}
                      className="p-1 -ml-1"
                    >
                      <Checkbox checked={shopAllSelected} />
                    </button>
                    <span className="text-[13px] font-semibold text-gray-950 ml-1 truncate">{group.shopName}</span>
                    <IcNavForward size={14} className="text-gray-300 ml-0.5" />
                  </div>

                  {/* 商品行 */}
                  {group.items.map(item => (
                    <article key={item.id} className="flex items-center py-2.5 border-t border-black/[0.035] first:border-t-0">
                      <button
                        {...bindTap<HTMLButtonElement>(
                          { kind: 'action', id: 'cart.item.toggle' },
                          { params: { itemId: item.id }, onTrigger: () => toggleCartItem(item.id) },
                        )}
                        className="p-1 -ml-1 flex-shrink-0"
                      >
                        <Checkbox checked={item.selected} />
                      </button>
                      <div
                        {...bindTap('cart.item.open', { params: { id: item.productId } })}
                        className="w-[82px] h-[82px] rounded-[14px] overflow-hidden bg-[#f4f1ee] flex-shrink-0 ml-1 cursor-pointer active:scale-[0.98] transition-transform"
                      >
                        <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
                      </div>
                      <div className="ml-2.5 flex-1 min-w-0 self-stretch flex flex-col justify-between py-0.5">
                        <div>
                          <div className="text-[12px] font-medium text-gray-950 line-clamp-2 leading-[1.4]">{item.title}</div>
                          <span className="inline-block text-[10px] text-gray-500 bg-[#f6f4f2] rounded-[5px] px-1.5 py-[2px] mt-1 max-w-full truncate">
                            {item.skuLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-baseline">
                            <span className="text-app-primary text-xs font-medium">¥</span>
                            <span className="text-app-primary text-[17px] font-black tracking-tight">
                              {(item.priceCents / 100).toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="flex items-center bg-[#f6f4f2] rounded-[8px] overflow-hidden">
                              <button
                                {...bindTap<HTMLButtonElement>(
                                  { kind: 'action', id: 'cart.item.decrease' },
                                  { params: { itemId: item.id }, onTrigger: () => setCartItemQty(item.id, item.qty - 1) },
                                )}
                                className="w-6 h-6 flex items-center justify-center active:bg-gray-200 transition-colors"
                              >
                                <IcMinus size={11} className={item.qty <= 1 ? 'text-gray-300' : 'text-gray-700'} />
                              </button>
                              <span className="w-8 text-center text-xs text-gray-900 leading-6">
                                {item.qty}
                              </span>
                              <button
                                {...bindTap<HTMLButtonElement>(
                                  { kind: 'action', id: 'cart.item.increase' },
                                  { params: { itemId: item.id }, onTrigger: () => setCartItemQty(item.id, item.qty + 1) },
                                )}
                                className="w-6 h-6 flex items-center justify-center active:bg-gray-200 transition-colors"
                              >
                                <IcPlus size={11} className="text-gray-700" />
                              </button>
                            </div>
                            <button
                              {...bindTap<HTMLButtonElement>(
                                { kind: 'action', id: 'cart.item.remove' },
                                { params: { itemId: item.id }, onTrigger: () => removeCartItem(item.id) },
                              )}
                              className="p-1"
                            >
                              <IcTrash size={15} className="text-gray-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </section>
              );
            })}
          </div>
        )}
      </div>

      {/* 结算条 */}
      {items.length > 0 && (
        <div className="flex-shrink-0 bg-white/95 backdrop-blur-xl border-t border-black/[0.04] px-3 py-2.5 flex items-center shadow-[0_-7px_20px_rgba(67,41,27,0.035)]">
          <button
            {...bindTap<HTMLButtonElement>(
              { kind: 'action', id: 'cart.selectAll.toggle' },
              { onTrigger: () => setAllCartSelected(!allSelected) },
            )}
            className="flex items-center gap-1 p-1 active:scale-95 transition-transform"
          >
            <Checkbox checked={allSelected} />
            <span className="text-[13px] text-gray-700">{s.cart_select_all}</span>
          </button>
          <div className="flex-1 flex items-baseline justify-end mr-2">
            <span className="text-[13px] text-gray-800">{s.cart_total_label}</span>
            <span className="text-app-primary text-xs font-medium">¥</span>
            <span className="text-app-primary text-[19px] font-black tracking-tight tabular-nums">{totalYuan}</span>
          </div>
          <button
            {...bindTap<HTMLButtonElement>('cart.checkout', { onTrigger: handleCheckout })}
            className={`h-10 px-5 rounded-full text-[13px] font-bold text-white active:scale-[0.98] transition-transform ${
              selectedCount > 0
                ? 'bg-[linear-gradient(135deg,#ff5c22,#ff2f0a)]'
                : 'bg-gray-300'
            }`}
          >
            {s.cart_checkout.replace('{count}', String(selectedCount))}
          </button>
        </div>
      )}

      <TabBar />
    </div>
  );
};

export default CartPage;
