import { createAppStoreWithActions } from '../../os/createAppStore';
import { now, getDate } from '../../os/TimeService';
import { initialOrders, findMerchant } from './data';
import type { Order, Review, ReviewDraft } from './types';

export const emptyReview = (): ReviewDraft => ({ text: '', overall: 0, product: 0, packaging: 0, variety: 0, rider: null, riderTags: [], anonymous: false, aiContent: false, media: [], receipt: null, recommendations: [] });
export const coinDay = () => { const d=getDate();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; };
interface MeituanState {
  coinLedger: {id:string; amount:number; reason:'checkin'|'redeem'; createdAt:number}[]; coinCheckinDay: string;
  redeemedCoupons: {id:string; createdAt:number; amount:number; minimum:number}[]; hotelBenefitReminder: boolean;
  user: { nickname: string; account: string; bio: string; birthday: string; avatar: string };
  orders: Order[]; reviews: Review[]; reviewDrafts: Record<string, ReviewDraft>;
  recentSearches: string[]; favorites: string[]; browseHistory: string[];
  deliveryAddress: { name: string; phone: string; address: string };
  city: '上海' | '北京' | '杭州';
}
interface MeituanActions {
  checkInCoins: () => boolean; redeemCoins: () => boolean; setHotelBenefitReminder: (enabled:boolean) => void;
  updateProfile: (patch: Partial<MeituanState['user']>) => boolean;
  rememberSearch: (query: string) => void;
  clearSearches: () => void;
  toggleFavorite: (id: string) => void;
  visitMerchant: (id: string) => void;
  updateReview: (target: string, patch: Partial<ReviewDraft>) => void;
  discardReview: (target: string) => void;
  submitReview: (target: string) => string | null;
  saveAddress: (address: MeituanState['deliveryAddress']) => void;
  setCity: (city: MeituanState['city']) => void;
}

export const useMeituanStore = createAppStoreWithActions<MeituanState, MeituanActions>('meituan', {
  coinLedger: [], coinCheckinDay: '', redeemedCoupons: [], hotelBenefitReminder: false,
  user: { nickname: '美团用户845', account: 'mt202600845', bio: '', birthday: '', avatar: '' },
  orders: initialOrders, reviews: [], reviewDrafts: {}, recentSearches: ['CoCo都可', '魅KTV', '饺子'], favorites: [], browseHistory: [],
  deliveryAddress: {name:'',phone:'',address:''},
  city: '上海',
}, (set, get) => ({
  checkInCoins: () => { const s=get(),day=coinDay();if(s.coinCheckinDay===day)return false;set({coinCheckinDay:day,coinLedger:[{id:`coin_${now()}_${s.coinLedger.length}`,amount:5,reason:'checkin',createdAt:now()},...s.coinLedger]});return true; },
  redeemCoins: () => { const s=get();if(s.coinLedger.reduce((n,x)=>n+x.amount,0)<5)return false;const id=`redeem_${now()}_${s.redeemedCoupons.length}`;set({coinLedger:[{id,amount:-5,reason:'redeem',createdAt:now()},...s.coinLedger],redeemedCoupons:[{id,amount:5,minimum:30,createdAt:now()},...s.redeemedCoupons]});return true; },
  setHotelBenefitReminder: hotelBenefitReminder => set({hotelBenefitReminder}),
  updateProfile: patch => {
    if (patch.nickname !== undefined) {
      const name = patch.nickname.trim();
      if (!name || Array.from(name).length > 30) return false;
      patch = { ...patch, nickname: name };
    }
    set(state => ({ user: { ...state.user, ...patch } }));
    return true;
  },
  rememberSearch: query => { const value = query.trim(); if (value) set(state => ({ recentSearches: [value, ...state.recentSearches.filter(q => q !== value)].slice(0, 10) })); },
  clearSearches: () => set({ recentSearches: [] }),
  setCity: city => { if (['上海','北京','杭州'].includes(city)) set({city}); },
  saveAddress: address => { if (address.name.trim() && /^\d{11}$/.test(address.phone) && address.address.trim()) set({deliveryAddress:address}); },
  toggleFavorite: id => { if (findMerchant(id)) set(state => ({ favorites: state.favorites.includes(id) ? state.favorites.filter(item => item !== id) : [...state.favorites, id] })); },
  visitMerchant: id => { if (findMerchant(id)) set(state => ({ browseHistory: [id, ...state.browseHistory.filter(item => item !== id)] })); },
  updateReview: (target, patch) => set(state => ({ reviewDrafts: { ...state.reviewDrafts, [target]: { ...emptyReview(), ...state.reviewDrafts[target], ...patch } } })),
  discardReview: target => set(state => { const drafts = { ...state.reviewDrafts }; delete drafts[target]; return { reviewDrafts: drafts }; }),
  submitReview: target => {
    const state = get(); const draft = state.reviewDrafts[target];
    if (!draft) return null;
    const isOrder = target.startsWith('order:');
    const order = isOrder ? state.orders.find(item => item.id === target.slice(6)) : undefined;
    const merchantId = isOrder ? order?.merchantId : target.replace(/^shop:/, '');
    if (!merchantId || !findMerchant(merchantId)) return null;
    const score = (value: number) => Number.isInteger(value) && value >= 1 && value <= 5;
    if (isOrder) {
      if (!order || order.status !== 'completed' || !score(draft.product) || !score(draft.packaging) || ![1,5].includes(draft.rider ?? 0)) return null;
      if (order.kind === 'retail' && (!score(draft.overall) || !score(draft.variety))) return null;
    } else if (!draft.text.trim() && !draft.media.length) return null;
    if (draft.text.length > (isOrder ? 200 : 500)) return null;
    const id = `mt_review_${now()}_${state.reviews.length + 1}`;
    const review: Review = { ...draft, text: draft.text.trim(), id, target, merchantId, author: state.user.nickname, createdAt: now() };
    set(s => {
      const drafts = { ...s.reviewDrafts }; delete drafts[target];
      return { reviews: [review, ...s.reviews], reviewDrafts: drafts, orders: s.orders.map(item => isOrder && item.id === order?.id ? { ...item, status: 'reviewed' } : item) };
    });
    return id;
  },
}));
