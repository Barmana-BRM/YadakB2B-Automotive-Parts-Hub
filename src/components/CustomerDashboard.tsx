/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CustomerTier, Order, Rfq } from '../types';
import { translations } from '../data/translations';
import { 
  Building, 
  Calendar, 
  FileCheck, 
  Download, 
  Clock, 
  Database, 
  Eye, 
  ChevronRight, 
  DollarSign, 
  CreditCard,
  UserCheck,
  TrendingUp,
  FileText,
  Percent,
  ShoppingCart,
  CheckCircle2,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

interface CustomerDashboardProps {
  lang: 'fa' | 'en';
  tier: CustomerTier;
  orders: Order[];
  rfqs: Rfq[];
  creditLimit: number;
  balance: number;
  onAddToCart: (part: any, quantity: number) => void;
  parts: any[];
  theme?: 'light' | 'dark';
}

export default function CustomerDashboard({
  lang,
  tier,
  orders,
  rfqs,
  creditLimit,
  balance,
  onAddToCart,
  parts,
  theme = 'light',
}: CustomerDashboardProps) {
  const t = translations[lang];
  const isRtl = lang === 'fa';

  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState<string | null>(null);

  const handleExportCSV = () => {
    const headers = isRtl 
      ? ['شناسه سفارش', 'تاریخ ثبت فاکتور', 'مبلغ کل فاکتور (تومان)', 'وضعیت سپیدار', 'شناسه فاکتور سپیدار']
      : ['Order ID', 'Date', 'Total Price (Toman)', 'Sepidar Status', 'Sepidar Invoice ID'];

    const rows = orders.map(order => [
      order.id,
      order.date,
      order.totalPrice,
      order.sepidarSyncStatus === 'SYNCED' ? (isRtl ? 'همگام سپیدار' : 'Synced') : (isRtl ? 'در صف ارسال' : 'Queueing'),
      order.sepidarInvoiceId || ''
    ]);

    // Add BOM for proper Farsi rendering in Excel CSV
    const csvContent = "\uFEFF" + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `YadakB2B-Orders-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatPrice = (num: number) => {
    if (isRtl) {
      return num.toLocaleString('fa-IR') + ' ' + t.unit;
    }
    return num.toLocaleString() + ' ' + t.unit;
  };

  const clientName = isRtl ? 'تعمیرگاه تخصصی کارنو (تهران)' : 'Karno Auto Center (Tehran Branch)';
  const customerCode = 'SEP-99402-B2B';
  const remainingCredit = creditLimit - balance;
  const debtPercentage = Math.round((balance / creditLimit) * 100);

  // Calculate total purchase amount
  const totalPurchaseSum = orders.reduce((sum, o) => sum + o.totalPrice, 0);

  // Prepare data for the Bar Chart (chronological: oldest to newest)
  const purchaseData = [...orders]
    .reverse()
    .map(o => ({
      date: o.date,
      amount: o.totalPrice,
      id: o.id,
      invoiceId: o.sepidarInvoiceId || '',
      itemsCount: o.items.reduce((sum, item) => sum + item.quantity, 0)
    }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'APPROVED': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'PREPARING': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'SHIPPED': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getSepidarSyncBadge = (status: string) => {
    switch (status) {
      case 'SYNCED':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
            <Database size={11} />
            {isRtl ? 'همگام سپیدار' : 'ERP Synced'}
          </span>
        );
      case 'FAILED':
        return (
          <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded animate-pulse">
            <Database size={11} />
            {isRtl ? 'خطای سپیدار' : 'Sync Error'}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
            <Clock size={11} />
            {isRtl ? 'در صف ارسال' : 'Queueing'}
          </span>
        );
    }
  };

  const handleAddRfqQuoteToCart = (rfq: Rfq, itemOem: string, qty: number, price: number) => {
    const matchedPart = parts.find(p => p.oemNumber === itemOem || p.altOemNumbers.includes(itemOem));
    if (matchedPart) {
      onAddToCart(matchedPart, qty);
    } else {
      // Mock part injection for custom order
      const mockCustomPart = {
        id: 'mock-custom-' + Math.random(),
        nameFa: `قطعه سفارشی استعلام شده (${itemOem})`,
        nameEn: `RFQ Custom Part (${itemOem})`,
        oemNumber: itemOem,
        altOemNumbers: [],
        brandFa: 'تأییدیه سفارشی B2B',
        brandEn: 'B2B Certified',
        categoryFa: 'استعلام قیمت',
        categoryEn: 'RFQ Item',
        compatibleCarsFa: [],
        compatibleCarsEn: [],
        basePriceIrt: price / 0.75, // Adjust for tier standard base
        stockLevel: qty + 5,
        originFa: 'نامشخص',
        originEn: 'N/A',
        image: ''
      };
      onAddToCart(mockCustomPart, qty);
    }
  };

  const triggerInvoiceDownload = (invoiceId: string) => {
    setDownloadingInvoiceId(invoiceId);
    setTimeout(() => {
      setDownloadingInvoiceId(null);
    }, 2200);
  };

  // Custom Chart Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 text-white border border-slate-700/60 p-4 rounded-2xl shadow-2xl text-xs space-y-2.5 dir-auto backdrop-blur-md">
          <div className="flex items-center justify-between gap-4">
            <span className="font-extrabold text-orange-400 font-mono text-xs">{isRtl ? `سفارش ${data.id}` : `Order ${data.id}`}</span>
            <span className="text-[10px] text-slate-400 font-mono">{data.date}</span>
          </div>
          <div className="h-px bg-slate-800 my-1"></div>
          <p className="font-semibold text-slate-200">
            {isRtl ? 'مبلغ کل فاکتور: ' : 'Total Invoice: '}
            <span className="text-emerald-400 font-extrabold text-sm">{formatPrice(data.amount)}</span>
          </p>
          <p className="text-slate-400 text-[10px] flex items-center gap-1">
            <ShoppingCart size={11} className="text-orange-500" />
            {isRtl ? `تعداد اقلام: ${data.itemsCount.toLocaleString('fa-IR')} عدد` : `Items: ${data.itemsCount} pcs`}
          </p>
          {data.invoiceId && (
            <p className="text-[9px] text-slate-500 font-mono mt-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-800 inline-block">
              {isRtl ? `شناسه سپیدار: ` : `ERP ID: `}{data.invoiceId}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  // Animation Framer-Motion Variants for entry and staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 85,
        damping: 14
      }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-12" 
      id="dashboard-outer"
    >
      {/* Client Profile Header Card */}
      <motion.div 
        variants={cardVariants}
        className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-slate-800" 
        id="dashboard-header-card"
      >
        {/* Glow backdrop decorations */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" id="dashboard-header-glow-1"></div>
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" id="dashboard-header-glow-2"></div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10" id="header-profile-row">
          <div className="flex items-center gap-4" id="profile-left">
            <div className="p-4 bg-slate-800/80 text-orange-500 rounded-2xl border border-slate-700 shadow-inner flex items-center justify-center">
              <Building size={28} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5" id="client-name-row">
                <h3 className="text-base sm:text-lg font-black text-white">{clientName}</h3>
                <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {isRtl ? translations.fa.tierGarage : translations.en.tierGarage}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5 font-mono flex items-center gap-1.5">
                <Database size={12} className="text-slate-500" />
                {isRtl ? 'شناسه یکتای سیستم سپیدار همکار:' : 'Linked Sepidar ERP ID:'} 
                <span className="text-orange-400 font-bold">{customerCode}</span>
              </p>
            </div>
          </div>

          <div className="flex gap-6 self-start md:self-auto bg-slate-800/40 p-4 rounded-2xl border border-slate-800" id="profile-right-stats">
            <div className="text-left text-right" id="profile-stat-orders">
              <p className="text-[10px] text-slate-400 font-extrabold uppercase">{isRtl ? 'تعداد فاکتورهای صادره' : 'Total ERP Invoices'}</p>
              <p className="text-xl font-black text-white mt-0.5 font-mono">{orders.length.toLocaleString(isRtl ? 'fa-IR' : 'en-US')}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" id="divider-profile-stats"></div>
            <div className="text-left text-right" id="profile-stat-rfq">
              <p className="text-[10px] text-slate-400 font-extrabold uppercase">{isRtl ? 'استعلام‌های قیمت فعال' : 'Active RFQ Items'}</p>
              <p className="text-xl font-black text-orange-400 mt-0.5 font-mono">{rfqs.length.toLocaleString(isRtl ? 'fa-IR' : 'en-US')}</p>
            </div>
          </div>
        </div>

        {/* Credit Limit Usage gauge */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-3 relative z-10" id="gauge-container">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs font-bold" id="gauge-label-row">
            <span className="text-slate-300 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
              {isRtl ? 'مجموع بدهی جاری همکار:' : 'Active Debt Balance:'} {formatPrice(balance)}
            </span>
            <span className="text-orange-400 flex items-center gap-1.5 sm:justify-end">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              {isRtl ? 'باقیمانده اعتبار خرید آزاد:' : 'Available Purchasing Credit:'} {formatPrice(remainingCredit)}
            </span>
          </div>
          <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/50" id="gauge-track">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out ${
                debtPercentage > 85 ? 'bg-red-500' : debtPercentage > 50 ? 'bg-amber-500' : 'bg-gradient-to-r from-orange-500 to-amber-500'
              }`}
              style={{ width: `${Math.min(debtPercentage, 100)}%` }}
              id="gauge-fill"
            ></div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-500" id="gauge-help-row">
            <span>
              {isRtl 
                ? `اعتبار مصرف شده: ${debtPercentage.toLocaleString('fa-IR')}٪ از کل سقف مجاز`
                : `Credit Consumed: ${debtPercentage}% of authorized limit`}
            </span>
            <span className="font-mono">{isRtl ? 'سقف مجاز:' : 'Total Limit:'} {formatPrice(creditLimit)}</span>
          </div>
        </div>
      </motion.div>

      {/* Bento Stats Deck with Refined Glassmorphism + Soft Shadow + Scaling Hover UX */}
      <motion.div 
        variants={cardVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4" 
        id="dashboard-stats-deck"
      >
        {/* Card 1: Total Purchasing Volume */}
        <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-orange-500/30 transition-all duration-300 flex items-center gap-3.5 group hover:scale-[1.03] cursor-pointer" id="stat-card-total-volume">
          <div className="p-3 bg-orange-500/10 text-orange-600 rounded-xl group-hover:bg-orange-100/80 transition-colors border border-orange-200/20">
            <DollarSign size={20} />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400">
              {isRtl ? 'حجم کل خریدهای دوره' : 'Total Purchased Volume'}
            </p>
            <p className="text-xs sm:text-sm font-black text-slate-800 mt-1 font-mono">
              {formatPrice(totalPurchaseSum)}
            </p>
          </div>
        </div>

        {/* Card 2: Current Debt */}
        <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-rose-500/30 transition-all duration-300 flex items-center gap-3.5 group hover:scale-[1.03] cursor-pointer" id="stat-card-current-debt">
          <div className="p-3 bg-rose-500/10 text-rose-600 rounded-xl group-hover:bg-rose-100/80 transition-colors border border-rose-200/20">
            <CreditCard size={20} />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400">
              {isRtl ? 'بدهی جاری (تسویه نشده)' : 'Current Unsettled Debt'}
            </p>
            <p className="text-xs sm:text-sm font-black text-rose-600 mt-1 font-mono">
              {formatPrice(balance)}
            </p>
          </div>
        </div>

        {/* Card 3: Free Credit */}
        <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-emerald-500/30 transition-all duration-300 flex items-center gap-3.5 group hover:scale-[1.03] cursor-pointer" id="stat-card-free-credit">
          <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-xl group-hover:bg-emerald-100/80 transition-colors border border-emerald-200/20">
            <UserCheck size={20} />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400">
              {isRtl ? 'باقیمانده اعتبار خرید' : 'Available Credit Line'}
            </p>
            <p className="text-xs sm:text-sm font-black text-emerald-600 mt-1 font-mono">
              {formatPrice(remainingCredit)}
            </p>
          </div>
        </div>

        {/* Card 4: Orders & RFQs */}
        <div className="bg-white/70 backdrop-blur-md border border-slate-200/50 rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-blue-500/30 transition-all duration-300 flex items-center gap-3.5 group hover:scale-[1.03] cursor-pointer" id="stat-card-active-orders">
          <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl group-hover:bg-blue-100/80 transition-colors border border-blue-200/20">
            <FileCheck size={20} />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400">
              {isRtl ? 'تعداد سفارشات و استعلام‌ها' : 'Total Orders & RFQs'}
            </p>
            <p className="text-xs sm:text-sm font-black text-slate-800 mt-1 font-mono">
              {isRtl 
                ? `${(orders.length + rfqs.length).toLocaleString('fa-IR')} مورد`
                : `${orders.length + rfqs.length} items`}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Grid: Charts Row with custom animation entry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-charts-grid">
        {/* Recharts Bar Chart: Recent Purchase History */}
        <motion.div 
          variants={cardVariants}
          className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-5 lg:col-span-8 flex flex-col justify-between shadow-lg shadow-slate-100/50 hover:shadow-xl transition-all duration-300 relative overflow-hidden" 
          id="bar-chart-card"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5" id="bar-chart-card-header">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-orange-600 rounded-full"></span>
                  {isRtl ? 'نمودار تحلیل روند خرید همکار' : 'Purchasing Volume & Trend Analysis'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isRtl ? 'نمودار میله‌ای تاریخچه سفارشات اخیر بر اساس ارزش فاکتورهای سپیدار' : 'Bar chart visualization of invoice totals synced with Sepidar ERP'}
                </p>
              </div>
              
              <div className="text-left text-right bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex items-center gap-3">
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold block uppercase">{isRtl ? 'میانگین هر سفارش' : 'Average Order'}</span>
                  <span className="text-xs font-black text-slate-800 mt-0.5 font-mono">
                    {formatPrice(orders.length > 0 ? Math.round(totalPurchaseSum / orders.length) : 0)}
                  </span>
                </div>
                <TrendingUp size={18} className="text-orange-500" />
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full mt-2" id="recharts-bar-chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={purchaseData}
                  margin={{ top: 10, right: isRtl ? 10 : 0, left: isRtl ? 0 : 10, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={1} />
                      <stop offset="100%" stopColor="#fb923c" stopOpacity={0.25} />
                    </linearGradient>
                    <linearGradient id="barGradientHover" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ea580c" stopOpacity={1} />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.4} />
                    </linearGradient>
                    <filter id="softBarShadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#f97316" floodOpacity="0.18" />
                    </filter>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} 
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tickFormatter={(val) => {
                      if (val >= 1000000) {
                        return isRtl 
                          ? (val / 1000000).toLocaleString('fa-IR') + ' م' 
                          : (val / 1000000) + 'M';
                      }
                      return isRtl ? val.toLocaleString('fa-IR') : val.toLocaleString();
                    }}
                    tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    orientation={isRtl ? 'right' : 'left'}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(249, 115, 22, 0.04)', radius: 8 }} />
                  <Bar 
                    dataKey="amount" 
                    fill="url(#barGradient)" 
                    radius={[6, 6, 0, 0]}
                    barSize={28}
                    filter="url(#softBarShadow)"
                  >
                    {purchaseData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        className="transition-all duration-300 hover:opacity-100 opacity-90 cursor-pointer"
                        strokeWidth={1}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500" id="bar-chart-card-footer">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-gradient-to-br from-orange-500 to-amber-500 block"></span>
              <span className="font-semibold text-slate-600">{isRtl ? 'مبلغ کل فاکتور صادر شده' : 'Total invoice value (Toman)'}</span>
            </div>
            <p className="text-[10px] text-slate-400">
              {isRtl 
                ? 'نمودار روند خرید شما به صورت آنی با هر بار تراکنش بروزرسانی می‌شود.' 
                : 'The visual transaction log refreshes immediately after each completed checkout.'}
            </p>
          </div>
        </motion.div>

        {/* Dynamic Credit Status Card (with Circular gauge + Horizontal Progress indicator + Actionable Alerts) */}
        <motion.div 
          variants={cardVariants}
          className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-5 lg:col-span-4 flex flex-col justify-between shadow-lg shadow-slate-100/50 hover:shadow-xl transition-all duration-300 relative overflow-hidden" 
          id="radial-chart-card"
        >
          <div className="absolute top-0 left-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-1">
              <span className="w-1.5 h-4 bg-orange-600 rounded-full"></span>
              {isRtl ? 'رتبه اعتباری و تسهیلات همکار' : 'Wholesale Credit Scoring'}
            </h3>
            <p className="text-[11px] text-slate-400">{isRtl ? 'بررسی درصد اشغال خط اعتباری و وضعیت تسویه حساب' : 'Ratio of active liabilities relative to absolute ceiling'}</p>
          </div>

          <div className="my-3 flex flex-col items-center justify-center relative" id="donut-gauge-container">
            <div className="relative flex items-center justify-center" style={{ width: 155, height: 155 }}>
              {/* Beautiful custom SVG with matching glow styling */}
              <svg width="155" height="155" viewBox="0 0 200 200" className="transform rotate-[-90deg]">
                <defs>
                  <linearGradient id="donutGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
                {/* Background track circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="82"
                  stroke="#f1f5f9"
                  strokeWidth="15"
                  fill="transparent"
                />
                {/* Active usage stroke circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="82"
                  stroke="url(#donutGradient)"
                  strokeWidth="15"
                  fill="transparent"
                  strokeDasharray="515"
                  strokeDashoffset={515 - (515 * balance) / creditLimit}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              {/* Centered details */}
              <div className="absolute text-center" id="donut-center-detail">
                <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">{isRtl ? 'درصد مصرف' : 'Consumed'}</p>
                <p className="text-2xl font-black text-slate-800 leading-none mt-1 font-mono">
                  {isRtl ? debtPercentage.toLocaleString('fa-IR') : debtPercentage}%
                </p>
                <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[9px] font-black border uppercase ${
                  debtPercentage > 80 
                    ? 'bg-rose-50 border-rose-100 text-rose-600' 
                    : debtPercentage > 50 
                      ? 'bg-amber-50 border-amber-100 text-amber-600' 
                      : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                }`}>
                  {debtPercentage > 80 
                    ? (isRtl ? 'تسویه لازم' : 'Needs Clearance') 
                    : debtPercentage > 50 
                      ? (isRtl ? 'بدهی متوسط' : 'Moderate Debt') 
                      : (isRtl ? 'اعتبار عالی' : 'Optimal Credit')}
                </span>
              </div>
            </div>
          </div>

          {/* Graphical Progress Bar showing credit status and alert indicators */}
          <div className="space-y-2 border-t border-slate-100 pt-3" id="credit-limit-progress-block">
            <div className="flex justify-between items-center text-xs font-bold" id="progress-labels">
              <span className="text-slate-500">{isRtl ? 'میزان سقف مصرف شده:' : 'Credit Line Consumed:'}</span>
              <span className={`${
                debtPercentage > 80 ? 'text-red-600' : debtPercentage > 50 ? 'text-amber-600' : 'text-emerald-600'
              } font-mono text-xs font-extrabold`}>
                {isRtl ? debtPercentage.toLocaleString('fa-IR') : debtPercentage}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-[2px] border border-slate-200/70" id="radial-progress-track">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${
                  debtPercentage > 80 
                    ? 'bg-gradient-to-r from-red-500 to-rose-600' 
                    : debtPercentage > 50 
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500' 
                      : 'bg-gradient-to-r from-emerald-500 to-teal-500'
                }`}
                style={{ width: `${Math.min(debtPercentage, 100)}%` }}
                id="radial-progress-fill"
              />
            </div>
          </div>

          {/* Contextual Advisory Banner for better user awareness before hitting their debt limit */}
          <div className={`mt-3.5 p-3 rounded-xl border flex items-start gap-2 ${
            debtPercentage > 80 
              ? 'bg-rose-50/70 border-rose-100 text-rose-800' 
              : debtPercentage > 50 
                ? 'bg-amber-50/70 border-amber-100 text-amber-800' 
                : 'bg-emerald-50/70 border-emerald-100 text-emerald-800'
          }`} id="credit-advisory-banner">
            <div className="mt-0.5 shrink-0" id="advisory-icon-wrapper">
              {debtPercentage > 80 ? (
                <AlertTriangle size={14} className="text-rose-600" />
              ) : debtPercentage > 50 ? (
                <Clock size={14} className="text-amber-600" />
              ) : (
                <CheckCircle2 size={14} className="text-emerald-600" />
              )}
            </div>
            <div className="text-[10px] leading-relaxed font-semibold" id="advisory-text">
              {isRtl ? (
                debtPercentage > 80 
                  ? 'بدهی جاری شما به مرز سقف مجاز نزدیک شده است. لطفاً جهت جلوگیری از تعلیق خودکار ثبت سفارشات، نسبت به تسویه حساب یا افزایش سقف اعتبار اقدام فرمایید.'
                  : debtPercentage > 50 
                    ? 'بدهی جاری در وضعیت متوسط است. برای بهینه‌سازی روند تأمین قطعات، توصیه می‌شود فاکتورهای قدیمی‌تر را در اسرع وقت تسویه نمایید.'
                    : 'وضعیت اعتباری شما عالی است. با خیال راحت می‌توانید خریدهای عمده خود را به صورت اعتباری در پنل ثبت نمایید.'
              ) : (
                debtPercentage > 80 
                  ? 'Your active balance is close to the absolute limit. Please settle older invoices immediately to avoid automatic lockouts of future orders.'
                  : debtPercentage > 50 
                    ? 'Your debt is moderate. To maintain frictionless deliveries, we advise clearing older billing items shortly.'
                    : 'Your credit standing is optimal. Wholesale credit orders are fully authorized without restriction.'
              )}
            </div>
          </div>

          <div className="space-y-2 mt-3.5 border-t border-slate-100 pt-3 text-xs text-slate-600 font-medium" id="radial-chart-legends">
            <div className="flex justify-between items-center" id="legend-credit">
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="h-2 w-2 bg-slate-200 border border-slate-300 rounded-full"></span>
                {t.creditCeiling}
              </span>
              <span className="font-extrabold text-slate-800 font-mono">{formatPrice(creditLimit)}</span>
            </div>
            <div className="flex justify-between items-center" id="legend-debt">
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="h-2 w-2 bg-orange-600 rounded-full"></span>
                {isRtl ? 'تعهدات جاری همکار' : 'Active commitments'}
              </span>
              <span className="font-extrabold text-orange-600 font-mono">{formatPrice(balance)}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grid: Invoice List and RFQs with entry animations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="dashboard-tables-row">
        {/* Sepidar Invoice History List */}
        <motion.div 
          variants={cardVariants}
          className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-5 lg:col-span-8 space-y-4 shadow-lg shadow-slate-100/50" 
          id="invoices-list-card"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100 dark:border-slate-800" id="invoices-header-row">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2" id="invoice-title">
              <FileText size={18} className="text-orange-600" />
              {t.activeInvoices}
            </h3>
            <div className="flex items-center gap-2" id="invoice-header-actions">
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white font-extrabold text-[11px] rounded-xl transition-all shadow-sm cursor-pointer hover:shadow hover:scale-102 active:scale-98"
                id="btn-export-csv"
                title={isRtl ? 'خروجی اکسل فاکتورها' : 'Export Invoices to CSV'}
              >
                <Download size={13} />
                <span>{isRtl ? 'خروجی اکسل (CSV)' : 'Export to Excel (CSV)'}</span>
              </button>
              <span className="text-[10px] bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-slate-500 dark:text-slate-400 px-2.5 py-1.5 rounded-xl font-bold font-mono">
                {isRtl ? `به‌روزرسانی: آنی` : `Update: Real-time`}
              </span>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs" id="empty-orders-fallback">
              {isRtl ? 'سفارشی در سیستم حسابداری ثبت نشده است.' : 'No invoices synchronized in the ERP.'}
            </div>
          ) : (
            <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0" id="table-orders-wrapper">
              <table className="w-full text-xs text-slate-700 whitespace-nowrap" id="table-orders-invoice">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 text-left text-right">
                    <th className="pb-3 font-extrabold">{isRtl ? 'شناسه سفارش' : 'Order ID'}</th>
                    <th className="pb-3 font-extrabold">{isRtl ? 'تاریخ ثبت فاکتور' : 'Date'}</th>
                    <th className="pb-3 font-extrabold">{isRtl ? 'مبلغ کل فاکتور' : 'Total Price'}</th>
                    <th className="pb-3 font-extrabold text-center">{isRtl ? 'وضعیت سپیدار' : 'Sepidar ERP'}</th>
                    <th className="pb-3 font-extrabold text-center">{isRtl ? 'دریافت سند رسمی' : 'Download Document'}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 last:border-none hover:bg-slate-50/50 transition-colors" id={`order-row-${order.id}`}>
                      <td className="py-3.5 font-mono font-black text-slate-900">{order.id}</td>
                      <td className="py-3.5 font-semibold text-slate-500">{order.date}</td>
                      <td className="py-3.5 font-bold text-slate-800">{formatPrice(order.totalPrice)}</td>
                      <td className="py-3.5 text-center">{getSepidarSyncBadge(order.sepidarSyncStatus)}</td>
                      <td className="py-3.5 text-center">
                        {order.sepidarSyncStatus === 'SYNCED' ? (
                          <button
                            onClick={() => triggerInvoiceDownload(order.sepidarInvoiceId || order.id)}
                            className="p-2 hover:bg-orange-50 text-orange-600 hover:text-orange-700 rounded-xl hover:scale-115 active:scale-90 transition-all duration-300 inline-flex items-center justify-center cursor-pointer border border-transparent hover:border-orange-200"
                            title={isRtl ? 'دانلود فاکتور رسمی سپیدار' : 'Download Official PDF Invoice'}
                            id={`btn-download-pdf-${order.id}`}
                          >
                            <Download size={14} />
                          </button>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Placed RFQs Section */}
        <motion.div 
          variants={cardVariants}
          className="bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-5 lg:col-span-4 space-y-4 shadow-lg shadow-slate-100/50" 
          id="rfqs-list-card"
        >
          <div className="flex items-center justify-between gap-4 pb-1 border-b border-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2" id="rfqs-title">
              <Clock size={18} className="text-orange-600" />
              {isRtl ? 'استعلام‌های فعال (RFQ)' : 'Price Inquiries (RFQ)'}
            </h3>
            <span className="text-[10px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-md font-bold font-mono">
              {rfqs.length}
            </span>
          </div>

          {rfqs.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs flex flex-col items-center justify-center gap-2">
              <Clock size={24} className="text-slate-300" />
              <span>{isRtl ? 'هیچ درخواست استعلام فعالی وجود ندارد.' : 'No active Request for Quotes.'}</span>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[340px] pr-1" id="rfqs-container">
              {rfqs.map((rfq) => (
                <div key={rfq.id} className="border border-slate-100 rounded-xl p-3.5 bg-slate-50/50 hover:bg-slate-50 hover:border-orange-500/10 transition-all duration-300" id={`rfq-card-${rfq.id}`}>
                  <div className="flex items-center justify-between mb-2.5" id={`rfq-badge-row-${rfq.id}`}>
                    <span className="font-mono font-black text-xs text-slate-700">{rfq.id}</span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border ${
                      rfq.status === 'PRICED' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/50' 
                        : 'bg-amber-50 text-amber-700 border-amber-200/50 animate-pulse'
                    }`}>
                      {rfq.statusFa}
                    </span>
                  </div>
                  
                  {/* RFQ Items detail */}
                  <div className="text-xs text-slate-600 space-y-2 mt-1" id={`rfq-items-${rfq.id}`}>
                    {rfq.items.map((item, idx) => {
                      const calculatedPrice = rfq.prices ? rfq.prices[item.oemOrName] : null;

                      return (
                        <div key={idx} className="bg-white border border-slate-100 rounded-lg p-2 flex flex-col gap-2 shadow-xs" id={`rfq-item-${rfq.id}-${idx}`}>
                          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                            <span className="font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200 font-bold text-slate-800">{item.oemOrName}</span>
                            <span>{item.quantity} {isRtl ? 'عدد' : 'pcs'}</span>
                          </div>
                          {item.carModel && (
                            <p className="text-[10px] text-slate-400">
                              {isRtl ? 'خودرو:' : 'Vehicle:'} <span className="font-medium text-slate-500">{item.carModel}</span>
                            </p>
                          )}
                          
                          {calculatedPrice && (
                            <div className="flex items-center justify-between border-t border-dashed border-slate-100 pt-2 mt-0.5" id={`rfq-item-priced-${rfq.id}-${idx}`}>
                              <div>
                                <span className="text-[9px] text-slate-400 block font-bold">{isRtl ? 'قیمت تأیید شده' : 'Priced Value'}</span>
                                <span className="text-emerald-600 font-black font-mono text-xs">
                                  {formatPrice(calculatedPrice)}
                                </span>
                              </div>
                              <button
                                onClick={() => handleAddRfqQuoteToCart(rfq, item.oemOrName, item.quantity, calculatedPrice)}
                                className="flex items-center gap-1 px-2.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-lg text-[10px] transition-all hover:scale-105 active:scale-95 hover:shadow-md cursor-pointer"
                                id={`btn-add-rfq-to-cart-${rfq.id}-${idx}`}
                              >
                                <ShoppingCart size={11} />
                                {isRtl ? 'افزودن به سبد' : 'Add to Cart'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Local downloading animation toast/overlay */}
      {downloadingInvoiceId && (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:w-96 bg-slate-900/95 backdrop-blur-md border border-slate-800 text-white p-4 rounded-2xl shadow-2xl z-50 animate-bounce flex items-center gap-4 dir-auto">
          <div className="p-2.5 bg-slate-800 text-orange-500 rounded-xl flex items-center justify-center border border-slate-700">
            <Clock size={18} className="animate-spin text-orange-500" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-black text-slate-200">
              {isRtl ? 'در حال دریافت نسخه فاکتور رسمی...' : 'Downloading formal PDF document...'}
            </p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">invoice-{downloadingInvoiceId}.pdf</p>
          </div>
          <div className="text-[10px] bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg font-bold text-orange-400">
            {isRtl ? 'کمی صبر کنید' : 'Please wait'}
          </div>
        </div>
      )}
    </motion.div>
  );
}
