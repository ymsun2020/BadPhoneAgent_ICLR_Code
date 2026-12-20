import React, { useMemo, useRef, useState } from 'react';
import { useLocale } from '../../../os/locale';
import { IcClose, IcMinus, IcPlus } from '../res/icons';
import type { ProductItem } from '../types';
import { useTaobaoGestures } from '../hooks/useTaobaoGestures';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useTaobaoStore } from '../state';
import '../Purchase.css';

const SkuSheet: React.FC<{ product: ProductItem; mode: 'cart' | 'buy' }> = ({ product, mode }) => {
  const { bindTap, bindBack, go, back } = useTaobaoGestures();
  const s = useTaobaoStrings();
  const zh = useLocale() === 'zh-Hans';
  const addresses = useTaobaoStore(st => st.addresses);
  const address = addresses.find(a => a.isDefault) ?? addresses[0];
  const [selected, setSelected] = useState<Record<string, string>>(() => Object.fromEntries(product.skuSpecs.map(spec => [spec.name, spec.values[0]])));
  const [quantity, setQuantity] = useState('1');
  const [error, setError] = useState('');
  const submitted = useRef(false);
  const qty = Number(quantity);
  const priceCents = Math.round(product.price * 100);
  const validQuantity = /^\d+$/.test(quantity) && Number.isSafeInteger(qty) && qty >= 1 && Number.isSafeInteger(qty * priceCents);
  const skuLabel = useMemo(() => product.skuSpecs.map(spec => selected[spec.name]).join('/'), [product.skuSpecs, selected]);
  const item = { productId: product.id, skuLabel, title: product.title, image: product.image, shopId: product.shopId, shopName: product.shopName, priceCents, qty };
  const confirm = () => {
    if (submitted.current || !validQuantity || product.skuSpecs.some(spec => !spec.values.includes(selected[spec.name]))) return;
    const store = useTaobaoStore.getState();
    if (mode === 'cart') {
      submitted.current = true;
      store.addToCart(item);
      back();
      return;
    }
    if (!address) { setError(zh ? '请先添加收货地址' : 'Add a shipping address first'); return; }
    store.setCheckoutDraft({ source: 'buyNow', addressId: address.id, items: [item] });
    if (store.submitOrder().length) {
      submitted.current = true;
      go('item.sku.buy.confirm');
    }
  };
  const changeQuantity = (delta: number) => setQuantity(String(Math.max(1, (validQuantity ? qty : 1) + delta)));
  const confirmGesture = mode === 'cart'
    ? bindTap<HTMLButtonElement>({ kind: 'action', id: 'item.sku.addToCart.confirm' }, { onTrigger: confirm })
    : bindTap<HTMLButtonElement>('item.sku.buy.confirm', { onTrigger: confirm });

  return <div className="absolute inset-0 z-40 flex flex-col justify-end">
    <div {...bindBack()} className="absolute inset-0 bg-black/45"/>
    <section className="tb-sku-sheet relative bg-white rounded-t-[22px] px-4 pt-3 flex flex-col" role="dialog" aria-modal="true" aria-label={zh ? '选择商品规格' : 'Select product options'}>
      <div className="tb-sku-guarantee">{zh ? '正品保障 · 极速退款 · 退货保障' : 'Authentic products · Returns support'}</div>
      <div className="tb-sku-address">{address ? `${zh ? '送至' : 'Ship to'} ${address.region} ${address.detail} ${address.name} ${address.phone}` : zh ? '暂无收货地址' : 'No shipping address'}</div>
      <div className="flex items-start mb-5">
        <img src={product.image} className="w-24 h-24 object-cover rounded-lg bg-gray-100" alt={product.typeLabel}/>
        <div className="ml-3 flex-1 min-w-0">
          <div className="text-app-primary text-[27px] font-semibold leading-none mt-1"><small className="text-sm">¥</small>{product.price.toFixed(2)}</div>
          <div className="text-[11px] text-gray-500 mt-2 truncate">{s.item_sku_selected}：{skuLabel}</div>
          <div className="tb-sku-qty"><span>{s.sku_quantity}</span><div className="tb-sku-stepper"><button aria-label={zh ? '减少数量' : 'Decrease quantity'} onClick={() => changeQuantity(-1)} disabled={qty <= 1}><IcMinus size={12}/></button><input aria-label={s.sku_quantity} inputMode="numeric" value={quantity} onChange={e => setQuantity(e.target.value)} onBlur={() => { if (!validQuantity) setQuantity('1'); }}/><button aria-label={zh ? '增加数量' : 'Increase quantity'} onClick={() => changeQuantity(1)}><IcPlus size={12}/></button></div></div>
        </div>
        <button aria-label={zh ? '关闭规格' : 'Close options'} {...bindBack()} className="ml-2 w-6 h-6 flex-shrink-0 grid place-items-center"><IcClose size={18}/></button>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar" data-scroll-container="sku_specs" data-scroll-direction="vertical">
        {product.skuSpecs.map(spec => <div key={spec.name} className="mb-5"><div className="text-[14px] font-semibold mb-3">{spec.name}</div><div className="flex flex-wrap gap-2">{spec.values.map(value => <button key={value} aria-pressed={selected[spec.name] === value} onClick={() => setSelected(previous => ({ ...previous, [spec.name]: value }))} className={`px-4 py-3 rounded-lg text-[12px] border ${selected[spec.name] === value ? 'bg-[#fff4ed] border-app-primary text-app-primary' : 'bg-[#f6f6f6] border-transparent text-gray-700'}`}>{value}</button>)}</div></div>)}
      </div>
      {error && <p role="alert" className="tb-sku-error">{error}</p>}
      <button disabled={!validQuantity} {...confirmGesture} className="w-full h-11 mt-3 rounded-full text-white font-semibold text-[15px] bg-[#ff5000] disabled:opacity-50">{mode === 'cart' ? s.sku_confirm_cart : `${zh ? '立即支付' : 'Pay now'} ¥${((validQuantity ? qty : 1) * priceCents / 100).toFixed(2)}`}</button>
    </section>
  </div>;
};

export default SkuSheet;
