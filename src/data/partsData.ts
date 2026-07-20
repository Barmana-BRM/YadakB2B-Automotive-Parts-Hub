/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Part } from '../types';

export const INITIAL_PARTS: Part[] = [
  {
    id: 'p1',
    nameFa: 'لنت ترمز جلو سرامیکی توسان و اسپورتیج Hi-Q',
    nameEn: 'Ceramic Front Brake Pads - Tucson & Sportage Hi-Q',
    oemNumber: '58101-2SA10',
    altOemNumbers: ['581012SA10', 'SP1399', 'HP1399', '58101-2S000'],
    brandFa: 'های‌کیو (Hi-Q)',
    brandEn: 'Sangsin Hi-Q',
    categoryFa: 'سیستم ترمز',
    categoryEn: 'Braking System',
    compatibleCarsFa: ['هیوندای توسان (LM) ۲۰۱۱-۲۰۱۵', 'کیا اسپورتیج (SL) ۲۰۱۱-۲۰۱۶'],
    compatibleCarsEn: ['Hyundai Tucson (LM) 2011-2015', 'Kia Sportage (SL) 2011-2016'],
    basePriceIrt: 2450000,
    stockLevel: 145,
    originFa: 'کره جنوبی',
    originEn: 'South Korea',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=400',
    isGenuine: false,
    reference_oem: '58101-2S000',
    engine_codes: ['G4KE', 'G4KD'],
    synonyms_fa: ['لنت جلو', 'لنت ترمز توسان', 'لنت اسپورتیج', 'لنت سرامیکی توسان'],
    synonyms_en: ['front brake pad', 'tucson pad', 'hi-q pad', 'sangsin brake'],
    keywords_year_model: ['tucson 2015', 'توسان ۲۰۱۵', 'اسپورتیج ۲۰۱۶'],
    supersession: '58101-2S010',
    explodedDiagram: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600',
    complementaryParts: ['p6'],
    diagramPosition: 'A-24',
    
    // WooCommerce Extra Specs
    subCategoryFa: 'لنت ترمز دیسکی جلو',
    subCategoryEn: 'Front Disc Brake Pads',
    conditionFa: 'نو (افترمارکت گرید A+)',
    conditionEn: 'New (Premium Aftermarket)',
    deliveryTimeFa: '۱ الی ۲ روز کاری (ارسال فوری تهران)',
    deliveryTimeEn: '1-2 Business Days (Immediate Tehran Deliver)',
    shippingCarrierFa: 'ارسال با تیپاکس، باربری وطن یا پیک شهری اکسپرس',
    shippingCarrierEn: 'Tipax, Vatan Heavy Freight, or City Express Courier',
    
    // Technical specs
    introductionFa: 'لنت ترمز سرامیکی های‌کیو (Hi-Q) ساخت شرکت معتبر سانگ‌شین کره جنوبی، یکی از باکیفیت‌ترین قطعات افترمارکتی سیستم ترمز در بازار ایران است. این لنت با بهره‌گیری از مواد سرامیکی بدون آزبست، ترمزگیری بسیار نرم، بی‌صدا و بدون گرد لنت را بر روی دیسک ترمز تضمین می‌نماید و طول عمر بسیار بالایی دارد.',
    introductionEn: 'Sangsin Hi-Q Ceramic Front Brake Pads represent the premium benchmark of aftermarket brake engineering in South Korea. Formulated with asbestos-free organic carbon fiber compounds, it guarantees noise-free, zero-dust deceleration with immense thermal durability.',
    materialFa: 'فرمولاسیون نیمه‌سرامیکی ارگانیک بدون سرب و جیوه (Non-Asbestos Premium Ceramic)',
    materialEn: 'Lead-free, Non-Asbestos Premium Organic Ceramic',
    dimensions: '141.2 x 59.5 x 17.0 mm',
    weight: '1.85 kg',
    packagingTypeFa: 'کارتن لمینت سانگ‌شین با هولوگرام اصالت کالا و برچسب شبنم',
    packagingTypeEn: 'Genuine Sangsin laminated box with barcode & warranty seal',
    standardsFa: 'استاندارد ایمنی اروپا ECE R90, گواهی کیفیت ISO/TS 16949',
    standardsEn: 'ECE R-90 Safety Certificate, ISO/TS 16949 Quality Standard',
    detailedSpecs: [
      { keyFa: 'ضریب اصطکاک کالا', valueFa: '0.42μ - ترمزگیری عالی در باران', keyEn: 'Friction Coefficient', valueEn: '0.42μ - High friction' },
      { keyFa: 'مقاومت حرارتی', valueFa: 'تا دمای ۶۵۰ درجه سانتی‌گراد', keyEn: 'Thermal Limit', valueEn: 'Up to 650°C' },
      { keyFa: 'سنسور سایش الکترونیکی', valueFa: 'دارای خار هشدار مکانیکی سایش دیسک', keyEn: 'Wear Sensor', valueEn: 'Mechanical acoustic wear indicator included' }
    ],
    
    // Vehicle Compatibility Matrix
    compatibilityMatrix: [
      { brand: 'Hyundai', modelFa: 'توسان LM', modelEn: 'Tucson LM', years: '2011-2015', engine: '2.4L Theta II', gearboxFa: 'اتوماتیک ۶ سرعته', gearboxEn: '6-Speed Auto', trimFa: 'تک دیفرانسیل و دو دیفرانسیل', trimEn: 'FWD & AWD' },
      { brand: 'Kia', modelFa: 'اسپورتیج SL', modelEn: 'Sportage SL', years: '2011-2016', engine: '2.4L Theta II', gearboxFa: 'اتوماتیک ۶ سرعته', gearboxEn: '6-Speed Auto', trimFa: 'دو دیفرانسیل (AWD)', trimEn: 'AWD Sport' },
      { brand: 'Hyundai', modelFa: 'سوناتا YF', modelEn: 'Sonata YF', years: '2011-2014', engine: '2.4L GDI / MPI', gearboxFa: 'اتوماتیک شیفت‌رونیک', gearboxEn: 'Auto Shiftronic', trimFa: 'فول آپشن شرکتی', trimEn: 'GLS Comfort' }
    ],
    
    // Cross references
    crossReferences: [
      { brand: 'Brembo', code: 'P 30 056' },
      { brand: 'TRW', code: 'GDB3516' },
      { brand: 'TEXTAR', code: '2493401' },
      { brand: 'MANDO', code: 'MPH39' }
    ],
    
    suggestedParts: ['p6', 'p4'],
    similarParts: ['p4'],
    upsellParts: ['p6'],
    crossSellParts: ['p4', 'p6'],
    
    galleryImages: [
      'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: '۱ دقیقه پیش (همگام با سپیدار مرکزی)',
    
    reviews: [
      { id: 'rev-1', user: 'امید علیزاده (تعمیرگاه نوین)', isVerified: true, stars: 5, date: '۱۴۰۵/۰۴/۱۰', content: 'من تا به حال بیش از ۴۰ جفت از این لنت را روی توسان مشتریان نصب کرده‌ام. بسیار نرم و بی‌صدا است و مشتریان کاملاً راضی هستند. پیشنهاد می‌کنم حتماً بخرید.', pros: ['ترمز بی‌صدا', 'عمر بالا', 'بدون دوده سیاه'], cons: ['قیمت نسبتاً بالاتر از برندهای متفرقه چینی'], adminReply: 'با تشکر از همکاری صمیمانه شما همکار گرامی. کیفیت سانگ‌شین همیشه تضمین شده است.', likes: 14 },
      { id: 'rev-2', user: 'مکانیکی سهیل شمیران', isVerified: true, stars: 4, date: '۱۴۰۵/۰۴/۰۲', content: 'کیفیت گیرایی عالی است اما باید دیسک ترمز حتماً لبه نداشته باشد، در غیر این صورت تا چند روز صدای سوت خفیف می‌دهد.', pros: ['قدرت ایستایی عالی در سرعت‌های بالا'], cons: ['نیاز به تراش دیسک در صورت لبه‌دار بودن'], likes: 8 }
    ],
    qas: [
      {
        id: 'qa-1',
        question: 'آیا این لنت به خودروی اسپورتیج مدل ۲۰۱۷ نیوفیس هم می‌خورد؟',
        asker: 'یدک‌فروشی پایتخت',
        date: '۱۴۰۵/۰۳/۲۵',
        answers: [
          { replier: 'پشتیبانی فنی قطعات (مدیریت)', content: 'خیر همکار گرامی. برای اسپورتیج مدل ۲۰۱۷ به بعد (اتاق QL) لنت با پارت نامبر دیگری عرضه شده است که می‌توانید در بخش جستجوی پیشرفته بر اساس سال تولید پیدا کنید.', date: '۱۴۰۵/۰۳/۲۶', isStaff: true }
        ]
      }
    ]
  },
  {
    id: 'p2',
    nameFa: 'فیلتر روغن اصلی ۹۰۹۱۵-YZZD2 تویوتا لندکروز',
    nameEn: 'Genuine Oil Filter Toyota Land Cruiser & Hilux',
    oemNumber: '90915-YZZD2',
    altOemNumbers: ['90915YZZD2', '90915-YZZD4', '90915-20003'],
    brandFa: 'جنیون پارتس (Toyota Genuine)',
    brandEn: 'Toyota Genuine Parts',
    categoryFa: 'فیلترها',
    categoryEn: 'Filters',
    compatibleCarsFa: ['تویوتا لندکروز V6 موتور ۱GR', 'تویوتا هایلوکس ۲.۷ موتور ۲TR', 'تویوتا پرادو ۲.۷ و ۴.۰'],
    compatibleCarsEn: ['Toyota Land Cruiser V6 1GR', 'Toyota Hilux 2.7 2TR', 'Toyota Prado 2.7 & 4.0'],
    basePriceIrt: 550000,
    stockLevel: 420,
    originFa: 'تایلند (تحت لیسانس تویوتا ژاپن)',
    originEn: 'Thailand (Under Toyota Japan License)',
    image: 'https://images.unsplash.com/photo-1552656967-7a0991a13906?auto=format&fit=crop&q=80&w=400',
    isGenuine: true,
    engine_codes: ['1GR-FE', '2TR-FE', '1KD-FTV'],
    synonyms_fa: ['فیلتر روغن', 'فیلتر پرادو', 'فیلتر هایلوکس', 'فیلتر لندکروز اصلی'],
    synonyms_en: ['oil filter hilux', 'oil filter prado', 'genuine filter', 'toyota yzzd2'],
    keywords_year_model: ['hilux 2012', 'هایلوکس ۲۰۱۴', 'لندکروز ۲۰۱۰'],
    supersession: '90915-YZZJ2',
    explodedDiagram: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=600',
    diagramPosition: 'B-12',
    
    subCategoryFa: 'فیلتر روغن فلزی رزوه پیچی',
    subCategoryEn: 'Spin-On Oil Filters',
    conditionFa: 'اصلی شرکتی (Toyota Genuine)',
    conditionEn: '100% Genuine Corporate Part',
    deliveryTimeFa: 'فوری (تحویل ۲ ساعته در تهران، ۲۴ ساعته شهرستان)',
    deliveryTimeEn: 'Express (2 Hours Tehran, 24 Hours Other Cities)',
    shippingCarrierFa: 'ارسال با تیپاکس، باربری‌های خیابان امیرکبیر یا اسنپ‌باکس',
    shippingCarrierEn: 'Tipax, SnapBox, or Amir Kabir Terminal Delivery',
    
    introductionFa: 'فیلتر روغن اصلی تویوتا جنیون پارتس با پارت نامبر ۹۰۹۱۵-YZZD2، فیلتر استاندارد کارخانه‌ای برای پیشرانه‌های ۶ سیلندر و ۴ سیلندر بنزینی و دیزلی تویوتا از جمله لندکروز، پرادو و هایلوکس است. این قطعه ساخت شعبه رسمی تویوتا در تایلند بوده و دارای کاغذ سلولزی فیلتراسیون بسیار باکیفیت و شیر تخلیه فشار اضطراری فلزی اورجینال می‌باشد.',
    introductionEn: 'Toyota Genuine Parts Spin-On Oil Filter 90915-YZZD2 is the factory-certified replacement filter engineered for Land Cruiser V6, Hilux, and Prado engines. Featuring advanced microfiber media and precise backflow valves.',
    materialFa: 'پوسته فولادی ضد خوردگی و کاغذ سلولزی اشباع‌شده با الیاف نانو',
    materialEn: 'Heavy duty steel canister with organic nano-fiber cellulose media',
    dimensions: 'Φ74 mm x Height 85 mm, Thread Size 3/4-16 UNF',
    weight: '0.34 kg',
    packagingTypeFa: 'جعبه قرمز رنگ اختصاصی Toyota Genuine با چاپ سه بعدی و هولوگرام تویوتا',
    packagingTypeEn: 'Red corporate Toyota packaging with barcode security stamp',
    standardsFa: 'استاندارد جهانی تویوتا موتور کورپوریشن ژاپن',
    standardsEn: 'Toyota Motor Corporation Global QC Standards',
    detailedSpecs: [
      { keyFa: 'حجم عبور جریان روغن', valueFa: '۳۵ لیتر در دقیقه بدون افت فشار', keyEn: 'Flow Rate', valueEn: '35 Liters per minute continuous' },
      { keyFa: 'فشار کاری سوپاپ اطمینان', valueFa: '1.2 bar فشار مازاد سوپاپ بای‌پس', keyEn: 'Bypass Valve Pressure', valueEn: '1.2 bar pressure rating' }
    ],
    
    compatibilityMatrix: [
      { brand: 'Toyota', modelFa: 'لندکروز V6 اتاق ۱۰۰ و ۲۰۰', modelEn: 'Land Cruiser V6 J100 / J200', years: '2005-2015', engine: '4.0L 1GR-FE', gearboxFa: '۵ سرعته اتوماتیک', gearboxEn: '5-Speed Auto', trimFa: 'موتور ۶ سیلندر انژکتوری', trimEn: '4.0L V6 Petrol' },
      { brand: 'Toyota', modelFa: 'هایلوکس تک و دو دیفرانسیل', modelEn: 'Hilux Vigo', years: '2006-2015', engine: '2.7L 2TR-FE', gearboxFa: 'دستی و اتوماتیک', gearboxEn: 'Manual / Automatic', trimFa: 'مدل‌های دوکابین بلند', trimEn: 'Double Cabin FWD/4WD' },
      { brand: 'Toyota', modelFa: 'پرادو ۲۷۰۰', modelEn: 'Prado J120 / J150', years: '2005-2017', engine: '2.7L 2TR-FE', gearboxFa: 'اتوماتیک ۴ و ۵ دنده', gearboxEn: 'Auto Transmission', trimFa: '۳ درب و ۵ درب', trimEn: 'TX & GX Grades' }
    ],
    crossReferences: [
      { brand: 'Bosch', code: '0 986 452 044' },
      { brand: 'Mann-Filter', code: 'W 712/83' },
      { brand: 'Denso', code: '150-1010' }
    ],
    suggestedParts: ['p1', 'p3'],
    similarParts: ['p3'],
    galleryImages: [
      'https://images.unsplash.com/photo-1552656967-7a0991a13906?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: 'هم‌اکنون (بروزرسانی مستقیم از سپیدار سیستم)',
    reviews: [
      { id: 'rev-3', user: 'یدکی تویوتا امیرکبیر', isVerified: true, stars: 5, date: '۱۴۰۵/۰۴/۱۴', content: 'صد درصد جنس اصلی است. رنگ نوشته‌ها و واشر دور فیلتر و سوپاپ ته آن کاملاً نشان‌دهنده اصالت کالا است. بازار پر از فیلترهای تقلبی است ولی این جنس جنیون واقعی است.', pros: ['اورجینال شرکتی', 'واشر دوبل نسوز عالی', 'کارتن سنگین اورجینال'], cons: ['قیمت بالا در مقابل فیلتر ایرانی سرکان'], likes: 23 }
    ]
  },
  {
    id: 'p3',
    nameFa: 'واتر پمپ آیسین نیسان ماکسیما موتور ۳۰۰۰',
    nameEn: 'Water Pump Aisin Nissan Maxima 3.0L',
    oemNumber: '21010-4M500',
    altOemNumbers: ['210104M500', 'WPN-002', '21010-4M525', '21010-31U02'],
    brandFa: 'آیسین (Aisin)',
    brandEn: 'Aisin Japan',
    categoryFa: 'سیستم سرمایشی',
    categoryEn: 'Cooling System',
    compatibleCarsFa: ['نیسان ماکسیما ۳.۰ ۶ سیلندر اتومات و دنده', 'نیسان قشقایی ۲.۰'],
    compatibleCarsEn: ['Nissan Maxima 3.0 V6', 'Nissan Qashqai 2.0'],
    basePriceIrt: 0, // Zero price to trigger WhatsApp quote button!
    stockLevel: 18,
    originFa: 'ژاپن',
    originEn: 'Japan',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400',
    isGenuine: false,
    reference_oem: '21010-4M525',
    engine_codes: ['VQ30DE', 'MR20DE'],
    synonyms_fa: ['واترپمپ ماکسیما اصلی', 'پمپ آب ماکسیما', 'واتر پمپ قشقایی ژاپنی'],
    synonyms_en: ['water pump maxima', 'waterpump maxima', 'vater pomp maxima', 'aisin wpn-002'],
    keywords_year_model: ['maxima 2008', 'ماکسیما ۱۳۸۹'],
    supersession: '21010-4M510',
    explodedDiagram: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
    complementaryParts: ['p5'],
    diagramPosition: 'C-08',
    
    subCategoryFa: 'واتر پمپ و سیستم خنک‌کننده موتور',
    subCategoryEn: 'Engine Water Pumps & Cooling',
    conditionFa: 'نو (ژاپنی گرید OE-Premium)',
    conditionEn: 'New (Japan OE-Premium)',
    deliveryTimeFa: '۱ الی ۳ روز کاری طبق فواصل شهرستان‌ها',
    deliveryTimeEn: '1-3 Business Days depending on shipping location',
    shippingCarrierFa: 'ارسال پس‌کرایه با باربری یا تیپاکس کشوری',
    shippingCarrierEn: 'Domestic Freight Forwarding (Freight Collect) or Tipax',
    
    introductionFa: 'واتر پمپ نیسان ماکسیما ساخت کمپانی آیسین (Aisin) ژاپن، از بزرگترین همکاران زنجیره تامین گروه تویوتا و نیسان، بهترین جایگزین برای قطعه فابریک ماکسیما است. با توجه به حساسیت فوق‌العاده موتورهای ۶ سیلندر VQ30 به دما، استفاده از واترپمپ اصلی با پروانه‌های چدنی ضد خوردگی جهت جلوگیری از سوختن واشر سرسیلندر امری کاملاً حیاتی است.',
    introductionEn: 'Aisin OE Replacement Engine Water Pump WPN-002 delivers precise cooling fluid circulation for Nissan VQ30DE 3.0L engines. Precision die-cast aluminum housing with specialized long-life bearing.',
    materialFa: 'آلومینیوم دایکست حرارت‌دیده با پروانه چدنی آبکاری شده مقاوم در برابر خوردگی آب',
    materialEn: 'Die-cast premium aluminum housing with anti-corrosion cast-iron impeller',
    dimensions: '165 x 120 x 95 mm',
    weight: '1.20 kg',
    packagingTypeFa: 'جعبه کارتنی آبی تیره آیسین هولوگرام‌دار به همراه واشر آب‌بندی گرافیتی اصلی',
    packagingTypeEn: 'Blue brand Aisin box with pre-cut high-performance carbon gasket',
    standardsFa: 'استاندارد کارخانه‌ای نیسان موتور ژاپن JIS K2234',
    standardsEn: 'Nissan OEM Quality Standards (JIS K2234 Approved)',
    detailedSpecs: [
      { keyFa: 'نوع واشر جانبی همراه', valueFa: 'واشر اورینگ نسوز گرافیتی ضد نشت', keyEn: 'Gasket Type', valueEn: 'Carbon graphite sheet gasket included' },
      { keyFa: 'بلبرینگ مرکزی و شفت', valueFa: 'شفت فولادی آلیاژی دو ردیفه سخت‌کاری شده', keyEn: 'Bearing Design', valueEn: 'Double-row heavy duty hardened steel axle' }
    ],
    compatibilityMatrix: [
      { brand: 'Nissan', modelFa: 'ماکسیما دنده‌ای و اتوماتیک ایران', modelEn: 'Nissan Maxima A33', years: '1380-1391', engine: '3.0L V6 VQ30DE', gearboxFa: '۵ دنده دستی / ۴ سرعته اتومات', gearboxEn: '5-Speed MT / 4-Speed AT', trimFa: 'مونتاژ پارس خودرو (تیپ معمولی و فول)', trimEn: 'SE / GXE Assemblies' }
    ],
    crossReferences: [
      { brand: 'NPW', code: 'N-31' },
      { brand: 'GMB', code: 'GWN-51A' },
      { brand: 'NISSAN', code: '21010-31U25' }
    ],
    suggestedParts: ['p5'],
    similarParts: ['p5'],
    galleryImages: [
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: '۱۰ دقیقه پیش از سیستم سپیدار همکاران',
    reviews: [
      { id: 'rev-4', user: 'امیر ماکسیماسواران', isVerified: true, stars: 5, date: '۱۴۰۵/۰۳/۱۸', content: 'یک بار واترپمپ چینی ارزان انداختم ماشین واشر زد! بعد مکانیک گفت فقط آیسین بنداز. الان دو سال است عالی کار می‌کند و آمپر آب وسط بالاتر نمی‌رود.', pros: ['پروانه فلزی محکم', 'بدون سر و صدا و لقی شفت', 'آمپر آب ثابت می‌ماند'], cons: ['مدتی است در بازار کمیاب شده است'], likes: 19 }
    ]
  },
  {
    id: 'p4',
    nameFa: 'شمع سوزنی ایریدیوم لیزری NGK ژاپن',
    nameEn: 'Laser Iridium Spark Plug NGK - SILZKR7B11',
    oemNumber: 'SILZKR7B11',
    altOemNumbers: ['9723', 'SILZKR7B-11', '18846-11070', '1884611070'],
    brandFa: 'ان‌جی‌کی (NGK)',
    brandEn: 'NGK Spark Plugs',
    categoryFa: 'سیستم احتراق',
    categoryEn: 'Ignition System',
    compatibleCarsFa: ['هیوندای النترا ۱.۸ و ۲.۰', 'کیا سراتو سایپا ۲.۰', 'هیوندای اکسنت ۱.۶'],
    compatibleCarsEn: ['Hyundai Elantra 1.8 / 2.0', 'Kia Cerato Saipa 2.0', 'Hyundai Accent 1.6'],
    basePriceIrt: 620000,
    stockLevel: 800,
    originFa: 'ژاپن',
    originEn: 'Japan',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400',
    isGenuine: false,
    engine_codes: ['G4NB', 'G4KD', 'G4FC'],
    synonyms_fa: ['شمع النترا', 'شمع سراتو سایپا', 'شمع سوزنی ان جی کی اصلی', 'شمع پایه بلند هیوندای'],
    synonyms_en: ['spark plug elantra', 'ngk plug', 'laser iridium silzkr7b11', 'kia spark plug'],
    keywords_year_model: ['elantra 2016', 'النترا ۲۰۱۶', 'سراتو ۱۳۹۷'],
    supersession: '18846-11070',
    explodedDiagram: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600',
    diagramPosition: 'E-03',
    
    subCategoryFa: 'شمع موتور سوزنی پایه بلند',
    subCategoryEn: 'Long-Reach Spark Plugs',
    conditionFa: 'نو اورجینال (NGK ژاپن درجه یک)',
    conditionEn: 'New Brand Original (NGK Japan Premium)',
    deliveryTimeFa: '۱ الی ۲ روز کاری (ارسال با پست پیشتاز یا اسنپ)',
    deliveryTimeEn: '1-2 Days (Post Office or Express Snapp)',
    shippingCarrierFa: 'پاکت پستی حباب‌دار از طریق پست ملی، تیپاکس سریع یا پیک',
    shippingCarrierEn: 'Padded post mail, Tipax express parcel, or Local Courier',
    
    introductionFa: 'شمع ایریدیوم لیزری ان‌جی‌کی (NGK Laser Iridium) شماره فنی SILZKR7B11 ساخت کشور ژاپن، از برترین تکنولوژی‌های شمع موتور در دنیا بهره‌مند است. الکترود مرکزی این شمع از آلیاژ خالص ایریدیوم جوشکاری شده با لیزر ساخته شده و پلاتین پشت الکترود منفی عمر مفید فوق‌العاده بالای ۱۰۰ هزار کیلومتر را ایجاد می‌کند.',
    introductionEn: 'NGK Laser Iridium Spark Plugs provide superior ignition and long service life. The laser-welded iridium center electrode tip ensures high durability and stable sparks.',
    materialFa: 'الکترود ایریدیوم خالص لیزری با نقطه ذوب بالا و واشر ضد نشت هوا',
    materialEn: 'Pure Iridium center electrode and Platinum ground pad',
    dimensions: 'Thread Diameter 12mm, Thread Reach 26.5mm, Hex Size 16mm',
    weight: '0.05 kg',
    packagingTypeFa: 'جعبه تک قطعه زرد رنگ سوزنی با محافظ سرامیک نوک شمع',
    packagingTypeEn: 'Yellow single pack cardboard with plastic thread protector ring',
    standardsFa: 'استاندارد جهانی خودروسازی ژاپن و ISO 19206',
    standardsEn: 'Japanese Automotive Quality Standard & ISO 19206 certified',
    detailedSpecs: [
      { keyFa: 'فواصل دهانه شمع (Gap)', valueFa: '1.1 mm تنظیم شده کارخانه‌ای', keyEn: 'Spark Gap', valueEn: '1.1 mm pre-set gap' },
      { keyFa: 'طول عمر مفید تایید شده', valueFa: '۱۰۰ هزار کیلومتر رانندگی مداوم', keyEn: 'Service Life', valueEn: '100,000 Kilometers certified lifespan' }
    ],
    
    compatibilityMatrix: [
      { brand: 'Hyundai', modelFa: 'النترا ۱۸۰۰ و ۲۰۰۰', modelEn: 'Elantra MD / AD', years: '2012-2018', engine: '1.8L Nu / 2.0L MPI', gearboxFa: '۶ سرعته شیفت‌رونیک', gearboxEn: '6-Speed Auto', trimFa: 'تیپ‌های GLS و فول وارداتی', trimEn: 'GLS / Limited Edition' },
      { brand: 'Kia', modelFa: 'سراتو سایپا و وارداتی YD', modelEn: 'Cerato YD / Saipa', years: '2013-2018', engine: '2.0L Nu DOHC', gearboxFa: '۶ دنده دستی و اتومات', gearboxEn: 'Manual / Automatic', trimFa: 'مدل‌های مونتاژ سایپا ۲ لیتری', trimEn: 'Saipa 2.0L Assembly' }
    ],
    crossReferences: [
      { brand: 'Denso', code: 'DXE22HR11' },
      { brand: 'Champion', code: 'RER8WYB4' },
      { brand: 'Bosch', code: 'FR7NPP332' }
    ],
    suggestedParts: ['p1'],
    similarParts: ['p1'],
    galleryImages: [
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: '۲ دقیقه پیش (سیستم مرکزی انبار امیرکبیر)',
    reviews: [
      { id: 'rev-5', user: 'مهندس حسینی (تیونینگ آریا)', isVerified: true, stars: 5, date: '۱۴۰۵/۰۴/۰۹', content: 'من روی النترا ۲۰۱۴ خودم نصب کردم. کپ اولیه موتور کاملاً برطرف شد و شتاب اولیه محسوساً بهتر شد. مصرف سوخت هم حدود نیم لیتر کاهش داشت. فقط دقت کنید شمع فیک در بازار زیاد است اما این کالا اصلی ژاپن است.', pros: ['کاهش شدید مصرف سوخت', 'حذف کوپ اولیه النترا', 'عمر زیاد و جرقه پایدار'], cons: ['نیاز به آچار شمع ۱۶ باریک برای نصب دارد'], likes: 15 }
    ]
  },
  {
    id: 'p5',
    nameFa: 'تسمه تایم ۱۰۴ دندانه TU5 کنتیننتال آلمان',
    nameEn: 'Timing Belt 104 Teeth TU5 - Continental',
    oemNumber: '0816.H7',
    altOemNumbers: ['0816H7', 'CT1065', '104RP254', '0816.F5'],
    brandFa: 'کنتیننتال (Continental)',
    brandEn: 'Continental Contitech',
    categoryFa: 'موتوری و تسمه‌ها',
    categoryEn: 'Engine & Belts',
    compatibleCarsFa: ['پژو ۲۰۶ تیپ ۵ و ۶ موتور TU5', 'پژو ۲۰۷ دنده‌ای و اتوماتیک', 'رانا ۱.۶ TU5', 'پژو پارس موتور TU5'],
    compatibleCarsEn: ['Peugeot 206 TU5', 'Peugeot 207 TU5', 'Runna 1.6 TU5', 'Peugeot Pars LX TU5'],
    basePriceIrt: 1250000,
    stockLevel: 180,
    originFa: 'آلمان',
    originEn: 'Germany',
    image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=400',
    isGenuine: false,
    engine_codes: ['TU5', 'TU5JP4'],
    synonyms_fa: ['تسمه تایم ۲۰۶', 'تسمه رانا TU5', 'تسمه تایمینگ ۱۰۴ دنده', 'تسمه تایم آلمانی'],
    synonyms_en: ['timing belt 206', 'tu5 belt', 'contitech ct1065', '207 timing belt'],
    keywords_year_model: ['206 tu5', '۲۰۶ تیپ ۵', 'پارس ال ایکس'],
    explodedDiagram: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=600',
    diagramPosition: 'M-11',
    
    subCategoryFa: 'تسمه تایمینگ موتور خودرو',
    subCategoryEn: 'Timing & Engine Belts',
    conditionFa: 'نو (ساخت کنتیننتال آلمان با بیمه کارآفرین)',
    conditionEn: 'New Brand Original (ContiTech Germany with Insurance)',
    deliveryTimeFa: '۱ روزه در تهران، ۲ الی ۳ روزه شهرهای دیگر با باربری یا پست',
    deliveryTimeEn: '1 Day Tehran, 2-3 Days other cities via Tipax',
    shippingCarrierFa: 'پاکت یا جعبه اختصاصی ضد ضربه، ارسال با تیپاکس یا پست سریع الکترونیکی',
    shippingCarrierEn: 'Heavy plastic envelope, shipped via domestic parcel service',
    
    introductionFa: 'تسمه تایم ۱۰۴ دندانه موتور TU5 ساخت کارخانه کنتی‌تک (ContiTech) زیرمجموعه گروه بزرگ کنتیننتال آلمان، معتبرترین برند تولیدکننده تسمه در صنعت خودروسازی جهان است. این تسمه با تارهای شیشه‌ای تقویت شده داخلی و لایه رویی لاستیک HNBR، مقاومت دمایی تا ۱۴۰ درجه و طول عمر بی‌رقیب ۸۰ هزار کیلومتری را در بدترین شرایط شهری تضمین می‌کند.',
    introductionEn: 'Continental ContiTech CT1065 Engine Timing Belt features high-grade HNBR rubber compound with fiberglass tension cords to sustain heavy RPM shifts in TU5 engines.',
    materialFa: 'پلیمر لاستیک HNBR (پلی بوتادین نیتریل هیدروژنه) تقویت شده با فایبرگلاس با مقاومت حرارتی بالا',
    materialEn: 'High-Temperature HNBR reinforced with robust fiberglass tension cords',
    dimensions: '104 Teeth, Pitch 9.525 mm, Width 22 mm',
    weight: '0.22 kg',
    packagingTypeFa: 'کارتن زرد و مشکی کنتیننتال آلمان به همراه برچسب گارانتی رسمی تعویض خسارت',
    packagingTypeEn: 'Yellow-black original ContiTech packaging with insurance claim form',
    standardsFa: 'استاندارد ملی کیفیت اروپا EN ISO 5296, گواهی ایمنی اتحادیه اروپا',
    standardsEn: 'EN ISO 5296 Quality Assurance & Peugeot Citroen PSA Standards',
    detailedSpecs: [
      { keyFa: 'تعداد دندانه‌های کالا', valueFa: '۱۰۴ دندانه استاندارد موتور TU5', keyEn: 'Teeth Count', valueEn: '104 heavy teeth' },
      { keyFa: 'بازه کارکرد گارانتی بیمه', valueFa: '۶۰ هزار کیلومتر یا ۲ سال تعهد خسارت موتور', keyEn: 'Warranty Miles', valueEn: '60,000 Kilometers full liability insurance' }
    ],
    
    compatibilityMatrix: [
      { brand: 'Peugeot', modelFa: 'پژو ۲۰۶ تیپ ۵ و ۶', modelEn: 'Peugeot 206 Type 5/6', years: '1382-1402', engine: '1.6L TU5 16V', gearboxFa: '۵ سرعته دستی MA / اتومات AL4', gearboxEn: 'Manual MA / Auto AL4', trimFa: 'مدل‌های فرانسوی و ایرانیزه شده', trimEn: 'Hatchback / SD sedan' },
      { brand: 'Peugeot', modelFa: 'پژو ۲۰۷i دنده‌ای و اتوماتیک', modelEn: 'Peugeot 207i', years: '1389-1403', engine: '1.6L TU5 16V', gearboxFa: 'گیربکس دستی و اتوماتیک ۴ و ۵ دنده', gearboxEn: 'MT / AT Transmissions', trimFa: 'مدل‌های سقف شیشه‌ای پانوراما و معمولی', trimEn: 'Panorama & standard' },
      { brand: 'IKCO', modelFa: 'رانا و رانا پلاس دنده‌ای', modelEn: 'Runna & Runna Plus', years: '1391-1403', engine: '1.6L TU5 / TU5P', gearboxFa: '۵ سرعته و ۶ سرعته دستی', gearboxEn: '5-Speed & 6-Speed Manual', trimFa: 'موتورهای ۱۶ سوپاپ بنزینی', trimEn: 'LX & EL Grades' }
    ],
    crossReferences: [
      { brand: 'Dayco', code: '94921' },
      { brand: 'Gates', code: '5581XS' },
      { brand: 'PSA', code: '0816.F5' }
    ],
    suggestedParts: ['p3'],
    similarParts: ['p3'],
    galleryImages: [
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: 'بروزرسانی ۵ دقیقه پیش از انبار مرکزی سپیدار',
    reviews: [
      { id: 'rev-6', user: 'تکنیسین پژو غرب تهران', isVerified: true, stars: 5, date: '۱۴۰۵/۰۴/۱۱', content: 'من همیشه به مشتریانم می‌گویم روی تسمه تایم ریسک نکنند. اگر تسمه متفرقه پاره شود کل سوپاپ‌ها کج می‌شود و حداقل ۲۰ میلیون تومان خسارت می‌زند. این کنتیننتال با گارانتی بیمه کارآفرین معتبرترین جنس بازار است. واشر و غلتک‌ها را هم همزمان تعویض کنید.', pros: ['دارای هولوگرام و بیمه معتبر خسارت', 'بسیار نرم و بی صدا در موتور', 'عدم ترک خوردن در سرما و گرما'], cons: ['نمونه‌های فیک کارتنی فاقد برچسب بیمه در بازار زیاد شده است'], likes: 32 }
    ]
  },
  {
    id: 'p6',
    nameFa: 'کمک فنر جلو راست گازسوز کایابا ژاپن',
    nameEn: 'Front Right Gas Shock Absorber - KYB Japan',
    oemNumber: '54661-2W000',
    altOemNumbers: ['546612W000', '339401', '54661-2W050', '546612W100'],
    brandFa: 'کایابا (KYB)',
    brandEn: 'KYB Japan',
    categoryFa: 'جلوبندی و تعلیق',
    categoryEn: 'Suspension System',
    compatibleCarsFa: ['هیوندای سانتافه DM ۲۰۱۳-۲۰۱۸', 'کیا سورنتو ۲۰۱۴-۲۰۱۸'],
    compatibleCarsEn: ['Hyundai Santa Fe DM 2013-2018', 'Kia Sorento 2014-2018'],
    basePriceIrt: 5900000,
    stockLevel: 24,
    originFa: 'ژاپن',
    originEn: 'Japan',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=400',
    isGenuine: false,
    engine_codes: ['G4KE', 'D4HB'],
    synonyms_fa: ['کمک جلو سانتافه', 'کمک راست سانتافه', 'کمک سورنتو کایابا اصل', 'کمک فنر گازی سانتافه'],
    synonyms_en: ['shock absorber santa fe', 'kyb santa fe', 'gas-a-just kyb', 'santa fe 2016 shock'],
    keywords_year_model: ['santafe 2016', 'سانتافه ۲۰۱۷', 'سورنتو ۲۰۱۶'],
    explodedDiagram: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=600',
    diagramPosition: 'K-04',
    
    subCategoryFa: 'کمک فنر تلسکوپی جلو',
    subCategoryEn: 'Front Struts & Shock Absorbers',
    conditionFa: 'نو (تحت استانداردهای سختگیرانه کایابا ژاپن)',
    conditionEn: 'New Brand Premium (KYB Excel-G Japan)',
    deliveryTimeFa: '۱ الی ۲ روز کاری با باربری سنگین وزن به کل کشور',
    deliveryTimeEn: '1-2 Days nationwide via heavy transport services',
    shippingCarrierFa: 'کارتن دو جداره ضخیم، ارسال با اتوبوس تعاونی یا باربری پیشتاز',
    shippingCarrierEn: 'Double-walled carton, shipped via terminal heavy freight cargo',
    
    introductionFa: 'کمک فنر گازی جلو سمت راست سری معروف Excel-G ساخت کمپانی کایابا (KYB) ژاپن، باکیفیت‌ترین تعلیق جایگزین برای خودروهای شاسی بلند کره ای هیوندای سانتافه و کیا سورنتو است. سیستم سوپاپ دو مرحله‌ای با پر شدن گاز نیتروژن پرفشار، هرگونه کوبش در جاده را جذب نموده و پایداری شاسی را در پیچ‌های تند افزایش می‌دهد.',
    introductionEn: 'KYB Excel-G Shock Absorber 339401 restores your SUV handling and stability. Utilizes a patented check valve to minimize foaming and aeration, boosting control.',
    materialFa: 'فولاد آبکاری شده ضد زنگ و گاز نیتروژن پرفشار ضد کف‌کردگی روغن تعلیق',
    materialEn: 'Triple-chrome plated piston rod with high pressure nitrogen gas',
    dimensions: '580 x 180 x 180 mm',
    weight: '5.40 kg',
    packagingTypeFa: 'کارتن ضخیم قرمز رنگ کایابا دارای برچسب پارت نامبر و بارکد ردیابی کالا',
    packagingTypeEn: 'Red corporate KYB heavy duty cardboard box with tracking code',
    standardsFa: 'استاندارد فابریک صنایع خودرویی ژاپن JASO, استاندارد آلمانی TÜV',
    standardsEn: 'Japan Automotive Standards Org (JASO Approved), Germany TÜV',
    detailedSpecs: [
      { keyFa: 'سری ساخت فنر بندی کالا', valueFa: 'Excel-G گازی دو لوله‌ای پرفشار', keyEn: 'Series', valueEn: 'Excel-G Twin-Tube Gas Charged' },
      { keyFa: 'نوع روغن هیدرولیک داخلی', valueFa: 'روغن تمام‌سنتتیک چنددرجه‌ای ضد تغییر ویسکوزیته با دما', keyEn: 'Hydraulic Oil', valueEn: 'All-weather multi-grade synthetic fluid' }
    ],
    
    compatibilityMatrix: [
      { brand: 'Hyundai', modelFa: 'سانتافه DM ۲۴۰۰', modelEn: 'Santa Fe DM 2.4', years: '2013-2018', engine: '2.4L Theta II GDI / MPI', gearboxFa: '۶ سرعته اتوماتیک تیپ‌ترونیک', gearboxEn: '6-Speed Automatic', trimFa: 'مدل‌های ۵ نفره و ۷ نفره (گرند)', trimEn: '5-Seater & 7-Seater Grand' },
      { brand: 'Kia', modelFa: 'سورنتو XM و UM', modelEn: 'Sorento UM', years: '2015-2018', engine: '2.4L GDI Engine', gearboxFa: 'اتوماتیک شیفت‌راک', gearboxEn: 'Auto Transmission', trimFa: 'مدل‌های تک دیفرانسیل و دو دیفرانسیل', trimEn: 'FWD & AWD grades' }
    ],
    crossReferences: [
      { brand: 'Mando', code: 'EX546612W000' },
      { brand: 'Monroe', code: '72754' },
      { brand: 'HYUNDAI', code: '54661-2W050' }
    ],
    suggestedParts: ['p1'],
    similarParts: ['p1'],
    galleryImages: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=400'
    ],
    lastSyncTime: '۱ دقیقه پیش (همگام زنده با سپیدار کرج)',
    reviews: [
      { id: 'rev-7', user: 'رضا جلوبندی‌ساز میدان قزوین', isVerified: true, stars: 5, date: '۱۴۰۵/۰۴/۱۲', content: 'جایگزین فوق‌العاده برای کمک‌های فابریک سانتافه که بسیار خشک کار می‌کنند. نرمی کابین بعد از تعویض این کمک باورنکردنی است. حتماً پیشنهاد می‌کنم هر دو سمت چپ و راست را همزمان تعویض کنید.', pros: ['سواری بسیار نرم و بدون کوبش', 'جلوگیری از لرزش فرمان در سرعت بالا', 'کیفیت ساخت خارق‌العاده ژاپن'], cons: ['سمت چپ پارت نامبر متفاوتی دارد که باید مجزا خریده شود'], likes: 21 }
    ]
  }
];

// Mock VIN lookup database
export const MOCK_VINS: { [vin: string]: { modelFa: string; modelEn: string; year: string; engine: string } } = {
  'KMHSH81BDGU': { modelFa: 'هیوندای النترا ۲۰۱۶', modelEn: 'Hyundai Elantra 2016', year: '2016', engine: '1.8L MPI' },
  'KNADD412CD5': { modelFa: 'کیا سراتو سایپا ۱۳۹۷', modelEn: 'Kia Cerato Saipa 2018', year: '2018', engine: '2.0L DOHC' },
  'KMHSH81D7FU': { modelFa: 'هیوندای سانتافه ۲۰۱۵', modelEn: 'Hyundai Santa Fe 2015', year: '2015', engine: '2.4L GDI' },
  'A9C206T5X77': { modelFa: 'پژو ۲۰۶ تیپ ۵ ۱۳۹۹', modelEn: 'Peugeot 206 Type 5 2020', year: '2020', engine: '1.6L TU5' },
};

export function lookupVin(vinInput: string) {
  const cleanVin = vinInput.trim().toUpperCase().slice(0, 11);
  return MOCK_VINS[cleanVin] || MOCK_VINS[Object.keys(MOCK_VINS).find(k => cleanVin.startsWith(k)) || ''] || null;
}
