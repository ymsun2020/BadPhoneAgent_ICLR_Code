import React from 'react';
import type { ProductItem } from '../types';
import { useTaobaoStrings } from '../hooks/useTaobaoStrings';
import { useLocale } from '../../../os/locale';
import '../pages/Browse.css';

export function formatSales(sales: number): string {
  if (sales >= 10000) return `${(sales / 10000).toFixed(1).replace(/\.0$/, '')}万+`;
  return `${sales}`;
}

/** The real app uses both a two-column feed and image-left search rows. */
const ProductCard: React.FC<{ product: ProductItem; layout?: 'grid' | 'list' }> = ({ product, layout = 'grid' }) => {
  const s = useTaobaoStrings();
  const en = useLocale() === 'en';
  const [yuan, fraction] = product.price.toFixed(2).replace(/0+$/, '').replace(/\.$/, '').split('.');
  return (
    <article className={`tb-product-card tb-product-card-${layout}`}>
      <div className="tb-product-image"><img src={product.image} alt={product.typeLabel} loading="lazy" /></div>
      <div className="tb-product-info">
        <h3><span className="tb-product-tmall">{s.product_tmall}</span>{product.title}</h3>
        {layout === 'list' && <div className="tb-product-description">{product.brand} · {product.typeLabel}</div>}
        <div className="tb-product-price"><span>¥<strong>{yuan}</strong>{fraction && <b>.{fraction}</b>}</span><small>{s.product_buyers.replace('{count}', en ? product.sales.toLocaleString('en-US') : formatSales(product.sales))}</small></div>
        <div className="tb-product-services">
          {product.couponLabel && <span>{product.couponLabel}</span>}
          {product.freeShipping && <span>{s.product_free_shipping}</span>}
          {layout === 'list' && <span>{en ? '7-day returns' : '7天无理由退换'}</span>}
        </div>
        <div className="tb-product-shop"><span>{product.shopName}</span><span aria-hidden="true">›</span></div>
      </div>
    </article>
  );
};

export default ProductCard;
