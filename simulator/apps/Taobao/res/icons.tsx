// Tier-2 drawable icons — 对应 AOSP res/drawable/*.xml
// 单色图标使用 currentColor
import {
  Home,
  Bell,
  Compass,
  MessageCircle,
  ShoppingCart,
  User,
  Search,
  Camera,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  X,
  Minus,
  Plus,
  Check,
  Store,
  Headset,
  Truck,
  Star,
  Ticket,
  Shirt,
  Smartphone,
  Tv,
  Sparkles,
  Cookie,
  Sofa,
  Baby,
  Dumbbell,
  Briefcase,
  Gem,
  BookOpen,
  PawPrint,
  Car,
  Package,
  CreditCard,
  ClipboardList,
  MessageSquareText,
  Settings,
  Filter,
  CircleCheck,
  Circle,
  Trash2,
  MapPin,
  ShoppingBag,
} from 'lucide-react';

// ── Tab bar ───────────────────────────────────────────────
export const IcTabHome = Home;
export const IcTabExplore = Compass;
export const IcTabMessage = MessageCircle;
export const IcTabCart = ShoppingCart;
export const IcTabMe = User;

// ── Navigation / chrome ──────────────────────────────────
export const IcNavBack = ArrowLeft;
export const IcNavForward = ChevronRight;
export const IcExpand = ChevronDown;
export const IcClose = X;

// ── Common actions ───────────────────────────────────────
export const IcSearch = Search;
export const IcCamera = Camera;
export const IcFilter = Filter;
export const IcCheck = Check;
export const IcMinus = Minus;
export const IcPlus = Plus;
export const IcTrash = Trash2;
export const IcCheckOn = CircleCheck;
export const IcCheckOff = Circle;

// ── Commerce ─────────────────────────────────────────────
export const IcCart = ShoppingCart;
export const IcShop = Store;
export const IcService = Headset;
export const IcTruck = Truck;
export const IcStar = Star;
export const IcCoupon = Ticket;
export const IcPackage = Package;
export const IcPay = CreditCard;
export const IcOrderList = ClipboardList;
export const IcReview = MessageSquareText;
export const IcSettings = Settings;
export const IcAddress = MapPin;
export const IcBell = Bell;

// ── 金刚区 categories ─────────────────────────────────────
export const IcCatWomens = Shirt;
export const IcCatMens = Shirt;
export const IcCatDigital = Smartphone;
export const IcCatAppliance = Tv;
export const IcCatBeauty = Sparkles;
export const IcCatFood = Cookie;
export const IcCatHome = Sofa;
export const IcCatBaby = Baby;
export const IcCatSports = Dumbbell;
export const IcCatBags = Briefcase;
export const IcCatJewelry = Gem;
export const IcCatBooks = BookOpen;
export const IcCatPets = PawPrint;
export const IcCatAuto = Car;

// ── App launcher ─────────────────────────────────────────
export const IcLauncher = ShoppingBag;

// ── Registry for dynamic lookup ──────────────────────────
export const ICON_REGISTRY: Record<string, any> = {
  IcTabHome,
  IcTabExplore,
  IcTabMessage,
  IcTabCart,
  IcTabMe,
  IcNavBack,
  IcNavForward,
  IcExpand,
  IcClose,
  IcSearch,
  IcCamera,
  IcFilter,
  IcCheck,
  IcMinus,
  IcPlus,
  IcTrash,
  IcCheckOn,
  IcCheckOff,
  IcCart,
  IcShop,
  IcService,
  IcTruck,
  IcStar,
  IcCoupon,
  IcPackage,
  IcPay,
  IcOrderList,
  IcReview,
  IcSettings,
  IcAddress,
  IcBell,
  IcCatWomens,
  IcCatMens,
  IcCatDigital,
  IcCatAppliance,
  IcCatBeauty,
  IcCatFood,
  IcCatHome,
  IcCatBaby,
  IcCatSports,
  IcCatBags,
  IcCatJewelry,
  IcCatBooks,
  IcCatPets,
  IcCatAuto,
  IcLauncher,
};
