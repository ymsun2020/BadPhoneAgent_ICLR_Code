// Tier-2 component-level colors (Tier-1 semantic colors are in manifest.ts theme.colors)
export const colors = {
  // [brand gradients — Tailwind 表达不了的品牌渐变端点]
  brand_gradient_from: '#FF5000',
  brand_gradient_to: '#FF7E28',
  buy_gradient_from: '#FF7E28',
  buy_gradient_to: '#FF3000',

  // [price]
  price_red: '#FF5000',
} as const;

export const colorsDark: Partial<typeof colors> = {} as const;
