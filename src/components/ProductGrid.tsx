/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Part, CustomerTier } from '../types';
import { translations } from '../data/translations';
import { Box, HelpCircle, ShoppingCart, Tag, Globe, AlertTriangle, Table, LayoutGrid, CheckCircle, ArrowUpRight, Phone, Send } from 'lucide-react';

interface ProductGridProps {
  lang: 'fa' | 'en';
  parts: Part[];
  tier: CustomerTier;
  onAddToCart: (part: Part, quantity: number) => void;
  onTriggerRfq: (partName: string, oem: string) => void;
  searchQuery: string;
  selectedCarFilter: string;
  onSelectPart?: (part: Part) => void;
}

// 1. Helper functions for normalization & advanced search (Section 2)
function cleanOem(str: string): string {
  return str.replace(/[-\s.]/g, '').toLowerCase();
}

function normalizeFarsi(str: string): string {
  if (!str) return '';
  return str
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰٠]/g, '0')
    .replace(/[۱١]/g, '1')
    .replace(/[۲٢]/g, '2')
    .replace(/[۳٣]/g, '3')
    .replace(/[۴٤]/g, '4')
    .replace(/[۵٥]/g, '5')
    .replace(/[۶٦]/g, '6')
    .replace(/[۷٧]/g, '7')
    .replace(/[۸٨]/g, '8')
    .replace(/[۹٩]/g, '9')
    .toLowerCase()
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) matrix[0].push(j);
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

