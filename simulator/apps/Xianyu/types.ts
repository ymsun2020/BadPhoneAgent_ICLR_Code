export interface Seller { id: string; name: string; city: string; intro: string; avatar: string; }
export interface Product { id: string; sellerId: string; title: string; description: string; priceCents: number; originalPriceCents: number; image: string; images?: string[]; city: string; condition: string; shipping: string; wants: number; owned?: boolean; status?: 'active'|'withdrawn'|'deleted'; }
export interface ListingDraft { description: string; images: string[]; price: string; shipping: '包邮' | '买家承担运费' | '同城自提'; location: string; category: string; }
export interface Message { id: string; text: string; from: 'me' | 'seller'; time: number; }
export interface Conversation { id: string; sellerId: string; productId: string; messages: Message[]; unread: number; }
export interface ProductReport { id: string; productId: string; reason: string; details: string; createdAt: number; }
export interface XianyuOrder { id: string; productId: string; priceCents: number; status: 'unpaid' | 'paid' | 'cancelled' | 'refund_pending'; createdAt: number; paidAt?: number; simulated?: boolean; refundReason?: string; refundRequestedAt?: number; }
