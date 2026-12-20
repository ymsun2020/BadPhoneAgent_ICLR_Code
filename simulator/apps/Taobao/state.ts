import { createAppStoreWithActions, memoSelector } from '../../os/createAppStore';
import { now as timeNow } from '../../os/TimeService';
import { TAOBAO_CONFIG } from './data';
import { initialConversations } from './data/conversations';
import { getProductsSync } from './data/loader';
import { getQuestionFixtures } from './data/questions';
import { getTaobaoNicknameLength } from './pages/profileName';
import type { Address, CartItem, CheckoutDraft, Order, OrderItem, OrderItemDraft, TaobaoConversation, TaobaoQuestion } from './types';

// ---- Types ----

export type TaobaoSortOption = 'default' | 'sales' | 'priceAsc' | 'priceDesc';

export type TaobaoSearchSnapshot = {
  id: string;
  query: string;
  categoryId: string | null;
  sortOption: TaobaoSortOption;
  priceMin: string;
  priceMax: string;
  freeShippingOnly: boolean;
  resultsCount: number;
  firstTitle: string | null;
  firstPriceCents: number | null;
};

export type TaobaoSearchCurrent = Omit<TaobaoSearchSnapshot, 'id'>;

// ---- State & Actions interfaces ----

interface TaobaoState {
  user: typeof TAOBAO_CONFIG.user & { intro?: string; gender?: string; signature?: string; birthday?: string; avatar?: string };
  answers: { id: string; questionId: string; productId: string; text: string; author: string; createdAt: number }[];
  answerDrafts: Record<string, string>;
  addresses: Address[];
  recentSearches: { id: string; query: string }[];
  search: {
    current: TaobaoSearchCurrent;
    history: TaobaoSearchSnapshot[];
  };
  cart: { items: CartItem[] };
  checkout: CheckoutDraft | null;
  orders: Order[];
  pendingPaymentIds: string[];
  conversations: TaobaoConversation[];
  chatDrafts: Record<string, string>;
  questions: TaobaoQuestion[];
  questionDrafts: Record<string, string>;
  questionPhotoDrafts: Record<string, boolean>;
}

interface TaobaoActions {
  updateProfileName: (name: string) => boolean;
  updateProfile: (patch: Partial<Pick<TaobaoState['user'], 'intro' | 'gender' | 'signature' | 'birthday' | 'avatar'>>) => boolean;
  setAnswerDraft: (questionId: string, text: string) => void;
  publishAnswer: (productId: string, questionId: string) => boolean;
  markConversationRead: (id: string) => void;
  markAllConversationsRead: () => void;
  setChatDraft: (id: string, text: string) => void;
  sendChatMessage: (id: string) => boolean;
  ensureShopConversation: (shopId: string, shopName: string) => string;
  setQuestionDraft: (productId: string, text: string) => void;
  setQuestionPhotoDraft: (productId: string, enabled: boolean) => void;
  publishQuestion: (productId: string, requestPhotos: boolean) => boolean;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  setSearchCurrent: (patch: Partial<TaobaoSearchCurrent>) => void;
  recordSearchSnapshot: () => void;

  addToCart: (item: Omit<CartItem, 'id' | 'selected'>) => void;
  setCartItemQty: (id: string, qty: number) => void;
  removeCartItem: (id: string) => void;
  toggleCartItem: (id: string) => void;
  toggleShopItems: (shopId: string) => void;
  setAllCartSelected: (selected: boolean) => void;

  setCheckoutDraft: (draft: CheckoutDraft | null) => void;
  submitOrder: () => string[];
  startPayment: (orderIds: string[]) => boolean;
  confirmPayment: (method?: 'balance' | 'bank') => boolean;
  abandonPayment: () => void;
  payOrder: (orderId: string) => void;
}

// ---- Initial state ----

