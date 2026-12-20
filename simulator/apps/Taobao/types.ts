export type SkuSpec = {
  name: string;
  values: string[];
};

export type ProductItem = {
  id: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
  typeId: string;
  typeLabel: string;
  brand: string;
  shopId: string;
  shopName: string;
  price: number;          // 券后价（元）
  originalPrice: number;  // 划线价（元）
  couponLabel?: string;   // 如 '领券立减¥30'
  sales: number;          // 已售件数
  location: string;       // 发货地，如 '浙江杭州'
  freeShipping: boolean;
  rating: number;
  reviewCount: number;
  skuSpecs: SkuSpec[];
  image: string;          // 相对路径，运行时由 loader 重写为 CDN URL
};

export type CartItem = {
  id: string;
  productId: string;
  skuLabel: string;       // 如 '黑色/42'
  title: string;
  image: string;
  shopId: string;
  shopName: string;
  priceCents: number;
  qty: number;
  selected: boolean;
};

export type OrderStatus = 'unpaid' | 'unshipped' | 'shipped' | 'review';

export type OrderItem = {
  productId: string;
  title: string;
  image: string;
  skuLabel: string;
  priceCents: number;
  qty: number;
};

export type Order = {
  id: string;
  createdAt: number;
  status: OrderStatus;
  shopId: string;
  shopName: string;
  items: OrderItem[];
  totalCents: number;
  payment?: { method: 'balance' | 'bank'; simulated: true; paidAt: number };
  address: { name: string; phone: string; full: string };
};

export type Address = {
  id: string;
  name: string;
  phone: string;
  region: string;
  detail: string;
  isDefault: boolean;
};

export type CheckoutDraft = {
  source: 'cart' | 'buyNow';
  items: OrderItemDraft[];
  addressId: string;
};

export type OrderItemDraft = OrderItem & {
  shopId: string;
  shopName: string;
  cartItemId?: string;    // source='cart' 时对应的购物车条目 id
};

export type TaobaoChatMessage = {
  id: string;
  sender: 'user' | 'shop' | 'system';
  text: string;
  timeLabel: string;
};

export type TaobaoConversation = {
  id: string;
  title: string;
  shopId?: string;
  avatarText: string;
  avatarColor: string;
  category: 'shop' | 'logistics' | 'promotion' | 'service';
  unread: number;
  timeLabel: string;
  messages: TaobaoChatMessage[];
};

export type TaobaoQuestion = {
  id: string;
  productId: string;
  author: string;
  text: string;
  createdAt: number;
  requestPhotos: boolean;
  owned?: boolean;
  answer?: string;
};
