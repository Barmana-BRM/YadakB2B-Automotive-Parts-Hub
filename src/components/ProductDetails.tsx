/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Part, CustomerTier } from '../types';
import { translations } from '../data/translations';
import { 
  Box, 
  HelpCircle, 
  ShoppingCart, 
  Tag, 
  Globe, 
  CheckCircle, 
  ArrowRight, 
  Copy, 
  Info, 
  Truck, 
  MessageSquare, 
  Star, 
  ThumbsUp, 
  Search, 
  Image as ImageIcon,
  CheckCircle2, 
  User, 
  Plus, 
  Minus, 
  RefreshCw,
  Phone,
  Layers,
  AlertTriangle
} from 'lucide-react';

interface ProductDetailsProps {
  lang: 'fa' | 'en';
  part: Part;
  parts: Part[];
  tier: CustomerTier;
  onAddToCart: (part: Part, quantity: number) => void;
  onTriggerRfq: (partName: string, oem: string) => void;
  creditLimit: number;
  balance: number;
  onBack: () => void;
  onSelectPart: (part: Part) => void;
}

export default function ProductDetails({
  lang,
  part,
  parts,
  tier,
  onAddToCart,
  onTriggerRfq,
  creditLimit,
  balance,
  onBack,
  onSelectPart
}: ProductDetailsProps) {
  const t = translations[lang];

  // Qty State
  const [quantity, setQuantity] = useState<number>(1);
  
  // Gallery Image State
  const images = part.galleryImages && part.galleryImages.length > 0 
    ? part.galleryImages 
    : [part.image];
  const [activeImage, setActiveImage] = useState<string>(images[0]);
  const [zoom, setZoom] = useState<boolean>(false);

  // Active Tab State
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'COMPATIBILITY' | 'OEM_CODES' | 'DIAGRAM' | 'RELATED' | 'REVIEWS' | 'QA'>('GENERAL');

  // Copy code feedback state
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Vehicle compatibility search/filter state
  const [compatSearch, setCompatSearch] = useState<string>('');

  // QA search/filter state
  const [qaSearch, setQaSearch] = useState<string>('');

  // New review form states
  const [newReviewStars, setNewReviewStars] = useState<number>(5);
  const [newReviewContent, setNewReviewContent] = useState<string>('');
  const [newReviewPros, setNewReviewPros] = useState<string>('');
  const [newReviewCons, setNewReviewCons] = useState<string>('');
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState<string | null>(null);

  // New QA form state
  const [newQuestionText, setNewQuestionText] = useState<string>('');
  const [qaSuccessMsg, setQaSuccessMsg] = useState<string | null>(null);

  // Local copy of reviews & qas for interactive submission
  const [localReviews, setLocalReviews] = useState(part.reviews || []);
  const [localQas, setLocalQas] = useState(part.qas || []);

  // Update when part changes
  useEffect(() => {
    setActiveImage(part.galleryImages && part.galleryImages.length > 0 ? part.galleryImages[0] : part.image);
    setLocalReviews(part.reviews || []);
    setLocalQas(part.qas || []);
    setQuantity(1);
    setReviewSuccessMsg(null);
    setQaSuccessMsg(null);
    setNewReviewContent('');
    setNewReviewPros('');
    setNewReviewCons('');
    setNewQuestionText('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [part]);

  // Pricing calculations
  const getTierDiscount = (currentTier: CustomerTier): number => {
    switch (currentTier) {
      case CustomerTier.WHOLESALER: return 0.25;
      case CustomerTier.GARAGE: return 0.15;
      case CustomerTier.RETAILER: return 0.05;
      default: return 0;
    }
  };

  const discountPercent = Math.round(getTierDiscount(tier) * 100);
  const colleaguePrice = Math.round(part.basePriceIrt * (1 - getTierDiscount(tier)));
  const discountAmount = part.basePriceIrt - colleaguePrice;
  const estimatedProfitPercent = Math.round((discountPercent * 1.25)); // dynamic reseller profit margin

  // Credit Buy Permissions
  const availableCredit = creditLimit - balance;
  const isCreditAllowed = availableCredit >= colleaguePrice * quantity && colleaguePrice > 0;

  // Copy code helper
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Submit Review (Only for verified)
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewContent.trim()) return;

    const newRev = {
      id: 'rev-' + Date.now(),
      user: lang === 'fa' ? 'شما (همکار تایید شده)' : 'You (Verified Partner)',
      isVerified: true,
      stars: newReviewStars,
      date: lang === 'fa' ? '۱۴۰۵/۰۴/۱۸' : '2026/07/08',
      content: newReviewContent,
      pros: newReviewPros.split('،').map(p => p.trim()).filter(Boolean),
      cons: newReviewCons.split('،').map(c => c.trim()).filter(Boolean),
      likes: 0
    };

    setLocalReviews([newRev, ...localReviews]);
    setReviewSuccessMsg(lang === 'fa' ? 'دیدگاه شما با موفقیت ثبت شد و به دلیل تایید هویت بلافاصله منتشر گردید.' : 'Your review was published instantly as a verified partner.');
    setNewReviewContent('');
    setNewReviewPros('');
    setNewReviewCons('');
  };

  // Submit Question
  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newQa = {
      id: 'qa-' + Date.now(),
      question: newQuestionText,
      asker: lang === 'fa' ? 'شما (فروشگاه همکار)' : 'You (Partner Shop)',
      date: lang === 'fa' ? '۱۴۰۵/۰۴/۱۸' : '2026/07/08',
      answers: []
    };

    setLocalQas([newQa, ...localQas]);
    setQaSuccessMsg(lang === 'fa' ? 'پرسش شما ثبت شد. کارشناسان فنی به زودی پاسخ خواهند داد.' : 'Your question is posted. Technical engineers will respond shortly.');
    setNewQuestionText('');
  };

  // Like review helper
  const handleLikeReview = (id: string) => {
    setLocalReviews(prev => 
      prev.map(rev => rev.id === id ? { ...rev, likes: rev.likes + 1 } : rev)
    );
  };

  // Formatting helpers
  const formatPrice = (price: number) => {
    if (price === 0) return lang === 'fa' ? 'استعلام تلفنی' : 'Inquire Price';
    return lang === 'fa' 
      ? (price / 10).toLocaleString('fa-IR') + ' تومان'
      : price.toLocaleString('en-US') + ' IRT';
  };

  // Filter compatibility matrix
  const filteredCompatibility = part.compatibilityMatrix?.filter(item => {
    const searchStr = `${item.brand} ${item.modelFa} ${item.modelEn} ${item.years} ${item.engine}`.toLowerCase();
    return searchStr.includes(compatSearch.toLowerCase());
  }) || [];

  // Filter QAs
  const filteredQas = localQas.filter(qa => {
    return qa.question.toLowerCase().includes(qaSearch.toLowerCase()) || 
      qa.answers.some(a => a.content.toLowerCase().includes(qaSearch.toLowerCase()));
  });

  // Derived car-family, brand-family, and engine-family parts (bottom sections)
  const similarPartsList = parts.filter(p => p.id !== part.id && p.categoryFa === part.categoryFa).slice(0, 4);
  const suggestedPartsList = parts.filter(p => p.id !== part.id && p.isGenuine === true).slice(0, 4);
  const brandPartsList = parts.filter(p => p.id !== part.id && p.brandEn.toLowerCase().includes(part.brandEn.split(' ')[0].toLowerCase())).slice(0, 4);
  const enginePartsList = parts.filter(p => p.id !== part.id && p.engine_codes?.some(code => part.engine_codes?.includes(code))).slice(0, 4);

  // Recently viewed emulation (stores the last viewed part in a temporary state/localStorage)
  const [recentlyViewed, setRecentlyViewed] = useState<Part[]>([]);
  useEffect(() => {
    const stored = localStorage.getItem('recently_viewed_parts');
    let list: string[] = stored ? JSON.parse(stored) : [];
    
    // filter unique and insert current
    list = list.filter(id => id !== part.id);
    list.unshift(part.id);
    list = list.slice(0, 5); // store last 5
    localStorage.setItem('recently_viewed_parts', JSON.stringify(list));

    const matchedParts = list
      .map(id => parts.find(p => p.id === id))
      .filter((p): p is Part => !!p && p.id !== part.id);
    setRecentlyViewed(matchedParts);
  }, [part, parts]);

  return (
    <div className="space-y-8 animate-fade-in text-right" dir={lang === 'fa' ? 'rtl' : 'ltr'} id="single-product-page">
      
      {/* Back to Catalog Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-xs" id="product-breadcrumb">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-500 dark:text-slate-400">
          <span className="hover:text-orange-600 cursor-pointer" onClick={onBack}>{lang === 'fa' ? 'کاتالوگ همکاران KTH' : 'KTH Parts Catalog'}</span>
          <span>•</span>
          <span className="text-slate-400">{lang === 'fa' ? part.categoryFa : part.categoryEn}</span>
          <span>•</span>
          <span className="text-orange-600 dark:text-orange-500 truncate max-w-[200px] sm:max-w-[300px]">
            {lang === 'fa' ? part.nameFa : part.nameEn}
          </span>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-black px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer"
          id="btn-back-to-catalog"
        >
          <ArrowRight size={16} className={lang === 'fa' ? '' : 'rotate-180'} />
          <span>{lang === 'fa' ? 'بازگشت به کاتالوگ' : 'Back to Catalog'}</span>
        </button>
      </div>

      {/* Main Single Product Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="product-main-view">
        
        {/* Left 8 Columns: Dynamic Gallery, Pricing and Detailed Tabs */}
        <div className="lg:col-span-8 space-y-6" id="product-details-left-side">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6" id="product-core-panel">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="product-gallery-details-grid">
              
              {/* Product Gallery (Left side of core panel) - 5 Cols */}
              <div className="md:col-span-5 space-y-3" id="gallery-container">
                <div 
                  className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950 p-2 relative group cursor-zoom-in"
                  onClick={() => setZoom(!zoom)}
                  id="main-image-viewport"
                >
                  <img
                    src={activeImage}
                    alt={part.nameFa}
                    className={`w-full h-60 sm:h-72 object-contain transition-transform duration-300 ${zoom ? 'scale-150' : 'hover:scale-105'}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'></path><polyline points='3.27 6.96 12 12.01 20.73 6.96'></polyline><line x1='12' y1='22.08' x2='12' y2='12'></line></svg>";
                    }}
                  />
                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-[10px] font-black text-white px-2 py-1 rounded-lg">
                    {lang === 'fa' ? (part.isGenuine ? 'جنیون اصلی' : 'افترمارکت باکیفیت') : (part.isGenuine ? 'Genuine' : 'Aftermarket')}
                  </div>
                  {zoom && (
                    <div className="absolute inset-0 bg-slate-950/20 pointer-events-none flex items-center justify-center text-xs font-bold text-white bg-black/40">
                      {lang === 'fa' ? 'کلیک کنید تا کوچک شود' : 'Click to zoom out'}
                    </div>
                  )}
                </div>

                {/* Thumbnails Carousel */}
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1" id="gallery-thumbnails">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveImage(img);
                          setZoom(false);
                        }}
                        className={`w-14 h-14 rounded-xl border overflow-hidden p-1 bg-white dark:bg-slate-950 transition-all shrink-0 cursor-pointer ${
                          activeImage === img 
                            ? 'border-orange-500 ring-2 ring-orange-500/15' 
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt="" 
                          className="w-full h-full object-contain" 
                          referrerPolicy="no-referrer" 
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'></path><polyline points='3.27 6.96 12 12.01 20.73 6.96'></polyline><line x1='12' y1='22.08' x2='12' y2='12'></line></svg>";
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}
                
                {/* Visual reference note */}
                <p className="text-[10px] text-slate-400 text-center leading-normal italic select-none">
                  {lang === 'fa' 
                    ? 'تصاویر کاتالوگی منطبق با نسخه فیزیکی بسته‌بندی موجود در انبار مرکزی تهران KTH هستند.'
                    : 'Interactive stock images representing physical parts in Tehran warehouse.'}
                </p>
              </div>

              {/* Product Specifications & Pricing Actions - 7 Cols */}
              <div className="md:col-span-7 flex flex-col justify-between space-y-4" id="product-specs-pane">
                
                <div className="space-y-3">
                  {/* Category labels */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 text-[10px] font-extrabold px-2.5 py-1 rounded-lg">
                      {lang === 'fa' ? part.categoryFa : part.categoryEn}
                    </span>
                    {part.subCategoryFa && (
                      <span className="bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                        {lang === 'fa' ? part.subCategoryFa : part.subCategoryEn}
                      </span>
                    )}
                  </div>

                  {/* Product Titles */}
                  <div className="space-y-1">
                    <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                      {lang === 'fa' ? part.nameFa : part.nameEn}
                    </h1>
                    <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono">
                      {lang === 'fa' ? part.nameEn : part.nameFa}
                    </h2>
                  </div>

                  {/* Micro Metadata Table */}
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850 font-semibold text-slate-600 dark:text-slate-400">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">{lang === 'fa' ? 'شماره فنی (SKU)' : 'Part SKU / OEM'}</span>
                      <span className="font-mono text-slate-900 dark:text-slate-200 text-xs flex items-center gap-1 select-all">
                        {part.oemNumber}
                        <button onClick={() => handleCopyCode(part.oemNumber)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                          <Copy size={11} />
                        </button>
                      </span>
                      {copiedCode === part.oemNumber && (
                        <span className="text-[9px] text-emerald-500 font-bold block mt-0.5">کپی شد!</span>
                      )}
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">{lang === 'fa' ? 'برند قطعه' : 'Manufacturer Brand'}</span>
                      <span className="text-slate-900 dark:text-slate-200 text-xs">
                        {lang === 'fa' ? part.brandFa : part.brandEn}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">{lang === 'fa' ? 'کشور سازنده' : 'Origin Country'}</span>
                      <span className="text-slate-900 dark:text-slate-200 text-xs">
                        {lang === 'fa' ? part.originFa : part.originEn}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">{lang === 'fa' ? 'شناسه داخلی محصول' : 'Internal Product ID'}</span>
                      <span className="font-mono text-slate-900 dark:text-slate-200 text-xs block truncate">
                        {part.id}
                      </span>
                    </div>
                  </div>
                </div>

                {/* B2B Dynamic Pricing Engine */}
                <div className="bg-orange-50/40 dark:bg-orange-950/10 border border-orange-100 dark:border-orange-900/30 rounded-2xl p-4 space-y-3" id="pricing-matrix-pane">
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-orange-100/40 dark:border-orange-900/20 font-semibold">
                    <span className="text-slate-500">{lang === 'fa' ? 'قیمت پایه مصرف‌کننده (ووکامرس):' : 'Suggested Retail Price:'}</span>
                    <span className="font-mono text-slate-500 line-through text-xs">{formatPrice(part.basePriceIrt)}</span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="bg-orange-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-md animate-pulse">
                          {discountPercent}% {lang === 'fa' ? 'تخفیف همکاری شما' : 'Your B2B Discount'}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">
                          {lang === 'fa' ? `(گروه: ${tier})` : `Tier: ${tier}`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-bold">{lang === 'fa' ? 'قیمت نهایی همکار:' : 'B2B Wholesale Price:'}</p>
                    </div>
                    
                    <div className="text-left font-mono">
                      <p className="text-base sm:text-lg font-black text-orange-600 dark:text-orange-500 leading-none">
                        {formatPrice(colleaguePrice)}
                      </p>
                      {part.basePriceIrt > 0 && (
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                          {lang === 'fa' ? `سود خرید شما: ${formatPrice(discountAmount)} (${estimatedProfitPercent}٪)` : `Reseller Margin: ${formatPrice(discountAmount)} (${estimatedProfitPercent}%)`}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Customer credit balance integration */}
                  <div className="bg-white/80 dark:bg-slate-900/60 rounded-xl p-2.5 border border-slate-100 dark:border-slate-850 flex justify-between items-center text-[10px] sm:text-xs">
                    <div className="font-bold text-slate-500">
                      <span>{lang === 'fa' ? 'وضعیت حد اعتبار خرید شما:' : 'Your purchase credit available:'}</span>
                      <strong className="text-slate-800 dark:text-slate-200 mx-1 block sm:inline">{formatPrice(availableCredit)}</strong>
                    </div>
                    {isCreditAllowed ? (
                      <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40 text-[9px] font-black px-2 py-0.5 rounded-lg">
                        {lang === 'fa' ? '✓ مجاز به خرید اعتباری' : '✓ Credit purchase approved'}
                      </span>
                    ) : (
                      <span className="bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/40 text-[9px] font-black px-2 py-0.5 rounded-lg">
                        {lang === 'fa' ? '⚠ کسری حد اعتبار' : '⚠ Insufficient credit'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Add to Cart Actions */}
                <div className="flex gap-2 flex-wrap items-center" id="cart-actions-pane">
                  {part.stockLevel > 0 ? (
                    <>
                      {/* Qty controller */}
                      <div className="flex items-center bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden h-10 shrink-0">
                        <button
                          onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                          className="px-3 hover:bg-slate-200 dark:hover:bg-slate-900 text-slate-500 font-black h-full"
                          id="btn-qty-minus"
                        >
                          <Minus size={13} />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max={part.stockLevel}
                          value={quantity}
                          onChange={(e) => setQuantity(Math.min(part.stockLevel, parseInt(e.target.value) || 1))}
                          className="w-12 text-center font-black bg-transparent text-xs text-slate-850 dark:text-slate-200 focus:outline-none"
                          id="input-qty-selector"
                        />
                        <button
                          onClick={() => setQuantity(prev => Math.min(part.stockLevel, prev + 1))}
                          className="px-3 hover:bg-slate-200 dark:hover:bg-slate-900 text-slate-500 font-black h-full"
                          id="btn-qty-plus"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      {part.basePriceIrt === 0 ? (
                        <a
                          href={`https://wa.me/989120000000?text=${encodeURIComponent(lang === 'fa' ? `استعلام قیمت همکار برای قطعه ${part.nameFa} با پارت نامبر ${part.oemNumber}` : `B2B Price Inquiry for ${part.nameEn} SKU ${part.oemNumber}`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-black rounded-xl h-10 px-4 text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Phone size={15} />
                          <span>{lang === 'fa' ? 'استعلام قیمت سریع (واتس‌اپ)' : 'Direct WhatsApp Quote'}</span>
                        </a>
                      ) : (
                        <button
                          onClick={() => onAddToCart(part, quantity)}
                          className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-xl h-10 px-4 text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-orange-500/10 hover:shadow-orange-500/20"
                          id="btn-add-to-cart-details"
                        >
                          <ShoppingCart size={16} />
                          <span>{lang === 'fa' ? 'افزودن به سبد خرید همکار' : 'Add to wholesale Cart'}</span>
                        </button>
                      )}

                      {/* Fast order option */}
                      <button
                        onClick={() => {
                          onAddToCart(part, quantity);
                          onBack(); // Simulate fast checkout by redirecting
                        }}
                        className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-750 text-white font-bold rounded-xl h-10 px-4 text-xs transition-colors cursor-pointer"
                        id="btn-quick-buy"
                      >
                        {lang === 'fa' ? 'ثبت سفارش سریع' : 'Quick Checkout'}
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => onTriggerRfq(lang === 'fa' ? part.nameFa : part.nameEn, part.oemNumber)}
                      className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-extrabold rounded-xl py-2.5 text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <HelpCircle size={15} className="text-slate-500" />
                      <span>{lang === 'fa' ? 'ثبت استعلام فنی کاتالوگ (RFQ)' : 'Request Technical RFQ'}</span>
                    </button>
                  )}
                </div>

                {/* Logistics details */}
                <div className="flex gap-4 items-center text-[11px] font-bold text-slate-400 dark:text-slate-500" id="logistic-badges">
                  <div className="flex items-center gap-1">
                    <Truck size={14} className="text-orange-500" />
                    <span>{lang === 'fa' ? part.deliveryTimeFa : part.deliveryTimeEn}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Box size={14} className="text-orange-500" />
                    <span className="truncate max-w-[200px]" title={lang === 'fa' ? part.shippingCarrierFa : part.shippingCarrierEn}>
                      {lang === 'fa' ? part.shippingCarrierFa : part.shippingCarrierEn}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* WordPress Tabbed Information Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs" id="product-tabs-wrapper">
            
            {/* Tab buttons */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto bg-slate-50 dark:bg-slate-950/60" id="tabs-header-scroller">
              {[
                { id: 'GENERAL', label: lang === 'fa' ? 'اطلاعات کلی' : 'General Info' },
                { id: 'COMPATIBILITY', label: lang === 'fa' ? 'سازگاری خودروها' : 'Fitment Matrix' },
                { id: 'OEM_CODES', label: lang === 'fa' ? 'OEM و شماره‌های فنی' : 'OEM References' },
                { id: 'DIAGRAM', label: lang === 'fa' ? 'دیاگرام فنی' : 'EPC Diagram' },
                { id: 'RELATED', label: lang === 'fa' ? 'قطعات مرتبط' : 'Related Parts' },
                { id: 'REVIEWS', label: lang === 'fa' ? `نظرات همکاران (${localReviews.length})` : `Reviews (${localReviews.length})` },
                { id: 'QA', label: lang === 'fa' ? `پرسش و پاسخ (${localQas.length})` : `Q&A (${localQas.length})` },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-3.5 px-4 text-xs font-black border-b-2 transition-all cursor-pointer shrink-0 ${
                    activeTab === tab.id 
                      ? 'border-orange-600 text-orange-600 dark:text-orange-400 bg-white dark:bg-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content bodies */}
            <div className="p-5 sm:p-6 text-xs text-slate-700 dark:text-slate-300 space-y-6" id="tab-content-panel">
              
              {/* TAB 1: GENERAL INFO */}
              {activeTab === 'GENERAL' && (
                <div className="space-y-5 animate-fade-in" id="tab-general-content">
                  <div className="space-y-2">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'معرفی تخصصی قطعه' : 'Professional Description'}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                      {lang === 'fa' ? part.introductionFa : part.introductionEn}
                    </p>
                  </div>

                  <hr className="border-slate-100 dark:border-slate-800" />

                  <div className="space-y-3">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'مشخصات فنی و ابعاد استاندارد' : 'Technical Dimensions & Standards'}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2.5">
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'جنس و آلیاژ قطعه' : 'Material Formula'}</span>
                          <span className="text-slate-850 dark:text-slate-250">{lang === 'fa' ? part.materialFa : part.materialEn}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'ابعاد فیزیکی دقیق' : 'Dimensions'}</span>
                          <span className="font-mono text-slate-850 dark:text-slate-250">{part.dimensions || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'وزن خالص قطعه' : 'Net Weight'}</span>
                          <span className="font-mono text-slate-850 dark:text-slate-250">{part.weight || 'N/A'}</span>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'نوع بسته‌بندی توزیع' : 'Packaging Standard'}</span>
                          <span className="text-slate-850 dark:text-slate-250">{lang === 'fa' ? part.packagingTypeFa : part.packagingTypeEn}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'استانداردها و تاییدیه' : 'Quality Certificates'}</span>
                          <span className="text-slate-850 dark:text-slate-250 text-left">{lang === 'fa' ? part.standardsFa : part.standardsEn}</span>
                        </div>
                        <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-850 font-bold">
                          <span className="text-slate-400">{lang === 'fa' ? 'محل قرارگیری نقشه' : 'EPC Schematic Loc'}</span>
                          <span className="font-mono text-slate-850 dark:text-slate-250">{part.diagramPosition || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {part.detailedSpecs && part.detailedSpecs.length > 0 && (
                    <>
                      <hr className="border-slate-100 dark:border-slate-800" />
                      <div className="space-y-2.5">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'مشخصات پیشرفته سپیدار' : 'Advanced ERP Properties'}</h3>
                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-150/50 dark:border-slate-850 space-y-2 font-bold">
                          {part.detailedSpecs.map((spec, i) => (
                            <div key={i} className="flex justify-between items-center py-1 border-b border-slate-200/50 dark:border-slate-850 last:border-none">
                              <span className="text-slate-400">{lang === 'fa' ? spec.keyFa : spec.keyEn}</span>
                              <span className="text-slate-800 dark:text-slate-200">{lang === 'fa' ? spec.valueFa : spec.valueEn}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* TAB 2: VEHICLE FITMENT MATRIX */}
              {activeTab === 'COMPATIBILITY' && (
                <div className="space-y-4 animate-fade-in" id="tab-compatibility-content">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <div className="space-y-1">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'جستجوی مدل خودروی سازگار' : 'Interactive Fitment Checker'}</h3>
                      <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? 'سیستم به صورت زنده خودروی انتخابی شما را تطبیق می‌دهد' : 'Confirm match with specific sub-models'}</p>
                    </div>
                    
                    {/* Compact Filter Box */}
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute right-3 top-2.5 text-slate-400" size={14} />
                      <input
                        type="text"
                        placeholder={lang === 'fa' ? 'جستجوی مدل خودرو (مثال: توسان)' : 'Filter by model...'}
                        value={compatSearch}
                        onChange={(e) => setCompatSearch(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pr-9 pl-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  {filteredCompatibility.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-950 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
                      {lang === 'fa' ? 'هیچ خودروی سازگاری با این عبارت یافت نشد.' : 'No matching vehicle models found.'}
                    </div>
                  ) : (
                    <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs" id="fitment-table-container">
                      <table className="w-full text-right text-xs" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
                        <thead>
                          <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-extrabold border-b border-slate-200 dark:border-slate-800">
                            <th className="p-3">{lang === 'fa' ? 'برند خودرو' : 'Vehicle Brand'}</th>
                            <th className="p-3">{lang === 'fa' ? 'مدل و سال‌های عرضه' : 'Model & Years'}</th>
                            <th className="p-3">{lang === 'fa' ? 'کد موتور / سیلندر' : 'Engine Code'}</th>
                            <th className="p-3">{lang === 'fa' ? 'گیربکس' : 'Transmission'}</th>
                            <th className="p-3 hidden sm:table-cell">{lang === 'fa' ? 'تیپ و تریم' : 'Trim level'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-850 font-semibold text-slate-700 dark:text-slate-300">
                          {filteredCompatibility.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20">
                              <td className="p-3 font-bold text-slate-900 dark:text-white">{item.brand}</td>
                              <td className="p-3">
                                <span className="block font-bold">{lang === 'fa' ? item.modelFa : item.modelEn}</span>
                                <span className="text-[10px] text-slate-400 font-mono">{item.years}</span>
                              </td>
                              <td className="p-3 font-mono">{item.engine}</td>
                              <td className="p-3">{lang === 'fa' ? item.gearboxFa : item.gearboxEn}</td>
                              <td className="p-3 hidden sm:table-cell text-slate-400">{lang === 'fa' ? item.trimFa : item.trimEn}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: OEM AND REPLACEMENT CODES */}
              {activeTab === 'OEM_CODES' && (
                <div className="space-y-4 animate-fade-in" id="tab-oem-content">
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'شماره‌های فنی معادل و متقاطع (Cross References)' : 'Cross References & OEM Numbers'}</h3>
                    <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? 'تمامی شماره‌های فنی قدیمی، کدهای معادل اصلی شرکتی و افترمارکتی برندهای معتبر جهانی را می‌توانید در جدول زیر پیدا کنید:' : 'Standard parts matching table:'}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3 font-semibold">
                      <h4 className="font-extrabold text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-1.5">{lang === 'fa' ? 'کدهای ثبت شده در کاتالوگ' : 'Cataloged SKU Identifiers'}</h4>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">{lang === 'fa' ? 'OEM اصلی دیتابیس:' : 'Primary OEM SKU:'}</span>
                        <span className="font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                          {part.oemNumber}
                          <button onClick={() => handleCopyCode(part.oemNumber)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                            <Copy size={12} />
                          </button>
                        </span>
                      </div>

                      {part.supersession && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">{lang === 'fa' ? 'شماره جایگزین (Supersession):' : 'Superseded By:'}</span>
                          <span className="font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                            {part.supersession}
                            <button onClick={() => handleCopyCode(part.supersession!)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                              <Copy size={12} />
                            </button>
                          </span>
                        </div>
                      )}

                      {part.reference_oem && (
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400">{lang === 'fa' ? 'کد مرجع معادل (OEM Ref):' : 'Original Reference:'}</span>
                          <span className="font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                            {part.reference_oem}
                            <button onClick={() => handleCopyCode(part.reference_oem!)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                              <Copy size={12} />
                            </button>
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3 font-semibold">
                      <h4 className="font-extrabold text-slate-900 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-1.5">{lang === 'fa' ? 'آلترناتیوهای افترمارکت (Cross Reference)' : 'Aftermarket Cross Brands'}</h4>
                      {part.crossReferences && part.crossReferences.length > 0 ? (
                        <div className="space-y-2">
                          {part.crossReferences.map((ref, i) => (
                            <div key={i} className="flex justify-between items-center">
                              <span className="text-slate-500 font-extrabold">{ref.brand}</span>
                              <span className="font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1">
                                {ref.code}
                                <button onClick={() => handleCopyCode(ref.code)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                                  <Copy size={12} />
                                </button>
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-400 italic text-center py-4">{lang === 'fa' ? 'هیچ کد آلترناتیوی یافت نشد.' : 'No cross aftermarket brand codes cataloged.'}</p>
                      )}
                    </div>
                  </div>

                  {part.altOemNumbers && part.altOemNumbers.length > 0 && (
                    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2">
                      <h4 className="font-extrabold text-slate-900 dark:text-white text-xs">{lang === 'fa' ? 'سایر کدهای فنی جایگزین شده در کارخانه:' : 'Alternate Factory Interchanges:'}</h4>
                      <div className="flex flex-wrap gap-2">
                        {part.altOemNumbers.map((num, i) => (
                          <span key={i} className="bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-mono px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 font-bold">
                            {num}
                            <button onClick={() => handleCopyCode(num)} className="text-slate-400 hover:text-orange-500 cursor-pointer" title="Copy">
                              <Copy size={11} />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: EPC DIAGRAM VIEW */}
              {activeTab === 'DIAGRAM' && (
                <div className="space-y-4 animate-fade-in" id="tab-diagram-content">
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'نقشه انفجاری کارخانه‌ای (Exploded View)' : 'EPC Manufacturer Exploded Schematic'}</h3>
                    <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? `موقعیت نصب قطعه روی دیاگرام: ${part.diagramPosition || 'N/A'}` : `Diagram position: ${part.diagramPosition || 'N/A'}`}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5" id="diagram-tab-grid">
                    <div className="md:col-span-7 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-950 p-1 relative" id="epc-diagram-viewport">
                      {part.explodedDiagram ? (
                        <img src={part.explodedDiagram} alt="EPC Schematic" className="w-full h-56 sm:h-64 object-contain opacity-90 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-full h-56 bg-slate-900 flex flex-col items-center justify-center text-slate-500">
                          <ImageIcon size={48} className="text-slate-700" />
                          <span className="mt-2 font-mono">{lang === 'fa' ? 'نقشه انفجاری بارگذاری نشده است.' : 'No Schematic Available'}</span>
                        </div>
                      )}
                      <span className="absolute bottom-3 left-3 bg-orange-600/90 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-lg border border-slate-800">
                        {lang === 'fa' ? `کد نقشه: ${part.diagramPosition || 'N/A'}` : `Node: ${part.diagramPosition || 'N/A'}`}
                      </span>
                    </div>

                    <div className="md:col-span-5 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col justify-between font-semibold" id="diagram-adjacent-parts">
                      <div className="space-y-2">
                        <h4 className="font-extrabold text-slate-950 dark:text-white text-xs border-b border-slate-200/50 dark:border-slate-800 pb-1.5">{lang === 'fa' ? 'قطعات مجاور روی دیاگرام' : 'Adjacent Schematic Parts'}</h4>
                        <p className="text-[10px] text-slate-400 leading-relaxed leading-normal mb-2">
                          {lang === 'fa' ? 'قطعات زیر به صورت مستقیم در کنار قطعه فوق روی شاسی قرار گرفته‌اند و معمولاً تعویض همزمان آنها برای کارکرد صحیح تعلیق پیشنهاد می‌شود:' : 'These items surround this piece on the vehicle chassis:'}
                        </p>
                        
                        <div className="space-y-2">
                          {part.complementaryParts && part.complementaryParts.length > 0 ? (
                            part.complementaryParts.map(compId => {
                              const compPart = parts.find(p => p.id === compId);
                              if (!compPart) return null;
                              return (
                                <div key={compId} className="flex items-center justify-between p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-150/60 dark:border-slate-850">
                                  <div className="flex flex-col">
                                    <span className="font-bold text-slate-800 dark:text-slate-200 block truncate max-w-[120px] sm:max-w-[180px]">{lang === 'fa' ? compPart.nameFa : compPart.nameEn}</span>
                                    <span className="text-[9px] text-slate-400 font-mono">OEM: {compPart.oemNumber}</span>
                                  </div>
                                  <button
                                    onClick={() => onAddToCart(compPart, 1)}
                                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold p-1 px-2 rounded-lg text-[10px] cursor-pointer"
                                  >
                                    + {lang === 'fa' ? 'افزودن' : 'Add'}
                                  </button>
                                </div>
                              );
                            })
                          ) : (
                            <p className="text-slate-400 italic text-center py-2 text-[10px]">{lang === 'fa' ? 'قطعه مجاور دیگری یافت نشد.' : 'No adjacent parts matched.'}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: RELATED PARTS & UP-SELLS */}
              {activeTab === 'RELATED' && (
                <div className="space-y-4 animate-fade-in" id="tab-related-content">
                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'پیشنهادات خرید مکمل و زنجیره ارزش' : 'Value-added & Related Recommendations'}</h3>
                    <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? 'قطعاتی که با معیارهای کارخانه سازنده معمولاً با هم تعویض می‌شوند:' : 'Cross-sell options suggested by manufacture guidelines:'}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Complementary & Frequently Bought together */}
                    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3 font-semibold">
                      <h4 className="font-extrabold text-slate-950 dark:text-white text-xs border-b border-slate-200/50 dark:border-slate-800 pb-1.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                        {lang === 'fa' ? 'خرید مکرر به همراه این قطعه' : 'Frequently Bought Together'}
                      </h4>
                      <div className="space-y-2">
                        {part.complementaryParts?.map(cid => {
                          const item = parts.find(p => p.id === cid);
                          if (!item) return null;
                          return (
                            <div key={cid} className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-150/50 dark:border-slate-850">
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs block truncate max-w-[150px]">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                                <span className="text-[9px] text-slate-400 font-mono">OEM: {item.oemNumber}</span>
                              </div>
                              <button onClick={() => onAddToCart(item, 1)} className="bg-orange-600 hover:bg-orange-700 text-white font-bold p-1 px-2.5 rounded-lg text-[10px] cursor-pointer">
                                {lang === 'fa' ? 'افزودن سریع' : 'Add Quick'}
                              </button>
                            </div>
                          );
                        }) || <p className="text-slate-400 italic text-[10px] text-center py-2">{lang === 'fa' ? 'قطعه‌ای یافت نشد.' : 'None cataloged.'}</p>}
                      </div>
                    </div>

                    {/* Up-Sell and Premium recommendations */}
                    <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3 font-semibold">
                      <h4 className="font-extrabold text-slate-950 dark:text-white text-xs border-b border-slate-200/50 dark:border-slate-800 pb-1.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
                        {lang === 'fa' ? 'پیشنهادات پریمیوم هم‌گروه (Up-Sells)' : 'Premium Recommendations (Up-Sells)'}
                      </h4>
                      <div className="space-y-2">
                        {parts.filter(p => p.id !== part.id && p.categoryFa === part.categoryFa && p.isGenuine === true).slice(0, 2).map(item => (
                          <div key={item.id} className="flex items-center justify-between p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-150/50 dark:border-slate-850">
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-800 dark:text-slate-200 text-xs block truncate max-w-[150px]">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                              <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono">100% Genuine Partner SKU</span>
                            </div>
                            <button onClick={() => onSelectPart(item)} className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-750 text-white font-bold p-1 px-2.5 rounded-lg text-[10px] cursor-pointer">
                              {lang === 'fa' ? 'مشاهده کالا' : 'View Item'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: CUSTOMER REVIEWS */}
              {activeTab === 'REVIEWS' && (
                <div className="space-y-6 animate-fade-in" id="tab-reviews-content">
                  
                  {/* Reviews Summary Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-850" id="reviews-dashboard">
                    <div className="sm:col-span-4 text-center space-y-1">
                      <h4 className="text-xs uppercase text-slate-400 font-extrabold">{lang === 'fa' ? 'میانگین امتیاز همکاران' : 'Colleague Rating Score'}</h4>
                      <p className="text-3xl font-black text-orange-500 font-mono">۴.۸ <span className="text-xs text-slate-400">/ ۵</span></p>
                      <div className="flex justify-center gap-1 text-orange-500">
                        {[1, 2, 3, 4, 5].map(st => <Star key={st} size={13} fill="currentColor" />)}
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? `مجموعاً ${localReviews.length} نظر ثبت شده` : `${localReviews.length} verified ratings`}</p>
                    </div>

                    <div className="sm:col-span-8 space-y-1.5 font-semibold text-[10px] sm:text-xs">
                      {[
                        { rate: 5, percent: '۹۰٪', count: '۹ نظر' },
                        { rate: 4, percent: '۱۰٪', count: '۱ نظر' },
                        { rate: 3, percent: '۰٪', count: '۰ نظر' },
                        { rate: 2, percent: '۰٪', count: '۰ نظر' },
                        { rate: 1, percent: '۰٪', count: '۰ نظر' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="w-12 text-slate-400 font-mono text-right">{item.rate} {lang === 'fa' ? 'ستاره' : 'Star'}</span>
                          <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-orange-500" style={{ width: item.percent }}></div>
                          </div>
                          <span className="w-10 text-slate-400 text-left font-mono">{item.percent}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reviews List */}
                  <div className="space-y-4" id="reviews-list">
                    {localReviews.map((rev) => (
                      <div key={rev.id} className="bg-white dark:bg-slate-900 border border-slate-150/60 dark:border-slate-850 p-4 rounded-2xl shadow-xs space-y-3 font-semibold">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center font-bold">
                              <User size={15} />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-extrabold text-slate-900 dark:text-white text-xs">{rev.user}</span>
                                {rev.isVerified && (
                                  <span className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40 text-[8px] px-1 py-0.5 rounded">
                                    {lang === 'fa' ? 'خریدار تایید شده' : 'Verified Buyer'}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{rev.date}</span>
                            </div>
                          </div>

                          <div className="flex gap-0.5 text-orange-500">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} size={11} fill={i < rev.stars ? 'currentColor' : 'none'} className={i < rev.stars ? 'text-orange-500' : 'text-slate-200 dark:text-slate-800'} />
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          {rev.content}
                        </p>

                        {(rev.pros.length > 0 || rev.cons.length > 0) && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] sm:text-xs pt-1.5 border-t border-slate-100 dark:border-slate-850/60">
                            {rev.pros.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold block">✓ {lang === 'fa' ? 'نقاط قوت:' : 'Pros:'}</span>
                                <ul className="list-disc list-inside text-slate-500 space-y-0.5">
                                  {rev.pros.map((p, i) => <li key={i}>{p}</li>)}
                                </ul>
                              </div>
                            )}
                            {rev.cons.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-red-500 block font-extrabold">✗ {lang === 'fa' ? 'نقاط ضعف:' : 'Cons:'}</span>
                                <ul className="list-disc list-inside text-slate-500 space-y-0.5">
                                  {rev.cons.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {rev.adminReply && (
                          <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-850/60 text-[11px] leading-relaxed">
                            <span className="font-extrabold text-orange-600 block mb-0.5">💬 {lang === 'fa' ? 'پاسخ تیم پشتیبانی YadakB2B:' : 'YadakB2B Admin Reply:'}</span>
                            <p className="text-slate-500">{rev.adminReply}</p>
                          </div>
                        )}

                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => handleLikeReview(rev.id)}
                            className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-orange-500 cursor-pointer font-bold"
                          >
                            <ThumbsUp size={11} />
                            <span>{lang === 'fa' ? `مفید بود (${rev.likes})` : `Helpful (${rev.likes})`}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="border-slate-150 dark:border-slate-800" />

                  {/* Submission Form */}
                  <form onSubmit={handleSubmitReview} className="space-y-4 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                      <MessageSquare size={16} className="text-orange-500" />
                      <span>{lang === 'fa' ? 'ثبت دیدگاه جدید (ویژه همکاران صنفی تایید شده)' : 'Submit Colleague Review'}</span>
                    </h4>

                    {reviewSuccessMsg && (
                      <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-200/50 dark:border-emerald-900/50 text-xs font-black">
                        {reviewSuccessMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] uppercase font-black text-slate-400 mb-1">{lang === 'fa' ? 'امتیازدهی ستاره‌ای' : 'Rating Star'}</label>
                          <div className="flex gap-1.5 text-slate-300">
                            {[1, 2, 3, 4, 5].map((st) => (
                              <button
                                type="button"
                                key={st}
                                onClick={() => setNewReviewStars(st)}
                                className="hover:scale-110 transition-transform cursor-pointer"
                              >
                                <Star size={16} fill={st <= newReviewStars ? '#f97316' : 'none'} className={st <= newReviewStars ? 'text-orange-500' : 'text-slate-300 dark:text-slate-800'} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-black text-slate-400 mb-1">{lang === 'fa' ? 'متن دیدگاه شما' : 'Your Review'}</label>
                          <textarea
                            required
                            rows={3}
                            placeholder={lang === 'fa' ? 'توضیحات تخصصی درباره کیفیت قطعه، نرمی، کارکرد و بسته بندی وارد کنید...' : 'Write your technical review...'}
                            value={newReviewContent}
                            onChange={(e) => setNewReviewContent(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] uppercase font-black text-slate-400 mb-1">{lang === 'fa' ? 'نقاط قوت (با کاما جدا کنید)' : 'Pros (comma separated)'}</label>
                          <input
                            type="text"
                            placeholder={lang === 'fa' ? 'مثال: ترمز بی‌صدا، گارانتی بیمه، عمر بالا' : 'e.g. Quiet, Good warranty'}
                            value={newReviewPros}
                            onChange={(e) => setNewReviewPros(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-black text-slate-400 mb-1">{lang === 'fa' ? 'نقاط ضعف (با کاما جدا کنید)' : 'Cons (comma separated)'}</label>
                          <input
                            type="text"
                            placeholder={lang === 'fa' ? 'مثال: بسته‌بندی ضعیف، قیمت گران' : 'e.g. Higher cost'}
                            value={newReviewCons}
                            onChange={(e) => setNewReviewCons(e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] uppercase font-black text-slate-400 mb-1">{lang === 'fa' ? 'بارگذاری تصویر کالا' : 'Photo Attachment'}</span>
                          <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-2 text-center text-slate-400 hover:bg-white dark:hover:bg-slate-900 cursor-pointer text-[10px] font-bold">
                            📸 {lang === 'fa' ? 'کلیک جهت پیوست فایل تصویری فیزیکی لنت' : 'Attach physical product image'}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-700 text-white font-extrabold px-5 py-2 rounded-xl text-xs cursor-pointer"
                      >
                        {lang === 'fa' ? 'ثبت نهایی و انتشار دیدگاه' : 'Publish Review'}
                      </button>
                    </div>
                  </form>

                </div>
              )}

              {/* TAB 7: QUESTIONS & ANSWERS */}
              {activeTab === 'QA' && (
                <div className="space-y-6 animate-fade-in" id="tab-qa-content">
                  
                  {/* QA Filter and search */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'پرسش‌های متداول و فنی کاتالوگ' : 'Catalog Q&A Board'}</h3>
                      <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? 'قبل از ثبت پرسش، میان کلمات کلیدی پرسش‌های دیگر همکاران جستجو کنید:' : 'Search keywords before asking:'}</p>
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="absolute right-3 top-2.5 text-slate-400" size={14} />
                      <input
                        type="text"
                        placeholder={lang === 'fa' ? 'جستجوی سوالات...' : 'Search Q&A...'}
                        value={qaSearch}
                        onChange={(e) => setQaSearch(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pr-9 pl-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold"
                      />
                    </div>
                  </div>

                  {/* QA List */}
                  {filteredQas.length === 0 ? (
                    <div className="p-8 text-center bg-slate-50 dark:bg-slate-950 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
                      {lang === 'fa' ? 'هیچ پرسشی یافت نشد. اولین همکاری باشید که سوال می‌پرسد!' : 'No questions found.'}
                    </div>
                  ) : (
                    <div className="space-y-4" id="qa-board-items">
                      {filteredQas.map((qa) => (
                        <div key={qa.id} className="bg-white dark:bg-slate-900 border border-slate-150/60 dark:border-slate-850 p-4 rounded-2xl shadow-xs space-y-3 font-semibold">
                          <div className="flex justify-between items-center text-xs pb-1.5 border-b border-slate-100 dark:border-slate-850">
                            <span className="font-extrabold text-slate-900 dark:text-white">❓ {qa.question}</span>
                            <span className="text-[10px] text-slate-400 font-mono">{qa.asker} • {qa.date}</span>
                          </div>

                          <div className="space-y-2 mr-4" id={`answers-${qa.id}`}>
                            {qa.answers.map((ans, i) => (
                              <div key={i} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-850/60 text-[11px] leading-relaxed">
                                <div className="flex justify-between items-center mb-1">
                                  <span className={`font-extrabold ${ans.isStaff ? 'text-orange-600' : 'text-blue-600'}`}>
                                    {ans.isStaff ? '💬 پاسخ پشتیبان فنی سیستم' : `💬 ${ans.replier}`}
                                  </span>
                                  <span className="text-[9px] text-slate-400 font-mono">{ans.date}</span>
                                </div>
                                <p className="text-slate-500">{ans.content}</p>
                              </div>
                            ))}

                            {qa.answers.length === 0 && (
                              <p className="text-[10px] text-slate-400 italic">{lang === 'fa' ? 'هنوز پاسخی داده نشده است. شما پاسخ دهید:' : 'No answers yet. Share your experience:'}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <hr className="border-slate-150 dark:border-slate-800" />

                  {/* Submission Form */}
                  <form onSubmit={handleSubmitQuestion} className="space-y-3 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">{lang === 'fa' ? 'طرح پرسش فنی جدید' : 'Ask a Technical Question'}</h4>
                    
                    {qaSuccessMsg && (
                      <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-200/50 dark:border-emerald-900/50 text-xs font-black">
                        {qaSuccessMsg}
                      </div>
                    )}

                    <div className="space-y-2">
                      <textarea
                        required
                        rows={2}
                        placeholder={lang === 'fa' ? 'سوال خود درباره ابعاد، خارهای جانبی، نوع سنسور یا سازگاری با مدل شاسی را وارد کنید...' : 'Ask about compatibility, dimensions, or packaging...'}
                        value={newQuestionText}
                        onChange={(e) => setNewQuestionText(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-700 text-white font-extrabold px-5 py-2 rounded-xl text-xs cursor-pointer"
                      >
                        {lang === 'fa' ? 'ثبت سوال همکار' : 'Post Question'}
                      </button>
                    </div>
                  </form>

                </div>
              )}

            </div>
          </div>

        </div>

        {/* Right 4 Columns: Dense Technical Sidebar Pane */}
        <div className="lg:col-span-4 space-y-6" id="product-details-sidebar">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-5" id="sidebar-specs-card">
            
            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                <Layers size={15} className="text-orange-600" />
                <span>{lang === 'fa' ? 'شناسنامه کالا و انبار مرکزی' : 'ERP Central Inventory Record'}</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-bold">{lang === 'fa' ? 'کنترل آنلاین وضعیت موجودی انبار تهران' : 'Real-time stock ledger'}</p>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-850 space-y-3 font-semibold text-xs text-slate-600 dark:text-slate-400">
              
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400">{lang === 'fa' ? 'موجودی کل انبارها:' : 'Available Stock:'}</span>
                {part.stockLevel > 100 ? (
                  <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px] font-black">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                    {lang === 'fa' ? `عالی (${part.stockLevel} عدد)` : `High (${part.stockLevel} Qty)`}
                  </span>
                ) : part.stockLevel > 0 ? (
                  <span className="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px] font-black">
                    <span className="h-1.5 w-1.5 bg-amber-500 rounded-full"></span>
                    {lang === 'fa' ? `محدود (${part.stockLevel} عدد)` : `Low (${part.stockLevel} Qty)`}
                  </span>
                ) : (
                  <span className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px] font-black">
                    {lang === 'fa' ? 'عدم موجودی انبار' : 'Out of Stock'}
                  </span>
                )}
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'قیمت لحظه‌ای همکار B2B:' : 'colleague Price:'}</span>
                <span className="font-mono font-black text-orange-600 dark:text-orange-500 text-sm">
                  {formatPrice(colleaguePrice)}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'اتصال سیستم سپیدار:' : 'ERP Sepidar Link:'}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-black flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {lang === 'fa' ? 'زنده (سیستم متصل)' : 'Connected Live'}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'وضعیت ارسال انبار:' : 'Logistics Carrier:'}</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold">
                  {lang === 'fa' ? 'آماده ارسال فوری' : 'Ready to Dispatch'}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'برند قطعه:' : 'Brand:'}</span>
                <span className="text-slate-800 dark:text-slate-200 font-extrabold font-mono">
                  {part.brandEn}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'کشور سازنده:' : 'Origin Country:'}</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold">
                  {lang === 'fa' ? part.originFa : part.originEn}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'کد فنی OEM اصلی:' : 'OEM Code:'}</span>
                <span className="text-slate-850 dark:text-slate-200 font-mono font-black text-[11px]">
                  {part.oemNumber}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'دسته کالا:' : 'Category:'}</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold">
                  {lang === 'fa' ? part.categoryFa : part.categoryEn}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'اصالت فیزیکی قطعه:' : 'Authenticity:'}</span>
                <span className="font-extrabold">
                  {part.isGenuine 
                    ? <span className="text-emerald-600 dark:text-emerald-400">{lang === 'fa' ? 'اصلی (جنیون)' : 'Genuine OEM'}</span>
                    : <span className="text-blue-600 dark:text-blue-400">{lang === 'fa' ? 'افترمارکت باکیفیت' : 'High Quality Aftermarket'}</span>
                  }
                </span>
              </div>

              <div className="flex justify-between items-center py-2 pt-3">
                <span className="text-slate-400">{lang === 'fa' ? 'آخرین بروزرسانی انبار:' : 'Last Updated:'}</span>
                <span className="text-slate-500 font-mono text-[10px] flex items-center gap-1 font-bold">
                  <RefreshCw size={10} className="animate-spin-slow text-orange-500" />
                  {lang === 'fa' ? part.lastSyncTime || 'هم‌اکنون' : part.lastSyncTime || 'Just Now'}
                </span>
              </div>

            </div>

            {/* Quick action button inside sidebar */}
            <a
              href={`https://wa.me/989120000000?text=${encodeURIComponent(lang === 'fa' ? `استعلام فوری برای پارت نامبر ${part.oemNumber}` : `Wholesale inquiry for ${part.oemNumber}`)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold rounded-xl py-2.5 text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Phone size={13} />
              <span>{lang === 'fa' ? 'ارتباط مستقیم با کارشناس سپیدار' : 'Call Sepidar Desk'}</span>
            </a>

          </div>

          {/* Genuine Guarantee Alert Box */}
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/55 dark:border-amber-900/40 rounded-3xl p-4 space-y-2 text-xs font-semibold">
            <h4 className="font-extrabold text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
              <AlertTriangle size={15} />
              <span>{lang === 'fa' ? 'تضمین اصالت و ضمانت بازگشت' : 'Authenticity Guarantee'}</span>
            </h4>
            <p className="text-[11px] text-amber-700 dark:text-amber-500 leading-relaxed font-semibold">
              {lang === 'fa' 
                ? 'تمامی محصولات توزیع شده توسط هلدینگ KTH دارای شناسه پیگیری منحصر به فرد وزارت صنعت و گارانتی اصالت هستند. در صورت مغایرت کالا با مدل خودرو، امکان عودت تا ۷ روز کاری وجود دارد.'
                : 'All components shipped by KTH contain physical security seals. Returns are accepted within 7 days in case of fitment deviations.'}
            </p>
          </div>

        </div>

      </div>

      {/* Bottom Sections: Carousels / grids */}
      <div className="space-y-8 mt-12" id="product-bottom-relations">
        
        {/* ROW 1: Similar parts & Suggested Premium parts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Col 1: Similar parts (same category) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-4">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <Layers size={14} className="text-orange-500" />
              <span>{lang === 'fa' ? 'محصولات مشابه (هم‌دسته)' : 'Similar Items (Same Category)'}</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {similarPartsList.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => onSelectPart(item)}
                  className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-850 hover:border-orange-500/20 transition-all cursor-pointer space-y-2 flex flex-col justify-between"
                >
                  <img src={item.image} alt={item.nameFa} className="w-full h-24 object-contain bg-white dark:bg-slate-900 rounded-xl p-1" referrerPolicy="no-referrer" />
                  <div className="space-y-1">
                    <span className="font-extrabold text-[11px] text-slate-900 dark:text-white line-clamp-1">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="font-mono text-[9px] text-slate-400 block">OEM: {item.oemNumber}</span>
                    <span className="font-mono text-[10px] font-black text-orange-600 dark:text-orange-500 block">{formatPrice(Math.round(item.basePriceIrt * (1 - getTierDiscount(tier))))}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 2: Suggested premium products */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-4">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-orange-500" />
              <span>{lang === 'fa' ? 'محصولات پیشنهادی هلدینگ KTH' : 'Premium Recommendations'}</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {suggestedPartsList.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => onSelectPart(item)}
                  className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-850 hover:border-orange-500/20 transition-all cursor-pointer space-y-2 flex flex-col justify-between"
                >
                  <img src={item.image} alt={item.nameFa} className="w-full h-24 object-contain bg-white dark:bg-slate-900 rounded-xl p-1" referrerPolicy="no-referrer" />
                  <div className="space-y-1">
                    <span className="font-extrabold text-[11px] text-slate-900 dark:text-white line-clamp-1">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="font-mono text-[9px] text-emerald-600 dark:text-emerald-400 block">100% Genuine</span>
                    <span className="font-mono text-[10px] font-black text-orange-600 dark:text-orange-500 block">{formatPrice(Math.round(item.basePriceIrt * (1 - getTierDiscount(tier))))}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ROW 2: More dynamic family relations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Related by vehicle compatibility */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? 'قطعات مرتبط با همین خودروها' : 'Fitment Companions'}
            </h4>
            
            <div className="space-y-2">
              {parts.filter(p => p.id !== part.id && p.compatibleCarsEn.some(car => part.compatibleCarsEn.includes(car))).slice(0, 3).map(item => (
                <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                  <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="text-[9px] text-slate-400 font-mono block">OEM: {item.oemNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related by Brand */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? `سایر قطعات برند ${lang === 'fa' ? part.brandFa.split(' ')[0] : part.brandEn.split(' ')[0]}` : `More by ${part.brandEn.split(' ')[0]}`}
            </h4>
            
            <div className="space-y-2">
              {(brandPartsList.length > 0 ? brandPartsList : parts.slice(0, 3)).slice(0, 3).map(item => (
                <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                  <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="text-[9px] text-slate-400 font-mono block">{lang === 'fa' ? item.brandFa : item.brandEn}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related by Engine Code */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? 'پیشرانه و کدهای فنی مشترک' : 'By Shared Engine Code'}
            </h4>
            
            <div className="space-y-2">
              {(enginePartsList.length > 0 ? enginePartsList : parts.slice(2, 5)).slice(0, 3).map(item => (
                <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                  <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="text-[9px] text-slate-400 font-mono block">{lang === 'fa' ? 'کد موتور: ' + (item.engine_codes ? item.engine_codes[0] : 'N/A') : 'Engine: ' + (item.engine_codes ? item.engine_codes[0] : 'N/A')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ROW 3: Bestsellers, New products, Recently viewed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bestsellers */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? 'قطعات پرفروش هفته' : 'Weekly Bestsellers'}
            </h4>
            
            <div className="space-y-2">
              {parts.slice(0, 3).map(item => (
                <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                  <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="text-[9px] text-orange-600 font-extrabold block">{lang === 'fa' ? 'تعداد سفارش بالا' : 'Highly Ordered'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* New arrivals */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? 'جدیدترین قطعات ثبت‌شده' : 'New Arrivals'}
            </h4>
            
            <div className="space-y-2">
              {parts.slice().reverse().slice(0, 3).map(item => (
                <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                  <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                    <span className="text-[9px] text-blue-600 font-extrabold block">{lang === 'fa' ? 'ثبت جدید' : 'New Intake'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recently Viewed */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4.5 space-y-3.5 shadow-xs">
            <h4 className="font-extrabold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full"></span>
              {lang === 'fa' ? 'محصولات مشاهده‌شده اخیر' : 'Recently Viewed'}
            </h4>
            
            <div className="space-y-2" id="recently-viewed-list">
              {recentlyViewed.length > 0 ? (
                recentlyViewed.slice(0, 3).map(item => (
                  <div key={item.id} onClick={() => onSelectPart(item)} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-slate-950 rounded-xl cursor-pointer border border-transparent hover:border-slate-100 dark:hover:border-slate-850 transition-all">
                    <img src={item.image} alt="" className="w-10 h-10 object-contain bg-slate-50 dark:bg-slate-950 rounded-lg" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <span className="font-bold text-[11px] text-slate-900 dark:text-white block truncate">{lang === 'fa' ? item.nameFa : item.nameEn}</span>
                      <span className="text-[9px] text-slate-400 font-mono block">OEM: {item.oemNumber}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 italic text-[11px] text-center py-6">
                  {lang === 'fa' ? 'هنوز کالا‌ی دیگری مشاهده نکرده‌اید.' : 'No other products viewed yet.'}
                </p>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
