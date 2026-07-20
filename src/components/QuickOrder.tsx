/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Part } from '../types';
import { translations } from '../data/translations';
import { Play, ClipboardList, CheckCircle, AlertTriangle } from 'lucide-react';

interface QuickOrderProps {
  lang: 'fa' | 'en';
  parts: Part[];
  onAddParsedItems: (items: { part: Part; quantity: number }[]) => void;
  onAddRfqItem: (oem: string, quantity: number) => void;
}

export default function QuickOrder({
  lang,
  parts,
  onAddParsedItems,
  onAddRfqItem,
}: QuickOrderProps) {
  const t = translations[lang];
  const [bulkText, setBulkText] = useState('');
  const [parseLogs, setParseLogs] = useState<{
    matched: { part: Part; quantity: number }[];
    unmatched: { rawLine: string; oem: string; quantity: number }[];
  } | null>(null);

  const handleParse = () => {
    if (!bulkText.trim()) return;

    const matched: { part: Part; quantity: number }[] = [];
    const unmatched: { rawLine: string; oem: string; quantity: number }[] = [];

    const lines = bulkText.split('\n');
    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) return;

      // Handle common delimiters: commas, tabs, spaces, semicolons
      const partsOfLine = trimmed.split(/[,;\t\s]+/).filter(Boolean);
      
      if (partsOfLine.length >= 1) {
        const rawOem = partsOfLine[0].toUpperCase().replace(/-/g, '');
        const rawQtyStr = partsOfLine[1] || '1';
        const qty = parseInt(rawQtyStr) || 1;

        // Try to match in database
        const foundPart = parts.find(p => {
          const cleanOem = p.oemNumber.toUpperCase().replace(/-/g, '');
          const cleanAlts = p.altOemNumbers.map(alt => alt.toUpperCase().replace(/-/g, ''));
          return cleanOem === rawOem || cleanAlts.includes(rawOem);
        });

        if (foundPart) {
          matched.push({ part: foundPart, quantity: qty });
        } else {
          unmatched.push({
            rawLine: trimmed,
            oem: partsOfLine[0],
            quantity: qty
          });
        }
      }
    });

    setParseLogs({ matched, unmatched });
  };

  const handleApplyToCart = () => {
    if (parseLogs && parseLogs.matched.length > 0) {
      onAddParsedItems(parseLogs.matched);
      // clear
      setBulkText('');
      setParseLogs(null);
    }
  };

  const handleCreateRfqForUnmatched = (oem: string, qty: number) => {
    onAddRfqItem(oem, qty);
    // Remove from unmatched list
    if (parseLogs) {
      setParseLogs({
        matched: parseLogs.matched,
        unmatched: parseLogs.unmatched.filter(item => item.oem !== oem)
      });
    }
  };

  const loadSampleData = () => {
    const sample = `58101-2SA10, 8\n26300-35505, 25\nSILZKR7B11, 40\nFAKE-OEM-999, 4`;
    setBulkText(sample);
    setParseLogs(null);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm mb-6" id="quick-order-pad-outer">
      <div className="flex items-center justify-between mb-3" id="quick-order-header">
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <ClipboardList className="text-orange-600" size={18} />
          {t.quickOrder}
        </h2>
        <button
          onClick={loadSampleData}
          className="text-xs text-orange-600 hover:text-orange-700 font-bold hover:underline cursor-pointer"
          id="btn-load-quick-order-sample"
        >
          {lang === 'fa' ? 'بارگذاری کد فنی نمونه' : 'Load Sample OEM codes'}
        </button>
      </div>
      
      <p className="text-xs text-slate-500 mb-4">{t.quickOrderDesc}</p>

      <div className="space-y-4" id="quick-order-actions">
        <textarea
          rows={4}
          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-slate-400"
          placeholder={t.bulkInputPlaceholder}
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          id="textarea-bulk-order"
        />

        <div className="flex justify-end" id="btn-parse-wrapper">
          <button
            onClick={handleParse}
            disabled={!bulkText.trim()}
            className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            id="btn-process-bulk"
          >
            <Play size={12} />
            {t.parseAndAdd}
          </button>
        </div>

        {/* Parse Results Preview Panel */}
        {parseLogs && (
          <div className="border border-slate-200/80 rounded-xl overflow-hidden mt-4 bg-slate-50 animate-fade-in" id="parse-results-preview">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 text-[11px] font-bold text-slate-600">
              {lang === 'fa' ? 'نتایج پردازش کدهای فنی' : 'Processed OEM Code Results'}
            </div>

            {/* Matched Parts Table */}
            {parseLogs.matched.length > 0 && (
              <div className="p-3 border-b border-slate-100" id="matched-parts-section">
                <p className="text-xs font-bold text-emerald-600 mb-2 flex items-center gap-1">
                  <CheckCircle size={14} />
                  {lang === 'fa' ? `موارد سازگار یافت شده (${parseLogs.matched.length} ردیف)` : `Matched Parts (${parseLogs.matched.length})`}
                </p>
                <div className="overflow-x-auto" id="table-matched-wrapper">
                  <table className="w-full text-xs text-slate-700" id="table-matched">
                    <thead>
                      <tr className="text-slate-400 border-b border-slate-200 text-left text-right">
                        <th className="pb-1 font-semibold">{t.oemCode}</th>
                        <th className="pb-1 font-semibold">{lang === 'fa' ? 'نام قطعه' : 'Part Name'}</th>
                        <th className="pb-1 font-semibold text-center">{lang === 'fa' ? 'تعداد' : 'Qty'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parseLogs.matched.map((item, idx) => (
                        <tr key={idx} className="border-b border-slate-100/60 last:border-none">
                          <td className="py-2 font-mono font-bold text-slate-900">{item.part.oemNumber}</td>
                          <td className="py-2 truncate max-w-[150px]">{lang === 'fa' ? item.part.nameFa : item.part.nameEn}</td>
                          <td className="py-2 font-bold text-center text-orange-600">{lang === 'fa' ? item.quantity.toLocaleString('fa-IR') : item.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  onClick={handleApplyToCart}
                  className="mt-3 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  id="btn-apply-matched-to-cart"
                >
                  {lang === 'fa' ? 'افزودن قطعات یافت شده به سبد خرید' : 'Apply Matched Parts to Cart'}
                </button>
              </div>
            )}

            {/* Unmatched Parts - Offering easy RFQ trigger */}
            {parseLogs.unmatched.length > 0 && (
              <div className="p-3 bg-red-50/40" id="unmatched-parts-section">
                <p className="text-xs font-bold text-amber-600 mb-2 flex items-center gap-1">
                  <AlertTriangle size={14} />
                  {lang === 'fa' ? `اقلام مفقود یا ناموجود در انبار سپیدار (${parseLogs.unmatched.length} ردیف)` : `Unmatched / Custom Quotation Needed (${parseLogs.unmatched.length})`}
                </p>
                <div className="space-y-2" id="unmatched-items-list">
                  {parseLogs.unmatched.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs bg-white border border-slate-200 rounded-lg p-2.5 shadow-sm" id={`unmatched-item-${idx}`}>
                      <div>
                        <span className="font-mono font-bold text-slate-800">{item.oem}</span>
                        <span className="text-slate-400 mx-2">×</span>
                        <span className="font-bold text-slate-700">{item.quantity} {lang === 'fa' ? 'عدد' : 'pcs'}</span>
                      </div>
                      <button
                        onClick={() => handleCreateRfqForUnmatched(item.oem, item.quantity)}
                        className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded text-[10px] transition-colors cursor-pointer"
                        id={`btn-rfq-unmatched-${idx}`}
                      >
                        {lang === 'fa' ? 'ثبت استعلام (RFQ)' : 'Create RFQ'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