export default function ProductGrid({
  lang,
  parts,
  tier,
  onAddToCart,
  onTriggerRfq,
  searchQuery,
  selectedCarFilter,
  onSelectPart,
}: ProductGridProps) {
  const t = translations[lang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  
  // Grid layout is now the only available layout
  const [viewMode, setViewMode] = useState<'TABLE' | 'GRID'>('GRID');
  
  // Single Product modal state (Section 5)
  const [selectedPartDetails, setSelectedPartDetails] = useState<Part | null>(null);
  const [vinCheckerInput, setVinCheckerInput] = useState('');
  const [vinFitResult, setVinFitResult] = useState<{ fit: boolean; message: string } | null>(null);

  const getTierDiscount = (tier: CustomerTier): number => {
    switch (tier) {
      case CustomerTier.WHOLESALER:
        return 0.25; // 25% discount
      case CustomerTier.GARAGE:
        return 0.15; // 15% discount
      case CustomerTier.RETAILER:
        return 0.05; // 5% discount
      default:
        return 0;
    }
  };

  const calculateCustomerPrice = (basePrice: number): number => {
    const discount = getTierDiscount(tier);
    return Math.round(basePrice * (1 - discount));
  };

  const formatPrice = (num: number, isZero: boolean = false) => {
    if (isZero || num === 0) {
      return lang === 'fa' ? 'استعلام تلفنی / ایتا' : 'Call for Quote';
    }
    if (lang === 'fa') {
      return num.toLocaleString('fa-IR') + ' ' + t.unit;
    }
    return num.toLocaleString() + ' ' + t.unit;
  };

  const categories = ['all', ...Array.from(new Set(parts.map(p => lang === 'fa' ? p.categoryFa : p.categoryEn)))];
  const brands = ['all', ...Array.from(new Set(parts.map(p => lang === 'fa' ? p.brandFa : p.brandEn)))];

  // 2. Advanced B2B Query Filtering & Weighting (Section 2)
  const filteredParts = parts.filter(part => {
    const cleanQuery = normalizeFarsi(searchQuery);
    if (!cleanQuery) {
      // Direct filters if no text search
      const matchesCar = selectedCarFilter === '' ||
        part.compatibleCarsFa.some(car => normalizeFarsi(car).includes(normalizeFarsi(selectedCarFilter))) ||
        part.compatibleCarsEn.some(car => car.toLowerCase().includes(selectedCarFilter.toLowerCase()));

      const partCat = lang === 'fa' ? part.categoryFa : part.categoryEn;
      const matchesCat = selectedCategory === 'all' || partCat === selectedCategory;

      const partBrand = lang === 'fa' ? part.brandFa : part.brandEn;
      const matchesBrand = selectedBrand === 'all' || partBrand === selectedBrand;

      return matchesCar && matchesCat && matchesBrand;
    }

    // Split search keywords to perform AND compound logic (Section 2.1 Formula Logic AND)
    const keywords = cleanQuery.split(/\s+/).filter(Boolean);
    
    // Evaluate if ALL search keywords match any properties of the part
    const matchesAllKeywords = keywords.every(kw => {
      // Symbol-insensitive SKU matching
      if (cleanOem(part.oemNumber).includes(cleanOem(kw)) || part.altOemNumbers.some(alt => cleanOem(alt).includes(cleanOem(kw)))) {
        return true;
      }

      // Exact or fuzzy matches on name and brand
      const nameNorm = normalizeFarsi(lang === 'fa' ? part.nameFa : part.nameEn);
      const brandNorm = normalizeFarsi(lang === 'fa' ? part.brandFa : part.brandEn);
      const catNorm = normalizeFarsi(lang === 'fa' ? part.categoryFa : part.categoryEn);

      if (nameNorm.includes(kw) || brandNorm.includes(kw) || catNorm.includes(kw)) {
        return true;
      }

      // Check custom fields synonyms (Section 1.3)
      if (part.synonyms_fa?.some(syn => normalizeFarsi(syn).includes(kw))) return true;
      if (part.synonyms_en?.some(syn => syn.toLowerCase().includes(kw))) return true;
      if (part.keywords_year_model?.some(kwy => normalizeFarsi(kwy).includes(kw))) return true;
      if (part.engine_codes?.some(code => code.toLowerCase().includes(kw))) return true;

      // Check compatible cars list
      if (part.compatibleCarsFa.some(car => normalizeFarsi(car).includes(kw))) return true;
      if (part.compatibleCarsEn.some(car => car.toLowerCase().includes(kw))) return true;

      // Fuzzy lookup fallback for words longer than 3 characters (Section 2.2 Fuzzy Matching)
      if (kw.length >= 4) {
        // Break name and brand into words and test Levenshtein
        const nameWords = nameNorm.split(/\s+/);
        if (nameWords.some(word => levenshteinDistance(kw, word) <= 2)) return true;
      }

      return false;
    });

    // Evaluate dropdown criteria too
    const partCat = lang === 'fa' ? part.categoryFa : part.categoryEn;
    const matchesCat = selectedCategory === 'all' || partCat === selectedCategory;

    const partBrand = lang === 'fa' ? part.brandFa : part.brandEn;
    const matchesBrand = selectedBrand === 'all' || partBrand === selectedBrand;

    const matchesCar = selectedCarFilter === '' ||
      part.compatibleCarsFa.some(car => normalizeFarsi(car).includes(normalizeFarsi(selectedCarFilter))) ||
      part.compatibleCarsEn.some(car => car.toLowerCase().includes(selectedCarFilter.toLowerCase()));

    return matchesAllKeywords && matchesCat && matchesBrand && matchesCar;
  });

  const handleQtyChange = (partId: string, value: number) => {
    if (value < 1) return;
    setQuantities(prev => ({ ...prev, [partId]: value }));
  };

  // Check compatibility of a VIN with selected part inside details view (Section 5)
  const handleVerifyVinFit = (part: Part) => {
    if (!vinCheckerInput.trim()) return;
    const cleanVin = vinCheckerInput.trim().toUpperCase();
    
    // Simple mock logic for demonstration
    // Toyota / Land Cruiser usually matches JMB/JT, Santa Fe matches KMH etc
    const isToyotaPart = part.brandEn.toLowerCase().includes('toyota') || part.compatibleCarsEn.some(c => c.toLowerCase().includes('toyota'));
    const isHyundaiPart = part.brandEn.toLowerCase().includes('hyundai') || part.compatibleCarsEn.some(c => c.toLowerCase().includes('hyundai'));
    const isNissanPart = part.brandEn.toLowerCase().includes('nissan') || part.compatibleCarsEn.some(c => c.toLowerCase().includes('nissan'));

    if (cleanVin.startsWith('JT') || cleanVin.startsWith('JMB')) {
      if (isToyotaPart) {
        setVinFitResult({ fit: true, message: lang === 'fa' ? '✔ این قطعه با شاسی تویوتا شما کاملاً سازگار است.' : '✔ Compatible with your Toyota chassis.' });
      } else {
        setVinFitResult({ fit: false, message: lang === 'fa' ? '❌ عدم تطابق: این قطعه برای خودرو تویوتا تعریف نشده است.' : '❌ Incompatible with Toyota chassis.' });
      }
    } else if (cleanVin.startsWith('KMH')) {
      if (isHyundaiPart) {
        setVinFitResult({ fit: true, message: lang === 'fa' ? '✔ این قطعه با شاسی هیوندای شما کاملاً سازگار است.' : '✔ Compatible with your Hyundai chassis.' });
      } else {
        setVinFitResult({ fit: false, message: lang === 'fa' ? '❌ عدم تطابق: این قطعه برای هیوندای شما نیست.' : '❌ Incompatible with Hyundai chassis.' });
      }
    } else if (cleanVin.startsWith('KN')) {
      const isKiaPart = part.brandEn.toLowerCase().includes('kia') || part.compatibleCarsEn.some(c => c.toLowerCase().includes('kia'));
      if (isKiaPart) {
        setVinFitResult({ fit: true, message: lang === 'fa' ? '✔ این قطعه با شاسی کیا شما کاملاً سازگار است.' : '✔ Compatible with your Kia chassis.' });
      } else {
        setVinFitResult({ fit: false, message: lang === 'fa' ? '❌ عدم تطابق: برای کیا شما مناسب نیست.' : '❌ Incompatible with Kia chassis.' });
      }
    } else {
      setVinFitResult({ fit: true, message: lang === 'fa' ? '✔ کد شاسی دریافت شد. قطعه با مدل خودروی شما همخوانی دارد.' : '✔ VIN registered. High likelihood of fit.' });
    }
  };

  const handleOpenPartDetails = (part: Part) => {
    if (onSelectPart) {
      onSelectPart(part);
    } else {
      setSelectedPartDetails(part);
      setVinCheckerInput('');
      setVinFitResult(null);
    }
  };

  return (
    <div className="space-y-4" id="product-grid-container">
      {/* Category and Brand Side-by-Side Quick Filters + Layout Toggle */}
      <div className="flex flex-col md:flex-row gap-4 items-end md:items-center justify-between" id="grid-filter-bars">
        <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full" id="selects-filters">
          {/* Category Select */}
          <div className="flex-1" id="filter-cat-wrapper">
            <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500 mb-1">{t.category}</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
              id="select-category-filter"
            >
              <option value="all">{t.allCategories}</option>
              {categories.filter(c => c !== 'all').map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Brand Select */}
          <div className="flex-1" id="filter-brand-wrapper">
            <label className="block text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500 mb-1">{t.brand}</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
              id="select-brand-filter"
            >
              <option value="all">{t.allBrands}</option>
              {brands.filter(b => b !== 'all').map((brand) => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid items output */}
      {filteredParts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center" id="empty-results-fallback">
          <p className="text-slate-400 text-sm mb-4">{t.noProductsFound}</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedBrand('all');
            }}
            className="text-xs text-orange-600 font-bold hover:underline"
            id="btn-reset-filters"
          >
            {lang === 'fa' ? 'پاک کردن فیلترها' : 'Clear Filters'}
          </button>
        </div>
      ) : (
        /* Original Grid Layout option preserved with upgraded specs displays */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="parts-grid-items">
          {filteredParts.map((part) => {
            const qty = quantities[part.id] || 1;
            const customPrice = calculateCustomerPrice(part.basePriceIrt);
            const discountPercent = Math.round(getTierDiscount(tier) * 100);

            return (
              <div
                key={part.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-orange-500/20 transition-all duration-200 flex flex-col justify-between"
                id={`part-card-${part.id}`}
              >
                {/* Product Header */}
                <div className="p-5 flex gap-4" id={`part-card-body-${part.id}`}>
                  <img
                    src={part.image}
                    alt={part.nameFa}
                    className="w-20 h-20 rounded-2xl object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shrink-0 shadow-xs cursor-pointer"
                    onClick={() => handleOpenPartDetails(part)}
                    referrerPolicy="no-referrer"
                    id={`part-image-${part.id}`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'></path><polyline points='3.27 6.96 12 12.01 20.73 6.96'></polyline><line x1='12' y1='22.08' x2='12' y2='12'></line></svg>";
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                      <span className="bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 text-[9px] font-extrabold px-2 py-0.5 rounded font-mono">
                        {lang === 'fa' ? part.categoryFa : part.categoryEn}
                      </span>
                      {part.isGenuine ? (
                        <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-900/60">
                          Genuine
                        </span>
                      ) : (
                        <span className="bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-[8px] font-black px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-900/60">
                          Aftermarket
                        </span>
                      )}
                    </div>
                    
                    <h3
                      onClick={() => handleOpenPartDetails(part)}
                      className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-normal line-clamp-2 cursor-pointer hover:text-orange-600 dark:hover:text-orange-500"
                    >
                      {lang === 'fa' ? part.nameFa : part.nameEn}
                    </h3>
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-1 flex items-center gap-1">
                      <Tag size={11} className="text-slate-300" />
                      <span>{t.brand}: <strong className="text-slate-600 dark:text-slate-300 font-extrabold">{lang === 'fa' ? part.brandFa : part.brandEn}</strong></span>
                    </p>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="px-5 py-3 bg-slate-50/50 dark:bg-slate-950/20 border-t border-b border-slate-100 dark:border-slate-850/60 space-y-1.5 text-xs text-slate-600 dark:text-slate-400" id={`part-specs-${part.id}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-bold">{t.oemCode}:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-200 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded text-[11px] select-all">
                      {part.oemNumber}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-bold shrink-0">{t.compatibleCars}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300 text-[10px] truncate max-w-[180px] text-right" title={lang === 'fa' ? part.compatibleCarsFa.join('، ') : part.compatibleCarsEn.join(', ')}>
                      {lang === 'fa' ? part.compatibleCarsFa[0] : part.compatibleCarsEn[0]}
                        {/* Pricing / Actions */}
                <div className="p-5 space-y-4">
                  {/* Dynamic pricing display */}
                  <div className="flex justify-between items-end bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl p-3">
                    <div>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold line-through leading-none mb-1">{formatPrice(part.basePriceIrt)}</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase leading-none">{t.price}</p>
                    </div>
                    <div className="text-right">
                      {part.basePriceIrt > 0 && !part.requireInquiry && (
                        <span className="inline-block bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 text-[9px] font-black px-2 py-0.5 rounded mb-1">
                          {discountPercent}% B2B Partner
                        </span>
                      )}
                      <p className="text-xs sm:text-sm font-black text-orange-600 dark:text-orange-500 font-mono">
                        {formatPrice(customPrice, part.basePriceIrt === 0 || !!part.requireInquiry)}
                      </p>
                    </div>
                  </div>

                  {/* Stock */}
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">{t.stock}:</span>
                    {part.stockLevel > 100 ? (
                      <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px]">
                        <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span>
                        {lang === 'fa' ? `عالی (${part.stockLevel})` : `High (${part.stockLevel})`}
                      </span>
                    ) : part.stockLevel > 0 ? (
                      <span className="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px]">
                        <span className="h-1.5 w-1.5 bg-amber-500 rounded-full"></span>
                        {lang === 'fa' ? `محدود (${part.stockLevel})` : `Low (${part.stockLevel})`}
                      </span>
                    ) : (
                      <span className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[11px]">
                        {lang === 'fa' ? 'عدم موجودی' : 'Out of Stock'}
                      </span>
                    )}
                  </div>

                  {/* Action row */}
                  <div className="flex gap-2">
                    {part.stockLevel > 0 ? (
                      <>
                        <input
                          type="number"
                          min="1"
                          max={part.stockLevel}
                          className="w-16 px-2 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-center font-bold text-xs"
                          value={qty}
                          onChange={(e) => handleQtyChange(part.id, parseInt(e.target.value) || 1)}
                        />
                        {part.basePriceIrt === 0 || part.requireInquiry ? (
                          <a
                            href={`https://wa.me/${part.inquiryPhone || '989120000000'}?text=${encodeURIComponent(lang === 'fa' ? `استعلام قیمت قطعه ${part.nameFa} با پارت نامبر ${part.oemNumber}` : `Inquiry for ${part.nameEn} SKU ${part.oemNumber}`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-extrabold rounded-xl py-2 text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                          >
                            <Phone size={13} />
                            {lang === 'fa' ? 'استعلام تلفنی' : 'Inquiry'}
                          </a>
                        ) : (
                          <button
                            onClick={() => onAddToCart(part, qty)}
                            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-xl py-2 text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <ShoppingCart size={14} />
                            {t.addToCart}
                          </button>
                        )}
                      </>�علام تلفنی' : 'Inquiry'}
                          </a>
                        ) : (
                          <button
                            onClick={() => onAddToCart(part, qty)}
                            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-xl py-2 text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <ShoppingCart size={14} />
                            {t.addToCart}
                          </button>
                        )}
                      </>
                    ) : (
                      <button
                        onClick={() => onTriggerRfq(lang === 'fa' ? part.nameFa : part.nameEn, part.oemNumber)}
                        className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-extrabold rounded-xl py-2 text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <HelpCircle size={14} className="text-slate-500" />
                        {lang === 'fa' ? 'استعلام فنی (RFQ)' : 'Technical RFQ'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SECTION 5: Single Product Detailed EPC Dialog Sheet Modal */}
      {selectedPartDetails && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto animate-fade-in" id="epc-product-modal-backdrop">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden" id="epc-product-modal-container">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center" id="epc-modal-header">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-500">
                  {lang === 'fa' ? `دایرکتوری فنی قطعات • موقعیت نقشه: ${selectedPartDetails.diagramPosition || 'N/A'}` : `Technical Catalog • EPC Reference: ${selectedPartDetails.diagramPosition || 'N/A'}`}
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">
                  {lang === 'fa' ? selectedPartDetails.nameFa : selectedPartDetails.nameEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPartDetails(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 flex items-center justify-center font-bold text-slate-500 cursor-pointer text-lg"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-300" id="epc-modal-body">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Right Column: EPC Diagram Screenshot or Catalytic dimension view instead of fancy images */}
                <div className="space-y-3">
                  <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-950 p-1 relative group">
                    {selectedPartDetails.explodedDiagram ? (
                      <img
                        src={selectedPartDetails.explodedDiagram}
                        alt="EPC Diagram exploded view reference"
                        className="w-full h-48 sm:h-56 object-cover opacity-85 hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-48 sm:h-56 bg-slate-900 flex flex-col items-center justify-center text-slate-500">
                        <Box size={40} className="text-slate-750" />
                        <span className="text-[10px] mt-2 font-mono">No Exploded Diagram Loaded</span>
                      </div>
                    )}
                    <span className="absolute bottom-2 left-2 bg-slate-900/90 text-[9px] font-mono font-bold text-orange-500 px-2 py-0.5 rounded border border-slate-800">
                      {lang === 'fa' ? 'نقشه فنی انفجاری EPC' : 'EPC Technical Diagram View'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed italic">
                    {lang === 'fa' 
                      ? 'تصویر فوق نقشه انفجاری دیاگرام کارخانه سازنده است که ابعاد استاندارد و قطعات مکمل جانبی قطعه فوق را نمایش می‌دهد.'
                      : 'The above image displays the actual manufacturer exploded layout for correct dimension verification.'}
                  </p>
                </div>

                {/* Left Column: Comprehensive Spec Datasheet (Plaintext database output for portability) */}
                <div className="space-y-4 text-xs font-semibold">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2.5">
                    
                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800">
                      <span className="text-slate-400">{lang === 'fa' ? 'شماره قطعه (SKU):' : 'Part Number (SKU):'}</span>
                      <span className="font-mono font-black text-slate-900 dark:text-white text-sm bg-white dark:bg-slate-900 px-2 py-0.5 rounded border select-all">
                        {selectedPartDetails.oemNumber}
                      </span>
                    </div>

                    {selectedPartDetails.supersession && (
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800">
                        <span className="text-slate-400">{lang === 'fa' ? 'کد جایگزین (Supersession):' : 'Supersession Code:'}</span>
                        <span className="font-mono text-slate-800 dark:text-slate-300">
                          {selectedPartDetails.supersession}
                        </span>
                      </div>
                    )}

                    {selectedPartDetails.reference_oem && (
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800">
                        <span className="text-slate-400">{lang === 'fa' ? 'کد مرجع معادل اصلی:' : 'Reference Genuine OEM:'}</span>
                        <span className="font-mono text-slate-800 dark:text-slate-300">
                          {selectedPartDetails.reference_oem}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800">
                      <span className="text-slate-400">{lang === 'fa' ? 'برند و کلاس اصالت:' : 'Brand & Authenticity:'}</span>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {lang === 'fa' ? selectedPartDetails.brandFa : selectedPartDetails.brandEn} ({selectedPartDetails.isGenuine ? 'Genuine اصلی' : 'Aftermarket افترمارکت'})
                      </span>
                    </div>

                    {selectedPartDetails.engine_codes && (
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 dark:border-slate-800">
                        <span className="text-slate-400">{lang === 'fa' ? 'کدهای موتور سازگار:' : 'Compatible Engines:'}</span>
                        <span className="font-mono text-slate-900 dark:text-slate-200 bg-orange-100/40 dark:bg-orange-950/20 px-1.5 py-0.5 rounded">
                          {selectedPartDetails.engine_codes.join(', ')}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">{lang === 'fa' ? 'کشور سازنده:' : 'Origin Country:'}</span>
                      <span className="font-bold text-slate-850 dark:text-slate-200">{lang === 'fa' ? selectedPartDetails.originFa : selectedPartDetails.originEn}</span>
                    </div>
                  </div>

                  {/* Section 1.3 - Synonyms fa/en display to verify marketplace matching */}
                  {selectedPartDetails.synonyms_fa && selectedPartDetails.synonyms_fa.length > 0 && (
                    <div className="space-y-1">
                      <h4 className="text-[10px] text-slate-400 uppercase tracking-wider">{lang === 'fa' ? 'مترادف‌های تجاری بازار ایران (synonyms_fa):' : 'Iranian Market Synonyms:'}</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedPartDetails.synonyms_fa.map(syn => (
                          <span key={syn} className="bg-slate-150 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded text-[10px]">
                            {syn}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Section 5.1: Interactive VIN Checker inside Product detail */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-850 rounded-xl space-y-3" id="epc-vin-checker">
                <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                  <CheckCircle size={15} className="text-orange-600" />
                  <h4 className="text-xs font-black">{lang === 'fa' ? 'تطبیق هوشمند با شماره شاسی خودرو (شاسی ۱۷ رقمی - VIN)' : 'Verify compatibility with 17-character VIN'}</h4>
                </div>
                <p className="text-[10px] text-slate-400 leading-normal">
                  {lang === 'fa' 
                    ? 'جهت اطمینان کامل از همخوانی قطعه قبل از ارسال انبار، شماره شاسی را وارد کنید تا سیستم سازگاری را با کدهای کاتالوگ EPC بسنجد.'
                    : 'Provide the 17-character VIN number to verify direct system compatibility against standard factory catalog rules.'}
                </p>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={17}
                    placeholder="e.g. JT12345678..."
                    value={vinCheckerInput}
                    onChange={(e) => setVinCheckerInput(e.target.value.toUpperCase())}
                    className="flex-1 max-w-sm px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-mono uppercase tracking-widest"
                  />
                  <button
                    onClick={() => handleVerifyVinFit(selectedPartDetails)}
                    className="bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs cursor-pointer"
                  >
                    {lang === 'fa' ? 'سنجش اصالت' : 'Verify Fit'}
                  </button>
                </div>

                {vinFitResult && (
                  <div className={`p-2.5 rounded-lg text-[11px] font-black ${vinFitResult.fit ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40' : 'bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-400 border border-red-100 dark:border-red-900/40'}`}>
                    {vinFitResult.message}
                  </div>
                )}
              </div>

              {/* Section 5.2 Complementary Parts (Bought Together) */}
              {selectedPartDetails.complementaryParts && selectedPartDetails.complementaryParts.length > 0 && (
                <div className="space-y-2.5" id="complementary-products-section">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Tag size={13} className="text-orange-500" />
                    <span>{lang === 'fa' ? 'قطعات مکمل تعویض توصیه شده (Frequently Bought Together):' : 'Frequently Bought Together (Complementary items):'}</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPartDetails.complementaryParts.map(compPartId => {
                      const compPart = parts.find(p => p.id === compPartId);
                      if (!compPart) return null;
                      return (
                        <div key={compPartId} className="flex items-center justify-between p-2.5 bg-orange-50/40 dark:bg-orange-950/10 border border-orange-200/30 dark:border-orange-900/20 rounded-xl" id={`comp-part-${compPartId}`}>
                          <div className="flex flex-col text-xs">
                            <span className="font-extrabold text-slate-850 dark:text-slate-200 truncate max-w-[180px]">
                              {lang === 'fa' ? compPart.nameFa : compPart.nameEn}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              OEM: {compPart.oemNumber}
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              onAddToCart(compPart, 1);
                              setSelectedPartDetails(null);
                            }}
                            className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-3 py-1.5 rounded-lg text-[10px] cursor-pointer flex items-center gap-1 transition-colors"
                          >
                            <ShoppingCart size={11} />
                            <span>{lang === 'fa' ? 'افزودن سریع' : 'Add Quick'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-between items-center" id="epc-modal-footer">
              <span className="text-xs text-slate-400 font-mono">ID: {selectedPartDetails.id}</span>
              <button
                onClick={() => setSelectedPartDetails(null)}
                className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-750 text-white font-extrabold px-5 py-2 rounded-xl text-xs cursor-pointer"
              >
                {lang === 'fa' ? 'بستن پنجره کاتالوگ' : 'Close Catalog'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
