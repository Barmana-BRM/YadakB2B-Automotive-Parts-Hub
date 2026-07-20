/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { RfqItem } from '../types';
import { translations } from '../data/translations';
import { ClipboardCheck, Plus, Trash2, Send } from 'lucide-react';

interface RfqFormProps {
  lang: 'fa' | 'en';
  prefilledOem?: string;
  prefilledName?: string;
  onSubmitRfq: (items: RfqItem[]) => void;
  onClose?: () => void;
}

export default function RfqForm({
  lang,
  prefilledOem,
  prefilledName,
  onSubmitRfq,
  onClose,
}: RfqFormProps) {
  const t = translations[lang];
  const [rfqItems, setRfqItems] = useState<RfqItem[]>([
    { oemOrName: '', quantity: 1, carModel: '', description: '' }
  ]);

  // Handle prefilled item if provided (e.g. from clicking "RFQ" on an out-of-stock product)
  useEffect(() => {
    if (prefilledOem || prefilledName) {
      setRfqItems([
        {
          oemOrName: prefilledOem || prefilledName || '',
          quantity: 5,
          carModel: '',
          description: prefilledName ? `${prefilledName} - استعلام فنی` : 'استعلام کدفنی همکار'
        }
      ]);
    }
  }, [prefilledOem, prefilledName]);

  const handleAddItem = () => {
    setRfqItems(prev => [
      ...prev,
      { oemOrName: '', quantity: 1, carModel: '', description: '' }
    ]);
  };

  const handleRemoveItem = (index: number) => {
    if (rfqItems.length === 1) return;
    setRfqItems(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleChangeItem = (index: number, field: keyof RfqItem, value: any) => {
    setRfqItems(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate
    const validItems = rfqItems.filter(item => item.oemOrName.trim() !== '');
    if (validItems.length === 0) return;

    onSubmitRfq(validItems);
    // Reset
    setRfqItems([{ oemOrName: '', quantity: 1, carModel: '', description: '' }]);
    if (onClose) onClose();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm mb-6" id="rfq-form-outer">
      <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 mb-2" id="rfq-title">
        <ClipboardCheck className="text-orange-600" size={18} />
        {t.rfqTitle}
      </h2>
      <p className="text-xs text-slate-500 mb-5">{t.rfqDesc}</p>

      <form onSubmit={handleSubmit} className="space-y-4" id="form-rfq">
        <div className="space-y-3" id="rfq-rows-container">
          {rfqItems.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 relative group"
              id={`rfq-row-${idx}`}
            >
              {rfqItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="absolute top-2 right-2 left-auto text-slate-400 hover:text-red-500 transition-colors p-1"
                  title={lang === 'fa' ? 'حذف ردیف' : 'Remove Row'}
                  id={`btn-remove-rfq-row-${idx}`}
                >
                  <Trash2 size={14} />
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3" id={`rfq-grid-row-${idx}`}>
                {/* Part Name / OEM code */}
                <div className="sm:col-span-5" id={`rfq-col-name-${idx}`}>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {lang === 'fa' ? 'کد فنی یا نام قطعه *' : 'Part Code or Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500"
                    placeholder="e.g. 58101-2SA10 or Front Gasket"
                    value={item.oemOrName}
                    onChange={(e) => handleChangeItem(idx, 'oemOrName', e.target.value)}
                    id={`input-rfq-oem-${idx}`}
                  />
                </div>

                {/* Expected Quantity */}
                <div className="sm:col-span-2" id={`rfq-col-qty-${idx}`}>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {lang === 'fa' ? 'تعداد درخواستی' : 'Qty'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-center focus:outline-none focus:ring-1 focus:ring-orange-500"
                    value={item.quantity}
                    onChange={(e) => handleChangeItem(idx, 'quantity', parseInt(e.target.value) || 1)}
                    id={`input-rfq-qty-${idx}`}
                  />
                </div>

                {/* Car Model */}
                <div className="sm:col-span-5" id={`rfq-col-model-${idx}`}>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    {lang === 'fa' ? 'مدل خودروی هدف (سازگاری)' : 'Target Car Model'}
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500"
                    placeholder="e.g. Hyundai Santa Fe 2017"
                    value={item.carModel}
                    onChange={(e) => handleChangeItem(idx, 'carModel', e.target.value)}
                    id={`input-rfq-model-${idx}`}
                  />
                </div>
              </div>

              {/* Note Description */}
              <div id={`rfq-col-note-${idx}`}>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  {lang === 'fa' ? 'توضیحات فنی یا الزامات برند' : 'Technical Notes or Brand Preference'}
                </label>
                <input
                  type="text"
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                  placeholder={lang === 'fa' ? 'مثال: برند جنیون کره جنوبی با ضمانت اصالت کالا' : 'e.g. Only genuine Korean brand'}
                  value={item.description}
                  onChange={(e) => handleChangeItem(idx, 'description', e.target.value)}
                  id={`input-rfq-desc-${idx}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center pt-2" id="rfq-form-buttons">
          <button
            type="button"
            onClick={handleAddItem}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1 transition-colors cursor-pointer"
            id="btn-rfq-add-row"
          >
            <Plus size={14} />
            {lang === 'fa' ? 'افزودن ردیف قطعه جدید' : 'Add Another Part'}
          </button>

          <button
            type="submit"
            className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm hover:shadow"
            id="btn-rfq-submit"
          >
            <Send size={13} />
            {t.rfqSubmit}
          </button>
        </div>
      </form>
    </div>
  );
}