const initialState: TaobaoState = {
  user: TAOBAO_CONFIG.user,
  answers: [], answerDrafts: {},
  addresses: TAOBAO_CONFIG.addresses as Address[],
  recentSearches: TAOBAO_CONFIG.recentSearches,
  search: {
    current: { ...TAOBAO_CONFIG.search.current } as TaobaoSearchCurrent,
    history: (TAOBAO_CONFIG.search.history ?? []) as TaobaoSearchSnapshot[],
  },
  cart: { items: (TAOBAO_CONFIG.cart.items ?? []) as CartItem[] },
  checkout: TAOBAO_CONFIG.checkout as CheckoutDraft | null,
  orders: (TAOBAO_CONFIG.orders ?? []) as Order[],
  pendingPaymentIds: [],
  conversations: initialConversations,
  chatDrafts: {},
  questions: [],
  questionDrafts: {},
  questionPhotoDrafts: {},
};

// ---- Store ----

export const useTaobaoStore = createAppStoreWithActions<TaobaoState, TaobaoActions>(
  'taobao',
  initialState,
  (set, get) => ({
    updateProfile: patch => {
      if (patch.intro !== undefined && patch.intro.length > 100 || patch.signature !== undefined && patch.signature.length > 60) return false;
      if (patch.gender !== undefined && !['男', '女', '保密'].includes(patch.gender)) return false;
      if (patch.birthday && (!/^\d{4}-\d{2}-\d{2}$/.test(patch.birthday) || !Number.isFinite(Date.parse(patch.birthday)) || new Date(patch.birthday).toISOString().slice(0,10) !== patch.birthday || Date.parse(patch.birthday) > timeNow())) return false;
      set(s => ({user: {...s.user, ...patch}})); return true;
    },
    setAnswerDraft: (questionId, text) => set(s => ({answerDrafts: {...s.answerDrafts, [questionId]: text.slice(0, 500)}})),
    publishAnswer: (productId, questionId) => {
      const s = get(), text = (s.answerDrafts[questionId] ?? '').trim();
      const product = getProductsSync()?.find(p => p.id === productId);
      const valid = s.questions.some(q => q.id === questionId && q.productId === productId) || product && getQuestionFixtures(product, true).some(q => q.id === questionId);
      if (!valid || !text || text.length > 500) return false;
      set({answers: [...s.answers, {id: `a_${timeNow()}_${s.answers.length}`, questionId, productId, text, author: s.user.name, createdAt: timeNow()}], answerDrafts: {...s.answerDrafts, [questionId]: ''}});
      return true;
    },
    updateProfileName: (name) => {
      const value = name.trim();
      const length = getTaobaoNicknameLength(value);
      if (length < 4 || length > 24) return false;
      set(state => ({ user: { ...state.user, name: value } }));
      return true;
    },
    markConversationRead: (id) => set(state => ({
      conversations: state.conversations.map(c => c.id === id ? { ...c, unread: 0 } : c),
    })),
    markAllConversationsRead: () => set(state => ({
      conversations: state.conversations.map(c => ({ ...c, unread: 0 })),
    })),
    setChatDraft: (id, text) => set(state => ({ chatDrafts: { ...state.chatDrafts, [id]: text } })),
    sendChatMessage: (id) => {
      const state = get();
      const text = (state.chatDrafts[id] ?? '').trim();
      if (!text || !state.conversations.some(c => c.id === id)) return false;
      set(s => ({
        conversations: s.conversations.map(c => c.id === id ? {
          ...c, unread: 0, timeLabel: '刚刚',
          messages: [...c.messages, { id: `${id}_${timeNow()}_${c.messages.length}`, sender: 'user', text, timeLabel: '刚刚' }],
        } : c),
        chatDrafts: { ...s.chatDrafts, [id]: '' },
      }));
      return true;
    },
    ensureShopConversation: (shopId, shopName) => {
      const existing = get().conversations.find(c => c.category === 'shop' && (c.shopId === shopId || c.title === shopName));
      if (existing) return existing.id;
      const id = `shop_${shopId}`;
      set(state => ({ conversations: [{
        id, shopId, title: shopName, avatarText: shopName.charAt(0), avatarColor: '#ff5000',
        category: 'shop', unread: 0, timeLabel: '', messages: [],
      }, ...state.conversations] }));
      return id;
    },
    setQuestionDraft: (productId, text) => set(state => ({ questionDrafts: { ...state.questionDrafts, [productId]: text } })),
    setQuestionPhotoDraft: (productId, enabled) => set(state => ({ questionPhotoDrafts: { ...state.questionPhotoDrafts, [productId]: enabled } })),
    publishQuestion: (productId, requestPhotos) => {
      const state = get();
      const text = (state.questionDrafts[productId] ?? '').trim();
      if (!productId || !text) return false;
      set(s => ({
        questions: [{ id: `q_${timeNow()}_${s.questions.length}`, productId, text, author: s.user.name, createdAt: timeNow(), requestPhotos, owned: true }, ...s.questions],
        questionDrafts: { ...s.questionDrafts, [productId]: '' },
        questionPhotoDrafts: { ...s.questionPhotoDrafts, [productId]: false },
      }));
      return true;
    },
    // ── Search ────────────────────────────────────────────
    addRecentSearch: (query) => {
      const q = query.trim();
      if (!q) return;
      set(state => ({
        recentSearches: [
          { id: `${timeNow()}`, query: q },
          ...state.recentSearches.filter(item => item.query !== q),
        ].slice(0, 10),
      }));
    },

    clearRecentSearches: () => set({ recentSearches: [] }),

    setSearchCurrent: (patch) => {
      set(state => ({
        search: { ...state.search, current: { ...state.search.current, ...patch } },
      }));
    },

    recordSearchSnapshot: () => {
      set(state => {
        const id = `${state.search.history.length + 1}`;
        return {
          search: {
            ...state.search,
            history: [...state.search.history, { id, ...state.search.current }],
          },
        };
      });
    },

    // ── Cart ──────────────────────────────────────────────
    addToCart: (item) => {
      if (!Number.isSafeInteger(item.qty) || item.qty < 1 || !Number.isSafeInteger(item.priceCents * item.qty)) return;
      set(state => {
        const existing = state.cart.items.find(
          ci => ci.productId === item.productId && ci.skuLabel === item.skuLabel,
        );
        if (existing) {
          if (!Number.isSafeInteger((existing.qty + item.qty) * item.priceCents)) return {};
          return {
            cart: {
              items: state.cart.items.map(ci =>
                ci.id === existing.id ? { ...ci, qty: ci.qty + item.qty, selected: true } : ci,
              ),
            },
          };
        }
        const prefix = `ci_${timeNow()}`;
        let suffix = state.cart.items.length + 1;
        while (state.cart.items.some(ci => ci.id === `${prefix}_${suffix}`)) suffix++;
        const newItem: CartItem = { ...item, id: `${prefix}_${suffix}`, selected: true };
        return { cart: { items: [newItem, ...state.cart.items] } };
      });
    },

    setCartItemQty: (id, qty) => {
      if (!Number.isFinite(qty)) return;
      const next = Math.max(1, Math.floor(qty));
      const item = get().cart.items.find(ci => ci.id === id);
      if (!item || !Number.isSafeInteger(next * item.priceCents)) return;
      set(state => ({
        cart: { items: state.cart.items.map(ci => (ci.id === id ? { ...ci, qty: next } : ci)) },
      }));
    },

    removeCartItem: (id) => {
      set(state => ({ cart: { items: state.cart.items.filter(ci => ci.id !== id) } }));
    },

    toggleCartItem: (id) => {
      set(state => ({
        cart: {
          items: state.cart.items.map(ci =>
            ci.id === id ? { ...ci, selected: !ci.selected } : ci,
          ),
        },
      }));
    },

    toggleShopItems: (shopId) => {
      set(state => {
        const shopItems = state.cart.items.filter(ci => ci.shopId === shopId);
        const nextSelected = !shopItems.every(ci => ci.selected);
        return {
          cart: {
            items: state.cart.items.map(ci =>
              ci.shopId === shopId ? { ...ci, selected: nextSelected } : ci,
            ),
          },
        };
      });
    },

    setAllCartSelected: (selected) => {
      set(state => ({
        cart: { items: state.cart.items.map(ci => ({ ...ci, selected })) },
      }));
    },

    // ── Checkout / Orders ─────────────────────────────────
    setCheckoutDraft: (draft) => set({ checkout: draft }),

    submitOrder: () => {
      const state = get();
      const draft = state.checkout;
      if (!draft || draft.items.length === 0) return [];

      const address = state.addresses.find(a => a.id === draft.addressId) ?? state.addresses[0];
      if (!address || draft.items.some(item => !Number.isSafeInteger(item.qty) || item.qty < 1 ||
        !Number.isSafeInteger(item.priceCents) || item.priceCents < 0) ||
        !Number.isSafeInteger(draft.items.reduce((sum, item) => sum + item.priceCents * item.qty, 0))) return [];
      const orderAddress = {
        name: address.name,
        phone: address.phone,
        full: `${address.region} ${address.detail}`,
      };

      // 按店铺拆单（淘宝真实行为）
      const byShop = new Map<string, OrderItemDraft[]>();
      for (const item of draft.items) {
        const list = byShop.get(item.shopId) ?? [];
        list.push(item);
        byShop.set(item.shopId, list);
      }

      const createdAt = timeNow();
      const newOrders: Order[] = [...byShop.entries()].map(([shopId, items], i) => ({
        id: `o_${createdAt}_${state.orders.length + i + 1}`,
        createdAt,
        status: 'unpaid',
        shopId,
        shopName: items[0].shopName,
        items: items.map(({ shopId: _s, shopName: _n, cartItemId: _c, ...rest }): OrderItem => rest),
        totalCents: items.reduce((sum, it) => sum + it.priceCents * it.qty, 0),
        address: orderAddress,
      }));

      const purchasedCartIds = new Set(
        draft.source === 'cart'
          ? draft.items.map(it => it.cartItemId).filter(Boolean)
          : [],
      );

      set(s => ({
        orders: [...newOrders, ...s.orders],
        cart: { items: s.cart.items.filter(ci => !purchasedCartIds.has(ci.id)) },
        checkout: null,
        pendingPaymentIds: newOrders.map(order => order.id),
      }));
      return newOrders.map(order => order.id);
    },

    startPayment: (orderIds) => {
      const ids = get().orders.filter(order => order.status === 'unpaid' && orderIds.includes(order.id)).map(order => order.id);
      if (!ids.length) return false;
      set({ pendingPaymentIds: ids });
      return true;
    },
    confirmPayment: (method = 'balance') => {
      if (!['balance', 'bank'].includes(method)) return false;
      const state = get();
      if (!state.orders.some(order => order.status === 'unpaid' && state.pendingPaymentIds.includes(order.id))) return false;
      set(s => ({
        orders: s.orders.map(order => order.status === 'unpaid' && s.pendingPaymentIds.includes(order.id) ? { ...order, status: 'unshipped', payment: { method, simulated: true, paidAt: timeNow() } } : order),
        pendingPaymentIds: [],
      }));
      return true;
    },
    abandonPayment: () => set({ pendingPaymentIds: [] }),

    payOrder: (orderId) => {
      set(state => ({
        orders: state.orders.map(o =>
          o.id === orderId && o.status === 'unpaid' ? { ...o, status: 'unshipped' } : o,
        ),
      }));
    },
  }),
);

