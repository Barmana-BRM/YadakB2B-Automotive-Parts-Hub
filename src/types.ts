/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum CustomerTier {
  WHOLESALER = 'WHOLESALER', // بنکدار / همکار عمده
  GARAGE = 'GARAGE',         // تعمیرگاه تخصصی
  RETAILER = 'RETAILER',     // فروشگاه خرده‌فروشی / مشتری عادی
}

export interface Part {
  id: string;
  nameFa: string;
  nameEn: string;
  oemNumber: string;         // کد فنی اصلی (SKU)
  altOemNumbers: string[];   // کدهای فنی جایگزین
  brandFa: string;
  brandEn: string;
  categoryFa: string;
  categoryEn: string;
  compatibleCarsFa: string[];
  compatibleCarsEn: string[];
  basePriceIrt: number;      // قیمت پایه به تومان
  stockLevel: number;        // موجودی انبار
  originFa: string;
  originEn: string;
  image: string;
  // B2B Advanced Fields from Document
  reference_oem?: string;      // کدهای فنی معادل اصلی برای افترمارکت
  numbers_part_old?: string[]; // شماره های فنی قدیمی یا جایگزین شده
  engine_codes?: string[];     // کدهای موتور سازگار
  synonyms_fa?: string[];      // نام‌های مترادف فارسی
  synonyms_en?: string[];      // نام‌های مترادف انگلیسی و فینگلیش
  keywords_year_model?: string[]; // مدل و سال به هر دو زبان
  supersession?: string;       // کد جایگزین در صورت تغییر شماره قطعه
  isGenuine?: boolean;         // تفکیک قطعه اصلی (Genuine) از افترمارکت (Aftermarket)
  explodedDiagram?: string;    // تصویر نقشه انفجاری EPC یا کاتالوگی ابعاد قطعه
  complementaryParts?: string[]; // شناسه قطعات مکمل (Frequently Bought Together)
  diagramPosition?: string;    // موقعیت در نمودار انفجاری
  
  // New Highly Detailed WordPress / WooCommerce Dynamic Specs (no hardcoding)
  subCategoryFa?: string;       // زیر دسته بندی فارسی
  subCategoryEn?: string;       // زیر دسته بندی انگلیسی
  conditionFa?: string;         // وضعیت فیزیکی (نو جنیون، افترمارکت، استوک، بازسازی شده)
  conditionEn?: string;         // وضعیت فیزیکی انگلیسی
  deliveryTimeFa?: string;      // زمان تحویل تقریبی فارسی
  deliveryTimeEn?: string;      // زمان تحویل تقریبی انگلیسی
  shippingCarrierFa?: string;   // اطلاعات باربری و ارسال فارسی
  shippingCarrierEn?: string;   // اطلاعات باربری و ارسال انگلیسی
  
  // Technical Tab Details
  introductionFa?: string;      // معرفی محصول فارسی
  introductionEn?: string;      // معرفی محصول انگلیسی
  materialFa?: string;          // جنس قطعه فارسی
  materialEn?: string;          // جنس قطعه انگلیسی
  dimensions?: string;          // ابعاد فیزیکی
  weight?: string;              // وزن قطعه
  packagingTypeFa?: string;     // نوع بسته بندی فارسی
  packagingTypeEn?: string;     // نوع بسته بندی انگلیسی
  standardsFa?: string;         // استانداردها فارسی
  standardsEn?: string;         // استانداردها انگلیسی
  detailedSpecs?: { keyFa: string; valueFa: string; keyEn: string; valueEn: string; }[]; // مشخصات فنی جدولی
  
  // Compatibility Matrix (tab 2)
  compatibilityMatrix?: {
    brand: string;
    modelFa: string;
    modelEn: string;
    years: string;
    engine: string;
    gearboxFa: string;
    gearboxEn: string;
    trimFa: string;
    trimEn: string;
  }[];
  
  // OEM technical Cross References (tab 3)
  crossReferences?: { brand: string; code: string; }[];
  
  // Related lists / upsells
  suggestedParts?: string[];    // شناسه قطعات پیشنهادی
  similarParts?: string[];      // شناسه قطعات مشابه
  upsellParts?: string[];       // شناسه قطعات Up-Sell
  crossSellParts?: string[];    // شناسه قطعات Cross-Sell
  
  // User interactive tabs (Reviews & QA)
  reviews?: {
    id: string;
    user: string;
    isVerified: boolean;
    stars: number;
    date: string;
    content: string;
    pros: string[];
    cons: string[];
    images?: string[];
    adminReply?: string;
    likes: number;
  }[];
  qas?: {
    id: string;
    question: string;
    asker: string;
    date: string;
    answers: {
      replier: string;
      content: string;
      date: string;
      isStaff: boolean;
    }[];
  }[];
  
  // Gallery
  galleryImages?: string[];     // گالری تصاویر محصول
  lastSyncTime?: string;        // آخرین زمان بروزرسانی از سپیدار
  requireInquiry?: boolean;     // آیا نیاز به استعلام دارد؟
  inquiryPhone?: string;        // شماره تماس استعلام (اختیاری)
}

export interface OrderItem {
  part: Part;
  quantity: number;
  finalUnitPrice: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'PENDING' | 'APPROVED' | 'PREPARING' | 'SHIPPED' | 'CANCELLED';
  statusFa: string;
  items: {
    partId: string;
    partName: string;
    oemNumber: string;
    quantity: number;
    price: number;
  }[];
  totalPrice: number;
  sepidarSyncStatus: 'SYNCED' | 'PENDING' | 'FAILED';
  sepidarInvoiceId?: string;
  paymentMethod?: 'online' | 'offline';
  offlineReceipt?: string;
  offlineBank?: string;
}

export interface RfqItem {
  oemOrName: string;
  quantity: number;
  carModel?: string;
  description?: string;
}

export interface Rfq {
  id: string;
  date: string;
  items: RfqItem[];
  status: 'AWAITING_PRICING' | 'PRICED' | 'ARCHIVED';
  statusFa: string;
  prices?: { [key: string]: number };
}

export interface SyncLog {
  id: string;
  timestamp: string;
  type: 'INFO' | 'SUCCESS' | 'ERROR' | 'WARNING';
  messageFa: string;
  messageEn: string;
}
