export type Merchant = {
  id: string; name: string; nameEn: string; kind: 'drink' | 'food' | 'ktv' | 'retail';
  address: string; distance: string; rating: number; price: number; image: string; icon: string; tags: string[];
};
export type Order = {
  id: string; merchantId: string; kind: 'takeout' | 'retail' | 'voucher';
  title: string; amount: number; date: string; status: 'completed' | 'reviewed' | 'unpaid';
  items: string[];
};
export type ReviewMedia = { id: string; uri: string; type: 'image' | 'video' };
export type ReviewDraft = {
  text: string; overall: number; product: number; packaging: number; variety: number;
  rider: number | null; riderTags: string[]; anonymous: boolean; aiContent: boolean;
  media: ReviewMedia[]; receipt: ReviewMedia | null; recommendations: string[];
};
export type Review = ReviewDraft & { id: string; target: string; merchantId: string; author: string; createdAt: number };
