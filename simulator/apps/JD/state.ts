import { createCommerceStore } from './commerceState';
import { products } from './data';
export const useJDStore=createCommerceStore('jd',products);
