import type { StringKey } from './res/strings';
import type { ICON_REGISTRY } from './res/icons';
import type { BillType, CategoryId } from './types';

export interface QianjiCategory {
  id: CategoryId;
  labelKey: StringKey;
  icon: keyof typeof ICON_REGISTRY;
}

export const BILL_TYPES: readonly BillType[] = ['expense', 'income', 'transfer'];

export const QIANJI_CATEGORIES: readonly QianjiCategory[] = [
  { id: 'meals', labelKey: 'category_meals', icon: 'IcMeals' },
  { id: 'daily', labelKey: 'category_daily', icon: 'IcDaily' },
  { id: 'transport', labelKey: 'category_transport', icon: 'IcTransport' },
  { id: 'study', labelKey: 'category_study', icon: 'IcStudy' },
  { id: 'coffee', labelKey: 'category_coffee', icon: 'IcCoffee' },
  { id: 'snack', labelKey: 'category_snack', icon: 'IcSnack' },
  { id: 'medical', labelKey: 'category_medical', icon: 'IcMedical' },
  { id: 'clothes', labelKey: 'category_clothes', icon: 'IcClothes' },
  { id: 'travel', labelKey: 'category_travel', icon: 'IcTravel' },
  { id: 'donate', labelKey: 'category_donate', icon: 'IcDonate' },
  { id: 'phone', labelKey: 'category_phone', icon: 'IcPhone' },
  { id: 'gift', labelKey: 'category_gift', icon: 'IcGift' },
  { id: 'fruit', labelKey: 'category_fruit', icon: 'IcFruit' },
  { id: 'digital', labelKey: 'category_digital', icon: 'IcDigital' },
  { id: 'wine', labelKey: 'category_wine', icon: 'IcWine' },
  { id: 'home', labelKey: 'category_home', icon: 'IcHome' },
  { id: 'car', labelKey: 'category_car', icon: 'IcCar' },
  { id: 'entertainment', labelKey: 'category_entertainment', icon: 'IcEntertainment' },
  { id: 'entertain', labelKey: 'category_entertain', icon: 'IcGift' },
  { id: 'sport', labelKey: 'category_sport', icon: 'IcSport' },
  { id: 'other', labelKey: 'category_other', icon: 'IcOther' },
  { id: 'utilities', labelKey: 'category_utilities', icon: 'IcUtilities' },
];