// ---- Memoized selectors ----

export type CartShopGroup = { shopId: string; shopName: string; items: CartItem[] };

/** 购物车按店铺分组（派生视图，store 内保持扁平数组） */
export const selectCartGroups = memoSelector(
  (s: TaobaoState & TaobaoActions) => s.cart.items,
  (items): CartShopGroup[] => {
    const groups: CartShopGroup[] = [];
    const byShop = new Map<string, CartShopGroup>();
    for (const item of items) {
      let g = byShop.get(item.shopId);
      if (!g) {
        g = { shopId: item.shopId, shopName: item.shopName, items: [] };
        byShop.set(item.shopId, g);
        groups.push(g);
      }
      g.items.push(item);
    }
    return groups;
  },
);

/** 勾选商品的合计金额（分） */
export const selectCartSelectedTotalCents = memoSelector(
  (s: TaobaoState & TaobaoActions) => s.cart.items,
  items => items.filter(i => i.selected).reduce((sum, i) => sum + i.priceCents * i.qty, 0),
);

/** 勾选商品的件数 */
export const selectCartSelectedCount = memoSelector(
  (s: TaobaoState & TaobaoActions) => s.cart.items,
  items => items.filter(i => i.selected).reduce((sum, i) => sum + i.qty, 0),
);
