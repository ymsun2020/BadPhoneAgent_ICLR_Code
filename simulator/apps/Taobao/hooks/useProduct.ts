import { useEffect, useState } from 'react';
import { getProductsSync, loadProducts } from '../data/loader';

export function useProduct(id: string) {
  const [products, setProducts] = useState(getProductsSync() ?? []);
  useEffect(() => {
    let active = true;
    loadProducts().then(items => { if (active) setProducts(items); });
    return () => { active = false; };
  }, []);
  return products.find(product => product.id === id);
}
