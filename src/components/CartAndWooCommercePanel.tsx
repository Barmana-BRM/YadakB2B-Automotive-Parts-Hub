/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OrderItem, CustomerTier, Part } from '../types';
import { translations } from '../data/translations';
import { 
  ShoppingBag, 
  Trash2, 
  Database, 
  Download, 
  Upload, 
  CheckCircle2, 
  RefreshCw, 
  FileText, 
  FileDown, 
  FileUp,
  Workflow,
  Plus,
  Minus,
  AlertTriangle
} from 'lucide-react';

interface CartAndWooCommercePanelProps {
  lang: 'fa' | 'en';
  cartItems: OrderItem[];
  tier: CustomerTier;
  parts: Part[];
  onUpdateQty: (partId: string, quantity: number) => void;
  onRemoveItem: (partId: string) => void;
  onCheckout: (customNotes?: string, paymentMethod?: 'online' | 'offline', receipt?: string, bank?: string) => void;
  onImportParts: (importedParts: Part[]) => void;
}

export default function CartAndWooCommercePanel({
  lang,
  cartItems,
  tier,
  parts,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onImportParts,
}: CartAndWooCommercePanelProps) {
  const t = translations[lang];
  const isRtl = lang === 'fa';

  // Checkout and integration states
  const [shippingMethod, setShippingMethod] = useState<'express' | 'freight' | 'pickup'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'offline'>('online');
  const [offlineReceipt, setOfflineReceipt] = useState('');
  const [offlineBank, setOfflineBank] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [importText, setImportText] = useState('');
  const [importFormat, setImportFormat] = useState<'json' | 'csv'>('json');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncLogs, setSyncLogs] = useState<{ id: string; msgFa: string; msgEn: string; type: 'success' | 'info' | 'error' }[]>([
    { id: '1', msgFa: 'هسته وردپرس با موفقیت لود شد.', msgEn: 'WordPress core engine booted successfully.', type: 'success' },
    { id: '2', msgFa: 'ماژول همگام‌سازی ووکامرس فعال است.', msgEn: 'WooCommerce rest sync layer online.', type: 'info' }
  ]);

  const addSyncLog = (msgFa: string, msgEn: string, type: 'success' | 'info' | 'error' = 'info') => {
    setSyncLogs(prev => [
      { id: Date.now().toString(), msgFa, msgEn, type },
      ...prev
    ]);
  };

  const formatPrice = (num: number) => {
    if (lang === 'fa') {
      return num.toLocaleString('fa-IR') + ' ' + t.unit;
    }
    return num.toLocaleString() + ' ' + t.unit;
  };

  const baseSum = cartItems.reduce((acc, item) => acc + item.part.basePriceIrt * item.quantity, 0);
  const finalSum = cartItems.reduce((acc, item) => acc + item.finalUnitPrice * item.quantity, 0);
  const totalSavings = baseSum - finalSum;

  // Manual Trigger WooCommerce & Sepidar Sync
  const handleWcSync = async () => {
    setIsSyncing(true);
    addSyncLog(
      'در حال برقراری ارتباط با وب‌سرویس REST API ووکامرس...',
      'Connecting with WooCommerce REST API endpoints...',
      'info'
    );
    try {
      const response = await fetch('/api/sepidar/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'sync_all', productsCount: parts.length })
      });
      const data = await response.json();
      if (data.success && data.logs) {
        data.logs.forEach((log: any) => {
          addSyncLog(log.log_fa, log.log_en, 'success');
        });
        addSyncLog(
          `اتصال با موفقیت همگام‌سازی شد. توکن همگام‌سازی: ${data.sync_token}`,
          `Sync completed. Token reference: ${data.sync_token}`,
          'success'
        );
      } else {
        throw new Error('No logs returned from API');
      }
    } catch (err: any) {
      addSyncLog(
        `خطا در اتصال به وب‌سرویس: ${err.message}`,
        `Connection error to web service: ${err.message}`,
        'error'
      );
    } finally {
      setIsSyncing(false);
    }
  };

  // WooCommerce Exporter Modules
  const exportWooCommerceJson = () => {
    // Generate standard WooCommerce Product JSON Format
    const wcProducts = parts.map(p => ({
      id: parseInt(p.id.replace(/\D/g, '')) || Math.floor(Math.random() * 100000),
      name: p.nameEn,
      name_fa: p.nameFa,
      type: "simple",
      status: "publish",
      sku: p.oemNumber,
      price: p.basePriceIrt.toString(),
      regular_price: p.basePriceIrt.toString(),
      stock_quantity: p.stockLevel,
      manage_stock: true,
      categories: [
        { name: p.categoryEn, name_fa: p.categoryFa }
      ],
      meta_data: [
        { key: "_oem_number", value: p.oemNumber },
        { key: "_alt_oem_numbers", value: p.altOemNumbers },
        { key: "_compatible_cars_fa", value: p.compatibleCarsFa },
        { key: "_compatible_cars_en", value: p.compatibleCarsEn },
        { key: "_brand_fa", value: p.brandFa },
        { key: "_brand_en", value: p.brandEn },
        { key: "_origin_fa", value: p.originFa },
        { key: "_origin_en", value: p.originEn }
      ],
      images: [
        { src: p.image }
      ]
    }));

    const blob = new Blob([JSON.stringify(wcProducts, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `woocommerce-products-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addSyncLog('فایل JSON محصولات با ساختار استاندارد WooCommerce با موفقیت دانلود شد.', 'WooCommerce standard products JSON schema downloaded.', 'success');
  };

  const exportWooCommerceCsv = () => {
    // Generate standard WooCommerce CSV columns
    const headers = [
      'ID', 'Type', 'SKU', 'Name', 'Published', 'Is featured?', 'Visibility in catalog',
      'Short description', 'Description', 'In stock?', 'Stock', 'Regular price', 'Categories', 'Images',
      'Meta: _brand_en', 'Meta: _brand_fa', 'Meta: _origin_en', 'Meta: _origin_fa', 'Meta: _compatible_cars'
    ];

    const rows = parts.map(p => [
      p.id.replace(/\D/g, '') || '',
      'simple',
      `"${p.oemNumber}"`,
      `"${p.nameEn} | ${p.nameFa}"`,
      '1', '0', 'visible',
      `"${p.brandEn} - Code: ${p.oemNumber}"`,
      `"${p.nameFa} ساخت ${p.originFa}"`,
      p.stockLevel > 0 ? '1' : '0',
      p.stockLevel.toString(),
      p.basePriceIrt.toString(),
      `"${p.categoryEn}"`,
      `"${p.image}"`,
      `"${p.brandEn}"`,
      `"${p.brandFa}"`,
      `"${p.originEn}"`,
      `"${p.originFa}"`,
      `"${p.compatibleCarsEn.join(', ')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `woocommerce-products-catalog-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addSyncLog('فایل CSV کاتالوگ با هدرهای ووکامرس دانلود گردید.', 'WooCommerce standard catalog CSV generated and downloaded.', 'success');
  };

  const exportActiveOrderWcJson = () => {
    if (cartItems.length === 0) return;
    const wcOrder = {
      payment_method: "b2b_credit_line",
      payment_method_title: "B2B Credit & Sepidar Accounting Sync",
      set_paid: false,
      billing: {
        first_name: "Premium Garage",
        last_name: "Partner",
        address_1: "YadakB2B Wholesale Hub",
        country: "IR"
      },
      line_items: cartItems.map(item => ({
        product_id: parseInt(item.part.id.replace(/\D/g, '')) || Math.floor(Math.random() * 100000),
        sku: item.part.oemNumber,
        name: item.part.nameEn,
        quantity: item.quantity,
        price: item.finalUnitPrice.toString(),
        total: (item.finalUnitPrice * item.quantity).toString(),
        meta_data: [
          { key: "_sepidar_sync_target", value: "active_erp" }
        ]
      })),
      meta_data: [
        { key: "_shipping_method_selected", value: shippingMethod },
        { key: "_b2b_customer_tier", value: tier },
        { key: "_sepidar_account_debt", value: "outstanding" },
        { key: "_custom_order_note", value: orderNote }
      ]
    };

    const blob = new Blob([JSON.stringify(wcOrder, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `woocommerce-draft-order-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addSyncLog('فایل JSON فاکتور پیش‌نویس (ووکامرس) صادر شد.', 'WooCommerce structured Draft Order JSON exported successfully.', 'success');
  };

  // WooCommerce Catalog Importer Module
  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importText.trim()) return;

    try {
      if (importFormat === 'json') {
        const parsed = JSON.parse(importText);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const mappedParts: Part[] = list.map((item: any, idx: number) => {
          return {
            id: item.id?.toString() || 'imp_' + (Date.now() + idx),
            nameFa: item.name_fa || item.name || 'قطعه وارداتی جدید',
            nameEn: item.name || 'Imported Part',
            oemNumber: item.sku || item.oemNumber || ('OEM-' + Math.floor(Math.random() * 90000)),
            altOemNumbers: item.altOemNumbers || [],
            brandFa: item.brand_fa || 'وارداتی',
            brandEn: item.brand || 'Imported',
            categoryFa: item.category_fa || 'قطعات موتوری',
            categoryEn: item.category || 'Engine Parts',
            compatibleCarsFa: item.compatibleCarsFa || ['انواع خودروها'],
            compatibleCarsEn: item.compatibleCarsEn || ['All models'],
            basePriceIrt: Number(item.price || item.regular_price) || 250000,
            stockLevel: Number(item.stock_quantity || item.stock) || 20,
            originFa: item.origin_fa || 'کره جنوبی',
            originEn: item.origin || 'South Korea',
            image: item.image || item.images?.[0]?.src || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=200'
          };
        });

        onImportParts(mappedParts);
        addSyncLog(
          `تعداد ${mappedParts.length} کالا از ساختار استاندارد JSON ووکامرس وارد سیستم شد.`,
          `Successfully imported ${mappedParts.length} products from WooCommerce JSON payload.`,
          'success'
        );
        setImportText('');
      } else {
        // Parse CSV lines simply
        const lines = importText.split('\n');
        const listParts: Part[] = [];
        // simple csv parser (comma-split skipping first line headers if match ID)
        lines.forEach((line, index) => {
          if (index === 0 && line.toLowerCase().includes('sku')) return; // skip header
          const cols = line.split(',').map(s => s.replace(/^"|"$/g, '').trim());
          if (cols.length >= 4) {
            listParts.push({
              id: 'csv_' + (Date.now() + index),
              nameFa: cols[3] || 'قطعه وارداتی CSV',
              nameEn: cols[3] || 'Imported CSV Part',
              oemNumber: cols[2] || 'OEM-' + Math.floor(Math.random() * 90000),
              altOemNumbers: [],
              brandFa: cols[14] || 'وارداتی',
              brandEn: cols[14] || 'Imported',
              categoryFa: cols[12] || 'سیستم انتقال قدرت',
              categoryEn: cols[12] || 'Powertrain',
              compatibleCarsFa: ['سواری'],
              compatibleCarsEn: ['Passenger cars'],
              basePriceIrt: Number(cols[11]) || 350000,
              stockLevel: Number(cols[10]) || 15,
              originFa: 'آلمان',
              originEn: 'Germany',
              image: cols[13] || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=200'
            });
          }
        });

        if (listParts.length > 0) {
          onImportParts(listParts);
          addSyncLog(
            `تعداد ${listParts.length} قطعه با هدرهای استاندارد CSV ووکامرس ثبت گردید.`,
            `Successfully imported ${listParts.length} spare parts from WooCommerce CSV mapping.`,
            'success'
          );
          setImportText('');
        } else {
          addSyncLog('قالب CSV معتبر نبود یا ردیفی یافت نشد.', 'Invalid CSV format or no parseable lines found.', 'error');
        }
      }
    } catch (e: any) {
      addSyncLog(`خطا در تجزیه اطلاعات: ${e.message}`, `Import parsing error: ${e.message}`, 'error');
    }
  };

  const handleFinalCheckout = async () => {
    addSyncLog(
      'در حال ثبت پیش‌نویس سفارش در هسته ووکامرس...',
      'Submitting draft order to WooCommerce REST API engine...',
      'info'
    );
    try {
      const payload = {
        payment_method: paymentMethod === 'offline' ? "offline_bank_transfer" : "b2b_credit_line",
        total: finalSum,
        shipping_method: shippingMethod,
        line_items: cartItems.map(item => ({
          product_id: parseInt(item.part.id.replace(/\D/g, '')) || 99,
          sku: item.part.oemNumber,
          quantity: item.quantity,
          price: item.finalUnitPrice
        })),
        meta_data: [
          { key: "_custom_order_note", value: orderNote },
          { key: "_b2b_customer_tier", value: tier },
          { key: "_offline_receipt", value: offlineReceipt },
          { key: "_offline_bank", value: offlineBank }
        ]
      };
      
      const response = await fetch('/api/wc/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (data.success) {
        addSyncLog(
          `سفارش با موفقیت در جدول ووکامرس ثبت شد (شماره سفارش: ${data.wc_order_id}). حواله خروجی سپیدار: ${data.sepidar_invoice_no}`,
          `Order committed to WooCommerce (ID: ${data.wc_order_id}). Sepidar ERP Invoice: ${data.sepidar_invoice_no}`,
          'success'
        );
        // Pass to parent callback
        onCheckout(
          orderNote ? `${orderNote} [WooCommerce Ref: ${data.wc_order_id}]` : `[WooCommerce Ref: ${data.wc_order_id}]`,
          paymentMethod,
          offlineReceipt,
          offlineBank
        );
        setOrderNote('');
        setOfflineReceipt('');
        setOfflineBank('');
      } else {
        throw new Error('API reported failure');
      }
    } catch (err: any) {
      addSyncLog(
        `خطا در ثبت سفارش آنلاین: ${err.message}`,
        `Online booking error: ${err.message}`,
        'error'
      );
      // Fallback checkout anyway
      onCheckout(orderNote || undefined, paymentMethod, offlineReceipt, offlineBank);
      setOrderNote('');
      setOfflineReceipt('');
      setOfflineBank('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="cart-woocommerce-container">
      {/* Visual B2B Header for Cart Tab */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden" id="cart-banner">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div className="space-y-1">
            <h2 className="text-base sm:text-xl font-black flex items-center gap-2 text-white">
              <ShoppingBag className="shrink-0 animate-bounce" size={24} />
              {isRtl ? 'سبد خرید و درگاه همگام‌سازی ووکامرس' : 'Shopping Cart & WooCommerce Engine'}
            </h2>
            <p className="text-xs text-orange-100">
              {isRtl 
                ? 'مدیریت سفارشات، صدور پیش‌فاکتور رسمی، تغییر سهمیه و خروجی فاکتورها مطابق متادیتا و الگوهای ساختار یافته وردپرس.'
                : 'Manage wholesale carts, generate quotes, and sync metadata according to WordPress architecture.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleWcSync}
              disabled={isSyncing}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-900/40 hover:bg-slate-900/60 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all cursor-pointer border border-white/10"
              id="btn-wc-manual-sync"
            >
              <RefreshCw size={13} className={isSyncing ? 'animate-spin' : ''} />
              <span>{isSyncing ? (isRtl ? 'همگام‌سازی...' : 'Syncing...') : (isRtl ? 'اتصال زنده ووکامرس' : 'Live Sync WooCommerce')}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="cart-main-grid">
        {/* Left column (8 cols): Shopping Cart Items Table & Order Forms */}
        <div className="lg:col-span-8 space-y-6" id="cart-left-col">
          
          {/* Cart items list card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4" id="detailed-cart-card">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingBag size={18} className="text-orange-600" />
                {isRtl ? 'اقلام سبد خرید جاری شما' : 'Your Draft Order Line Items'}
                <span className="bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-lg font-mono text-[10px] font-extrabold">
                  {cartItems.length}
                </span>
              </h3>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-xs space-y-3" id="cart-empty-state">
                <ShoppingBag size={40} className="mx-auto text-slate-200 dark:text-slate-800" />
                <p className="font-extrabold text-slate-600 dark:text-slate-300">{t.emptyCart}</p>
                <p className="max-w-xs mx-auto text-[11px] text-slate-400">
                  {isRtl 
                    ? 'برای خرید محصولات ابتدا به زبانه کاتالوگ رفته و اقلام مورد نیاز خود را به سبد خرید اضافه نمایید.'
                    : 'Browse our catalog to select your premium spare parts and complete wholesale bookings.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4" id="cart-filled-state">
                {/* Table for large screens / Responsive card list */}
                <div className="overflow-x-auto" id="cart-table-wrapper">
                  <table className="w-full text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap" id="detailed-cart-table">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-left text-right">
                        <th className="pb-3 font-extrabold">{isRtl ? 'محصول / کد فنی' : 'Product / OEM'}</th>
                        <th className="pb-3 font-extrabold text-center">{isRtl ? 'تعداد درخواستی' : 'Quantity'}</th>
                        <th className="pb-3 font-extrabold text-center">{isRtl ? 'قیمت پایه' : 'Regular Price'}</th>
                        <th className="pb-3 font-extrabold text-center">{isRtl ? 'قیمت همکار' : 'B2B Price'}</th>
                        <th className="pb-3 font-extrabold text-center">{isRtl ? 'مجموع ردیف' : 'Subtotal'}</th>
                        <th className="pb-3 font-extrabold text-center">{isRtl ? 'عملیات' : 'Action'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.part.id} className="border-b border-slate-100 dark:border-slate-800/60 last:border-none hover:bg-slate-50/40 dark:hover:bg-slate-950/20 transition-colors">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={item.part.image} 
                                alt="" 
                                className="w-10 h-10 rounded-lg object-cover bg-slate-50 border border-slate-100 dark:border-slate-850 shrink-0" 
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <p className="font-extrabold text-slate-900 dark:text-white max-w-[150px] truncate">
                                  {isRtl ? item.part.nameFa : item.part.nameEn}
                                </p>
                                <p className="text-[10px] font-mono font-bold text-slate-400 mt-0.5">
                                  {item.part.oemNumber} • {isRtl ? item.part.brandFa : item.part.brandEn}
                                </p>
                              </div>
                            </div>
                          </td>
                          
                          <td className="py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => onUpdateQty(item.part.id, Math.max(1, item.quantity - 1))}
                                className="p-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer"
                                id={`btn-dec-qty-${item.part.id}`}
                              >
                                <Minus size={11} />
                              </button>
                              <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => onUpdateQty(item.part.id, parseInt(e.target.value) || 1)}
                                className="w-12 px-1 py-1 text-center font-bold text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none dark:text-white"
                                id={`input-detailed-qty-${item.part.id}`}
                              />
                              <button
                                onClick={() => onUpdateQty(item.part.id, item.quantity + 1)}
                                className="p-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 transition-colors cursor-pointer"
                                id={`btn-inc-qty-${item.part.id}`}
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                          </td>

                          <td className="py-4 text-center font-semibold text-slate-400 font-mono">
                            {formatPrice(item.part.basePriceIrt)}
                          </td>

                          <td className="py-4 text-center font-extrabold text-orange-600 font-mono">
                            {formatPrice(item.finalUnitPrice)}
                          </td>

                          <td className="py-4 text-center font-black text-slate-900 dark:text-white font-mono">
                            {formatPrice(item.finalUnitPrice * item.quantity)}
                          </td>

                          <td className="py-4 text-center">
                            <button
                              onClick={() => onRemoveItem(item.part.id)}
                              className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/25 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                              title={isRtl ? 'حذف ردیف' : 'Remove row'}
                              id={`btn-remove-detailed-${item.part.id}`}
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Additional Checkout parameters for ERP and WooCommerce matching */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4" id="checkout-extended-parameters">
                  <h4 className="text-xs font-black text-slate-800 dark:text-white flex items-center gap-1.5">
                    <Workflow size={15} className="text-orange-600" />
                    {isRtl ? 'اطلاعات تکمیلی جهت ثبت فاکتور سپیدار و ووکامرس' : 'Invoice & WooCommerce Delivery Metadata'}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-500 mb-1.5">{isRtl ? 'روش ارسال مرسوله' : 'Shipping Method'}</label>
                      <select
                        value={shippingMethod}
                        onChange={(e) => setShippingMethod(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold dark:text-white cursor-pointer"
                      >
                        <option value="express">{isRtl ? 'پیک اکسپرس (ویژه تهران و حومه)' : 'Express Courier (Tehran Only)'}</option>
                        <option value="freight">{isRtl ? 'ارسال باربری عمومی (شهرستان)' : 'Freight / Truck Transport'}</option>
                        <option value="pickup">{isRtl ? 'تحویل حضوری از انبار مرکزی تهران' : 'Self Pickup from Warehouse'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-500 mb-1.5">{isRtl ? 'نحوه پرداخت فاکتور' : 'Payment Method'}</label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as 'online' | 'offline')}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold dark:text-white cursor-pointer"
                      >
                        <option value="online">{isRtl ? 'پرداخت آنلاین مستقیم (تأیید خودکار)' : 'Direct Online Gateway (Instant)'}</option>
                        <option value="offline">{isRtl ? 'واریز آفلاین / فیش بانکی (در انتظار تأیید)' : 'Offline Bank Transfer (Needs Verification)'}</option>
                      </select>
                    </div>

                    {paymentMethod === 'offline' && (
                      <div className="bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/10 dark:border-orange-500/20 rounded-2xl p-4 text-xs space-y-2 animate-fade-in md:col-span-2" id="offline-details-container">
                        <p className="font-extrabold text-orange-650 dark:text-orange-400">
                          {isRtl ? 'حساب بانکی مقصد جهت انتقال وجه:' : 'Destination Bank Account Details:'}
                        </p>
                        <p className="font-semibold text-slate-600 dark:text-slate-300">
                          {isRtl ? 'شماره کارت: ۵۰۲۲-۲۹۱۰-۱۲۳۴-۵۶۷۸ (بانک پاسارگاد - بنام شرکت قطعات یدک B2B)' : 'Card No: 5022-2910-1234-5678 (Pasargad Bank - Yadak B2B)'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                          <div>
                            <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'شماره فیش یا کد رهگیری پرداخت فیش' : 'Reference Number / Receipt No.'}</label>
                            <input
                              type="text"
                              required
                              placeholder="12345678"
                              value={offlineReceipt}
                              onChange={(e) => setOfflineReceipt(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl focus:outline-none font-mono font-bold dark:text-white"
                              id="input-offline-receipt"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'نام بانک صادرکننده کارت مبدأ' : 'Originating Card Issuer Bank'}</label>
                            <input
                              type="text"
                              placeholder={isRtl ? 'مثال: بانک ملی' : 'e.g., Melli Bank'}
                              value={offlineBank}
                              onChange={(e) => setOfflineBank(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-xl focus:outline-none font-semibold dark:text-white"
                              id="input-offline-bank"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="md:col-span-2">
                      <label className="block font-bold text-slate-500 mb-1.5">{isRtl ? 'توضیحات و یادداشت سفارش (ارسال به سپیدار)' : 'Order Notes (Syncs with Sepidar)'}</label>
                      <input
                        type="text"
                        placeholder={isRtl ? 'مثال: لطفا در بسته‌بندی پلمپ اصلی ارسال شود.' : 'E.g., Urgent delivery requested.'}
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                      />
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* WooCommerce Dynamic XML / JSON & CSV Catalog Importer */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4" id="wc-importer-box">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <FileDown size={18} className="text-orange-600 animate-pulse" />
                {isRtl ? 'درون‌ریز فایل کاتالوگ استاندارد ووکامرس (CSV / JSON)' : 'WooCommerce Standard Catalog Importer'}
              </h3>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              {isRtl 
                ? 'با کپی کردن ساختار محصولات در کادر زیر، می‌توانید اطلاعات کاتالوگ قطعات یدکی را به طور دسته‌جمعی بروزرسانی کرده یا قطعات جدید وارد کنید.'
                : 'Import or update multiple catalog products by pasting a standard WooCommerce JSON array or a CSV payload with proper headers.'}
            </p>

            <form onSubmit={handleImport} className="space-y-3" id="importer-form">
              <div className="flex items-center gap-3 text-xs" id="import-selectors">
                <label className="font-bold text-slate-500">{isRtl ? 'قالب سند:' : 'File Format:'}</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setImportFormat('json')}
                    className={`px-3 py-1 rounded-lg font-bold border transition-all cursor-pointer ${
                      importFormat === 'json' 
                        ? 'bg-orange-600 border-orange-600 text-white' 
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    JSON Schema
                  </button>
                  <button
                    type="button"
                    onClick={() => setImportFormat('csv')}
                    className={`px-3 py-1 rounded-lg font-bold border transition-all cursor-pointer ${
                      importFormat === 'csv' 
                        ? 'bg-orange-600 border-orange-600 text-white' 
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    WooCommerce CSV
                  </button>
                </div>
              </div>

              <div>
                <textarea
                  rows={4}
                  placeholder={
                    importFormat === 'json'
                      ? `[\n  {\n    "name": "Brake Pad",\n    "name_fa": "لنت ترمز عقب هیوندای",\n    "sku": "58101-2S123",\n    "price": 450000,\n    "stock_quantity": 25\n  }\n]`
                      : `ID,Type,SKU,Name,Published,Is featured?,Visibility in catalog,Short description,Description,In stock?,Stock,Regular price,Categories,Images\n101,simple,58101-2S123,"Rear Brake Pad",1,0,visible,"Genuine Pad","لنت ترمز جلو اصل",1,25,450000,"Braking System",""`
                  }
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  className="w-full p-3 font-mono text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 dark:text-white"
                  id="textarea-import-raw"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                id="btn-trigger-import"
              >
                <FileUp size={14} />
                {isRtl ? 'پردازش نهایی و بارگذاری اقلام به کاتالوگ' : 'Parse & Populate to Database Catalog'}
              </button>
            </form>
          </div>

        </div>

        {/* Right column (4 cols): Order Summary, Checkout details & WordPress/WooCommerce Integrator */}
        <div className="lg:col-span-4 space-y-6" id="cart-right-col">
          
          {/* Order pricing summary */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4" id="detailed-cart-summary">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Database size={16} className="text-orange-600" />
              {isRtl ? 'خلاصه حساب و صدور فاکتور' : 'Subtotal & Pricing Terms'}
            </h3>

            <div className="space-y-3 text-xs" id="detailed-summary-pricing-rows">
              <div className="flex justify-between" id="det-base-sum">
                <span className="text-slate-500 font-bold">{isRtl ? 'مجموع ناخالص فاکتور' : 'Gross Amount'}</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-200 font-mono">{formatPrice(baseSum)}</span>
              </div>

              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold" id="det-savings">
                  <span>{t.discountAmount}</span>
                  <span className="font-mono">-{formatPrice(totalSavings)}</span>
                </div>
              )}

              <div className="flex justify-between" id="det-tax">
                <span className="text-slate-500 font-bold">{isRtl ? 'مالیات بر ارزش افزوده و سود عوارض' : 'VAT & Tax line (included)'}</span>
                <span className="font-extrabold text-slate-400 font-mono">٪۰</span>
              </div>

              <div className="flex justify-between" id="det-shipping">
                <span className="text-slate-500 font-bold">{isRtl ? 'هزینه ترابری مرسوله' : 'Shipping Charges'}</span>
                <span className="font-bold text-emerald-600">
                  {shippingMethod === 'pickup' 
                    ? (isRtl ? 'رایگان (حضوری)' : 'Free (Pickup)') 
                    : (isRtl ? 'پس‌کرایه باربری' : 'Pay on Delivery')}
                </span>
              </div>

              <div className="h-px bg-slate-200 dark:bg-slate-800 my-3"></div>

              <div className="flex justify-between items-end" id="det-final-payable">
                <span className="font-black text-slate-900 dark:text-white text-xs">{t.sumTotal}</span>
                <span className="font-black text-xl text-orange-600 font-mono">{formatPrice(finalSum)}</span>
              </div>
            </div>

            {cartItems.length > 0 ? (
              <button
                onClick={handleFinalCheckout}
                className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md hover:shadow-lg hover:scale-102 active:scale-98"
                id="btn-detailed-checkout-submit"
              >
                <CheckCircle2 size={15} />
                {t.checkout}
              </button>
            ) : (
              <button
                disabled
                className="w-full py-3 bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-not-allowed"
              >
                {isRtl ? 'سبد خرید خالی است' : 'Cart is Empty'}
              </button>
            )}
          </div>

          {/* WordPress & WooCommerce Schema Matching Card */}
          <div className="bg-slate-900 text-slate-100 rounded-3xl p-5 border border-slate-800 shadow-xl space-y-4" id="wc-schema-matching-card">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <div className="p-1.5 bg-orange-600/20 text-orange-500 rounded-lg shrink-0">
                <Workflow size={16} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">{isRtl ? 'هسته یکپارچه وردپرس و ووکامرس' : 'WordPress & WC Core Engine'}</h4>
                <p className="text-[10px] text-slate-500">B2B Core System Synced with WooCommerce v8.9.x</p>
              </div>
            </div>

            {/* Simulated Live Database Mapping */}
            <div className="space-y-3" id="db-mapping-info">
              <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                {isRtl 
                  ? 'این پلتفرم اطلاعات را با قالب‌بندی رابط بومی وردپرس و ووکامرس تطبیق داده است. کوئری‌ها بر روی جداول استاندارد وردپرس نقشه‌نگاری شده‌اند:'
                  : 'The current B2B portal is optimized to match standard WordPress core schema natively. Mapping details:'}
              </p>

              <div className="space-y-2 text-[10px] font-mono" id="schema-badges">
                <div className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="text-orange-400 font-extrabold">wp_posts</span>
                  <span className="text-slate-400">{isRtl ? 'جدول محصولات فعال' : 'Catalog Core products'}</span>
                </div>
                <div className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="text-orange-400 font-extrabold">wp_postmeta</span>
                  <span className="text-slate-400">{isRtl ? 'متادیتا (کد فنی، برند، انبار)' : '_sku, _price, metadata'}</span>
                </div>
                <div className="flex justify-between items-center bg-slate-950 p-2 rounded-lg border border-slate-800/60">
                  <span className="text-orange-400 font-extrabold">wp_woocommerce_order_items</span>
                  <span className="text-slate-400">{isRtl ? 'جزئیات فاکتور و سابقه خرید' : 'Cart line items mapping'}</span>
                </div>
              </div>
            </div>

            {/* Export buttons block */}
            <div className="space-y-2 pt-2 border-t border-slate-800" id="wc-export-actions">
              <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{isRtl ? 'خروجی داده‌ها به قالب‌های استاندارد' : 'Data Export Suite (CSV & JSON)'}</h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]" id="export-btns-grid">
                <button
                  onClick={exportWooCommerceCsv}
                  className="flex items-center justify-center gap-1.5 p-2 bg-slate-800 hover:bg-slate-750 text-white font-extrabold rounded-xl border border-slate-700 transition-colors cursor-pointer text-center"
                  title={isRtl ? 'دانلود کل کاتالوگ با ساختار ستون‌های ووکامرس برای درون‌ریزی راحت' : 'Download products catalog as CSV'}
                >
                  <FileText size={12} className="text-orange-500" />
                  <span>{isRtl ? 'خروجی کاتالوگ CSV' : 'Export Catalog CSV'}</span>
                </button>

                <button
                  onClick={exportWooCommerceJson}
                  className="flex items-center justify-center gap-1.5 p-2 bg-slate-800 hover:bg-slate-750 text-white font-extrabold rounded-xl border border-slate-700 transition-colors cursor-pointer text-center"
                  title={isRtl ? 'دانلود فایل جیسون منطبق با API محصولات ووکامرس' : 'Download products catalog as WooCommerce JSON'}
                >
                  <Download size={12} className="text-orange-500" />
                  <span>{isRtl ? 'خروجی محصولات JSON' : 'Export WC Products'}</span>
                </button>
              </div>

              {cartItems.length > 0 && (
                <button
                  onClick={exportActiveOrderWcJson}
                  className="w-full flex items-center justify-center gap-1.5 p-2 bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 font-black rounded-xl border border-orange-500/30 transition-all cursor-pointer text-[11px]"
                  title={isRtl ? 'دانلود فاکتور سبد خرید جاری به عنوان سفارش پیش‌نویس ووکامرس' : 'Export Cart items as WC Order'}
                >
                  <FileDown size={13} />
                  <span>{isRtl ? 'صدور سفارش جاری به JSON ووکامرس' : 'Export Active Cart to Order JSON'}</span>
                </button>
              )}
            </div>

            {/* Live Synchronizer logs widget */}
            <div className="space-y-2 pt-2 border-t border-slate-800" id="sync-logger-wrapper">
              <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{isRtl ? 'لاگ زنده اتصال به وب‌سرویس ووکامرس' : 'WooCommerce REST Live Connection Log'}</h5>
              
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[9px] h-28 overflow-y-auto space-y-1.5 text-left text-right" id="sync-mini-logs">
                {syncLogs.map(log => (
                  <div key={log.id} className="leading-relaxed border-b border-slate-900 pb-1 last:border-none">
                    <span className={`font-bold inline-block mr-1 ml-1 ${
                      log.type === 'success' ? 'text-emerald-500' : log.type === 'error' ? 'text-rose-500' : 'text-orange-400'
                    }`}>
                      [{log.type.toUpperCase()}]
                    </span>
                    <span className="text-slate-300">
                      {isRtl ? log.msgFa : log.msgEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
