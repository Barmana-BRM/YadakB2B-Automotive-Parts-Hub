/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OrderItem, CustomerTier } from '../types';
import { translations } from '../data/translations';
import { ShoppingBag, Trash2, ArrowLeftRight, Database } from 'lucide-react';

interface ShoppingCartPanelProps {
  lang: 'fa' | 'en';
  cartItems: OrderItem[];
  tier: CustomerTier;
  onUpdateQty: (partId: string, quantity: number) => void;
  onRemoveItem: (partId: string) => void;
  onCheckout: () => void;
  onViewDetailedCart?: () => void;
}

export default function ShoppingCartPanel({
  lang,
  cartItems,
  tier,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onViewDetailedCart,
}: ShoppingCartPanelProps) {
  const t = translations[lang];

  const formatPrice = (num: number) => {
    if (lang === 'fa') {
      return num.toLocaleString('fa-IR') + ' ' + t.unit;
    }
    return num.toLocaleString() + ' ' + t.unit;
  };

  const getTierDiscount = (tier: CustomerTier): number => {
    switch (tier) {
      case CustomerTier.WHOLESALER: return 0.25;
      case CustomerTier.GARAGE: return 0.15;
      case CustomerTier.RETAILER: return 0.05;
      default: return 0;
    }
  };

  const baseSum = cartItems.reduce((acc, item) => acc + item.part.basePriceIrt * item.quantity, 0);
  const finalSum = cartItems.reduce((acc, item) => acc + item.finalUnitPrice * item.quantity, 0);
  const totalSavings = baseSum - finalSum;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4" id="cart-panel-outer">
      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-3" id="cart-title">
        <ShoppingBag size={16} className="text-orange-600" />
        {t.cartTitle}
      </h3>

      {cartItems.length === 0 ? (
        <p className="text-slate-400 text-xs text-center py-8">{t.emptyCart}</p>
      ) : (
        <div className="space-y-4" id="cart-items-wrapper">
          <div className="space-y-3 max-h-[280px] overflow-y-auto" id="cart-items-list">
            {cartItems.map((item) => (
              <div
                key={item.part.id}
                className="flex items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl"
                id={`cart-item-${item.part.id}`}
              >
                <div className="flex-1 min-w-0" id={`cart-item-info-${item.part.id}`}>
                  <p className="text-xs font-extrabold text-slate-800 truncate">
                    {lang === 'fa' ? item.part.nameFa : item.part.nameEn}
                  </p>
                  <p className="text-[10px] font-mono font-bold text-slate-400 mt-0.5">
                    {item.part.oemNumber} | {lang === 'fa' ? item.part.brandFa : item.part.brandEn}
                  </p>
                  <p className="text-xs font-bold text-orange-600 mt-1">
                    {formatPrice(item.finalUnitPrice)} × {lang === 'fa' ? item.quantity.toLocaleString('fa-IR') : item.quantity}
                  </p>
                </div>

                {/* Adjust Quantities & Delete Row */}
                <div className="flex items-center gap-2" id={`cart-item-actions-${item.part.id}`}>
                  <input
                    type="number"
                    min="1"
                    className="w-12 px-1 py-1 text-center font-bold text-xs bg-white border border-slate-200 rounded-lg focus:outline-none"
                    value={item.quantity}
                    onChange={(e) => onUpdateQty(item.part.id, parseInt(e.target.value) || 1)}
                    id={`input-cart-qty-${item.part.id}`}
                  />
                  <button
                    onClick={() => onRemoveItem(item.part.id)}
                    className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                    title={lang === 'fa' ? 'حذف ردیف' : 'Remove item'}
                    id={`btn-remove-cart-${item.part.id}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Math calculations */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2 text-xs text-slate-600" id="cart-pricing-summary">
            <div className="flex justify-between" id="summary-base">
              <span>{lang === 'fa' ? 'مجموع قیمت پایه فاکتور' : 'Base Invoice Sum'}</span>
              <span className="font-semibold text-slate-700">{formatPrice(baseSum)}</span>
            </div>
            
            {totalSavings > 0 && (
              <div className="flex justify-between text-emerald-600 font-medium" id="summary-savings">
                <span>{t.discountAmount}</span>
                <span className="font-bold">-{formatPrice(totalSavings)}</span>
              </div>
            )}

            <div className="h-px bg-slate-200 my-2" id="divider-sum"></div>

            <div className="flex justify-between items-end text-sm text-slate-900" id="summary-final">
              <span className="font-extrabold text-xs">{t.sumTotal}</span>
              <span className="font-black text-orange-600 text-base">{formatPrice(finalSum)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2" id="cart-sidebar-actions">
            <button
              onClick={onCheckout}
              className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md hover:shadow-lg"
              id="btn-cart-checkout"
            >
              <Database size={14} />
              {t.checkout}
            </button>

            {onViewDetailedCart && (
              <button
                onClick={onViewDetailedCart}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 font-extrabold rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
                id="btn-view-detailed-cart"
              >
                <ShoppingBag size={13} className="text-orange-600" />
                <span>{lang === 'fa' ? 'سبد خرید جداگانه و خروجی ووکامرس' : 'Detailed Cart & WC Export'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
