/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CustomerTier, Part, OrderItem, Order, Rfq, SyncLog } from './types';
import { INITIAL_PARTS } from './data/partsData';
import { translations } from './data/translations';

// Import Custom B2B Components
import Navbar from './components/Navbar';
import SearchSection from './components/SearchSection';
import ProductGrid from './components/ProductGrid';
import QuickOrder from './components/QuickOrder';
import RfqForm from './components/RfqForm';
import CustomerDashboard from './components/CustomerDashboard';
import SepidarSyncTerminal from './components/SepidarSyncTerminal';
import ShoppingCartPanel from './components/ShoppingCartPanel';
import AdminProductPanel from './components/AdminProductPanel';
import AiChatWidget from './components/AiChatWidget';
import CartAndWooCommercePanel from './components/CartAndWooCommercePanel';
import ProductDetails from './components/ProductDetails';

import { 
  Briefcase, 
  Store, 
  HelpCircle, 
  CheckCircle2, 
  Layers, 
  ChevronRight, 
  FileCheck2,
  Database,
  ArrowLeftRight,
  ShoppingBag
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<'fa' | 'en'>('fa');
  const [tier, setTier] = useState<CustomerTier>(CustomerTier.GARAGE);
  const [lowBandwidth, setLowBandwidth] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'CATALOG' | 'DASHBOARD' | 'ADMIN' | 'CART'>('CATALOG');
  const [selectedPart, setSelectedPart] = useState<Part | null>(null);
  
  // Theme & Admin controls
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [managerMode, setManagerMode] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Force safety fallback: disable admin tab if manager mode is disabled
  useEffect(() => {
    if (!managerMode && activeTab === 'ADMIN') {
      setActiveTab('CATALOG');
    }
  }, [managerMode, activeTab]);

  // Search States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCarFilter, setSelectedCarFilter] = useState<string>('');
  const [activeSearchTab, setActiveSearchTab] = useState<'OEM' | 'MODEL' | 'VIN'>('OEM');
  const [decodedVinInfo, setDecodedVinInfo] = useState<{ modelFa: string; modelEn: string; year: string; engine: string } | null>(null);

  // RFQ Pre-fill State
  const [rfqPrefilledOem, setRfqPrefilledOem] = useState<string>('');
  const [rfqPrefilledName, setRfqPrefilledName] = useState<string>('');
  const [showRfqForm, setShowRfqForm] = useState<boolean>(false);

  // Corporate Finance Info
  const creditLimit = 150000000; // 150 Million Tomans Credit Limit
  const [balance, setBalance] = useState<number>(34850000); // 34.85 Million Tomans current debt

  // Core Arrays
  const [parts, setParts] = useState<Part[]>(INITIAL_PARTS);
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [rfqs, setRfqs] = useState<Rfq[]>([
    {
      id: 'RFQ-7402-A1',
      date: '۱۴۰۵/۰۴/۱۵',
      items: [
        { oemOrName: '54661-2W000', quantity: 2, carModel: 'سانتافه ۲۰۱۶', description: 'سمت چپ برند کایابا اصل ژاپن' }
      ],
      status: 'PRICED',
      statusFa: 'قیمت‌گذاری شد',
      prices: { '54661-2W000': 5900000 }
    }
  ]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-1405-4110',
      date: '۱۴۰۵/۰۳/۰۸',
      status: 'SHIPPED',
      statusFa: 'ارسال شده',
      items: [
        { partId: 'p3', partName: 'لنت ترمز جلوی اصلی توسان', oemNumber: '58101-2SA10', quantity: 8, price: 1550000 },
        { partId: 'p2', partName: 'فیلتر روغن اصلی سورنتو', oemNumber: '26300-35505', quantity: 20, price: 380000 }
      ],
      totalPrice: 20000000,
      sepidarSyncStatus: 'SYNCED',
      sepidarInvoiceId: 'SEP-INV-44005'
    },
    {
      id: 'ORD-1405-4144',
      date: '۱۴۰۵/۰۳/۱۵',
      status: 'SHIPPED',
      statusFa: 'ارسال شده',
      items: [
        { partId: 'p4', partName: 'شمع سوزنی ایریدیوم NGK اصلی', oemNumber: 'SILZKR7B11', quantity: 30, price: 450000 }
      ],
      totalPrice: 13500000,
      sepidarSyncStatus: 'SYNCED',
      sepidarInvoiceId: 'SEP-INV-44012'
    },
    {
      id: 'ORD-1405-4201',
      date: '۱۴۰۵/۰۳/۲۲',
      status: 'SHIPPED',
      statusFa: 'ارسال شده',
      items: [
        { partId: 'p1', partName: 'کمک فنر جلو راست سانتافه', oemNumber: '54661-2W000', quantity: 6, price: 5900000 }
      ],
      totalPrice: 35400000,
      sepidarSyncStatus: 'SYNCED',
      sepidarInvoiceId: 'SEP-INV-44019'
    },
    {
      id: 'ORD-1405-3921',
      date: '۱۴۰۵/۰۴/۰۲',
      status: 'SHIPPED',
      statusFa: 'ارسال شده',
      items: [
        { partId: 'p2', partName: 'فیلتر روغن اصلی سورنتو', oemNumber: '26300-35505', quantity: 10, price: 380000 }
      ],
      totalPrice: 3800000,
      sepidarSyncStatus: 'SYNCED',
      sepidarInvoiceId: 'SEP-INV-44021'
    },
    {
      id: 'ORD-1405-4309',
      date: '۱۴۰۵/۰۴/۱۲',
      status: 'SHIPPED',
      statusFa: 'ارسال شده',
      items: [
        { partId: 'p5', partName: 'تیغه برف‌پاک‌کن هیوندای سوناتا', oemNumber: '98350-C1000', quantity: 15, price: 920000 },
        { partId: 'p3', partName: 'لنت ترمز جلوی اصلی توسان', oemNumber: '58101-2SA10', quantity: 5, price: 1550000 }
      ],
      totalPrice: 21550000,
      sepidarSyncStatus: 'SYNCED',
      sepidarInvoiceId: 'SEP-INV-44028'
    }
  ]);

  // Terminal Logs state
  const [syncLogs, setSyncLogs] = useState<SyncLog[]>([
    { id: 'l1', timestamp: '12:04:10', type: 'INFO', messageFa: 'اتصال به سیستم سپیدار برقرار شد.', messageEn: 'Connected to Sepidar ERP Central Gateway.' },
    { id: 'l2', timestamp: '12:04:12', type: 'SUCCESS', messageFa: 'همگام‌سازی موجودی کاتالوگ با انبار مرکزی کرج پایان یافت.', messageEn: 'Synced stock levels with Karaj Central warehouse.' },
    { id: 'l3', timestamp: '12:04:15', type: 'INFO', messageFa: 'تسهیلات و رتبه اعتباری مشتری تعمیرگاه کارنو بازیابی شد.', messageEn: 'Retrieved credit limits and score metrics for client Karno Auto.' }
  ]);
  const [syncing, setSyncing] = useState<boolean>(false);

  // Success Notification banner
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const t = translations[lang];

  // Helper: Append a new sync log
  const addLog = (type: 'INFO' | 'SUCCESS' | 'ERROR' | 'WARNING', messageFa: string, messageEn: string) => {
    const timeNow = new Date().toLocaleTimeString('fa-IR').slice(0, 8);
    const newLog: SyncLog = {
      id: 'log-' + Date.now() + Math.random().toString(36).substr(2, 4),
      timestamp: timeNow,
      type,
      messageFa,
      messageEn
    };
    setSyncLogs(prev => [newLog, ...prev].slice(0, 30)); // Keep last 30 logs
  };

  // Trigger custom toast alert
  const showToast = (message: string) => {
    setSuccessToast(message);
    setTimeout(() => {
      setSuccessToast(null);
    }, 5000);
  };

  // Re-sync catalog database manually
  const triggerManualSync = () => {
    setSyncing(true);
    addLog('INFO', 'بروزرسانی انبار سپیدار آغاز شد...', 'Initiating manual inventory pull from Sepidar database...');
    
    setTimeout(() => {
      addLog('SUCCESS', 'موجودی و قیمت ۸ قلم قطعه عمده همگام‌سازی شد.', 'Successfully synchronized stock and wholesale values for 8 items.');
      setSyncing(false);
      showToast(lang === 'fa' ? 'اطلاعات با سپیدار همگام شد.' : 'ERP stock levels synchronized.');
    }, 1800);
  };

  // Pricing helper based on selected tier
  const getTierDiscount = (currentTier: CustomerTier): number => {
    switch (currentTier) {
      case CustomerTier.WHOLESALER: return 0.25;
      case CustomerTier.GARAGE: return 0.15;
      case CustomerTier.RETAILER: return 0.05;
      default: return 0;
    }
  };

  // Watch for tier change to print logs
  useEffect(() => {
    const disc = Math.round(getTierDiscount(tier) * 100);
    addLog(
      'INFO',
      `تغییر تعرفه مشتری به گروه ${tier === CustomerTier.WHOLESALER ? 'بنکداران' : tier === CustomerTier.GARAGE ? 'تعمیرگاه‌ها' : 'خرده‌فروشی'}. تخفیف فعال: ${disc}٪`,
      `Customer pricing tier switched to ${tier}. Calculated wholesale margin is now -${disc}%.`
    );
  }, [tier]);

  // Handle addition to cart
  const handleAddToCart = (part: Part, quantity: number) => {
    const discount = getTierDiscount(tier);
    const finalPrice = Math.round(part.basePriceIrt * (1 - discount));

    setCartItems(prev => {
      const existing = prev.find(item => item.part.id === part.id);
      if (existing) {
        return prev.map(item => 
          item.part.id === part.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { part, quantity, finalUnitPrice: finalPrice }];
      }
    });

    addLog(
      'SUCCESS',
      `قطعه "${part.nameFa}" به تعداد ${quantity} عدد به سبد خرید موقت اضافه شد.`,
      `Part "${part.nameEn}" x${quantity} added to draft invoice. Prices evaluated.`
    );
    showToast(t.alertAdded);
  };

  // Update Cart Quantity
  const handleUpdateCartQty = (partId: string, quantity: number) => {
    if (quantity < 1) return;
    setCartItems(prev => 
      prev.map(item => 
        item.part.id === partId ? { ...item, quantity } : item
      )
    );
    addLog('INFO', `تعداد قطعه شناسه ${partId} در سبد خرید بروز شد.`, `Draft quantity for SKU ${partId} updated.`);
  };

  // Remove item from Cart
  const handleRemoveCartItem = (partId: string) => {
    setCartItems(prev => prev.filter(item => item.part.id !== partId));
    addLog('WARNING', `قطعه با شناسه ${partId} از سبد خرید حذف شد.`, `SKU ${partId} discarded from draft invoice.`);
  };

  // Batch add from bulk parsed lines
  const handleAddParsedBulkItems = (items: { part: Part; quantity: number }[]) => {
    items.forEach(item => {
      handleAddToCart(item.part, item.quantity);
    });
    showToast(lang === 'fa' ? 'تمام قطعات یافت شده به سبد خرید افزوده شدند.' : 'All matched OEM lines added to cart.');
  };

  // Submit RFQ form
  const handleSubmitRfq = (items: { oemOrName: string; quantity: number; carModel?: string; description?: string }[]) => {
    const newRfqId = 'RFQ-' + (Math.floor(1000 + Math.random() * 9000)) + '-X';
    const jDate = '۱۴۰۵/۰۴/۱۸';
    
    const newRfq: Rfq = {
      id: newRfqId,
      date: jDate,
      items,
      status: 'AWAITING_PRICING',
      statusFa: 'در حال بررسی قیمت'
    };

    setRfqs(prev => [newRfq, ...prev]);
    
    addLog(
      'INFO',
      `ثبت درخواست استعلام قیمت جدید با شناسه ${newRfqId} در سامانه فروش عمده.`,
      `New RFQ request registered with ID ${newRfqId}. Standard pricing review queued.`
    );
    showToast(t.alertRfqSuccess);

    // Simulate price completion after 7 seconds!
    setTimeout(() => {
      setRfqs(currentRfqs => 
        currentRfqs.map(r => {
          if (r.id === newRfqId) {
            // Give standard priced values
            const priceMap: { [key: string]: number } = {};
            r.items.forEach(it => {
              priceMap[it.oemOrName] = 3200000; // standard mock priced value
            });
            addLog(
              'SUCCESS',
              `قیمت‌گذاری استعلام شماره ${newRfqId} توسط بخش فروش عمده سپیدار انجام شد.`,
              `Sales experts finished valuation for RFQ ${newRfqId}. Ready for checkout.`
            );
            return {
              ...r,
              status: 'PRICED',
              statusFa: 'قیمت‌گذاری شد',
              prices: priceMap
            };
          }
          return r;
        })
      );
    }, 7000);
  };

  // Checkout and synchronize Order to Sepidar CRM
  const handleCheckout = (
    customNotes?: string,
    paymentMethod: 'online' | 'offline' = 'online',
    receipt?: string,
    bank?: string
  ) => {
    if (cartItems.length === 0) return;

    const baseSum = cartItems.reduce((acc, item) => acc + item.part.basePriceIrt * item.quantity, 0);
    const finalSum = cartItems.reduce((acc, item) => acc + item.finalUnitPrice * item.quantity, 0);
    const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const orderId = 'ORD-' + (Math.floor(1000 + Math.random() * 9000));
    const invoiceId = paymentMethod === 'offline' ? undefined : 'SEP-INV-' + (Math.floor(50000 + Math.random() * 49999));

    const isOffline = paymentMethod === 'offline';

    const newOrder: Order = {
      id: orderId,
      date: '۱۴۰۵/۰۴/۱۸',
      status: isOffline ? 'PENDING' : 'APPROVED',
      statusFa: isOffline ? 'در انتظار تأیید پرداخت آفلاین' : 'تأیید نهایی و پرداخت شده',
      items: cartItems.map(item => ({
        partId: item.part.id,
        partName: lang === 'fa' ? item.part.nameFa : item.part.nameEn,
        oemNumber: item.part.oemNumber,
        quantity: item.quantity,
        price: item.finalUnitPrice
      })),
      totalPrice: finalSum,
      sepidarSyncStatus: isOffline ? 'PENDING' : 'SYNCED',
      sepidarInvoiceId: invoiceId,
      paymentMethod,
      offlineReceipt: receipt,
      offlineBank: bank,
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Direct payment online deducts/updates balance. Offline will do it after admin confirms.
    if (!isOffline) {
      setBalance(prev => prev + finalSum);
      addLog('INFO', `ارسال فاکتور سفارش ${orderId} به وب‌سرویس سپیدار...`, `Syncing order ${orderId} to Sepidar REST gateway...`);
      setTimeout(() => {
        addLog(
          'SUCCESS',
          `فاکتور مالی شماره ${invoiceId} در سپیدار صادر شد. موجودی انبارها بروزرسانی گردید.`,
          `Financial invoice ${invoiceId} committed in Sepidar ERP. Central stock adjusted.`
        );
        addLog(
          'SUCCESS',
          `فاکتور سفارش ${orderId} در ووکامرس (wp_woocommerce_order_items) همگام‌سازی شد.`,
          `WooCommerce order reference synchronized for order ${orderId}.`
        );
      }, 1200);
    } else {
      addLog(
        'WARNING',
        `سفارش آفلاین ${orderId} با شماره فیش ${receipt || 'نامشخص'} ثبت شد. در انتظار تأیید مالی مدیر سیستم.`,
        `Offline order ${orderId} with receipt ${receipt || 'N/A'} registered. Pending financial clearance by Admin.`
      );
    }

    if (customNotes) {
      addLog(
        'INFO', 
        `یادداشت ثبت شده همراه سفارش: "${customNotes}"`, 
        `Order custom note appended: "${customNotes}"`
      );
    }

    setCartItems([]); // Clear cart
    showToast(isOffline 
      ? (lang === 'fa' ? 'سفارش آفلاین ثبت شد و در صف تأیید قرار گرفت.' : 'Offline order registered & queued for approval.')
      : t.alertOrderSuccess
    );
    setActiveTab('DASHBOARD'); // direct user to financial dashboard to view their Sepidar invoice!
  };

  // Prefill RFQ from part list interaction
  const triggerPartRfq = (partName: string, oem: string) => {
    setRfqPrefilledOem(oem);
    setRfqPrefilledName(partName);
    setShowRfqForm(true);
    // Smooth scroll to RFQ Section
    setTimeout(() => {
      const rfqEl = document.getElementById('rfq-form-outer');
      if (rfqEl) {
        rfqEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleAddPart = (newPart: Part) => {
    setParts(prev => [newPart, ...prev]);
    addLog(
      'SUCCESS',
      `قطعه جدید "${newPart.nameFa}" با کد فنی ${newPart.oemNumber} به کاتالوگ افزوده شد.`,
      `New part "${newPart.nameEn}" with OEM code ${newPart.oemNumber} inserted into catalog.`
    );
    showToast(lang === 'fa' ? 'قطعه جدید با موفقیت ثبت شد.' : 'New part registered successfully.');
  };

  const handleUpdatePart = (updatedPart: Part) => {
    setParts(prev => prev.map(p => p.id === updatedPart.id ? updatedPart : p));
    addLog(
      'INFO',
      `اطلاعات قطعه "${updatedPart.nameFa}" بروزرسانی شد.`,
      `Part details for "${updatedPart.nameEn}" have been updated.`
    );
    showToast(lang === 'fa' ? 'مشخصات قطعه با موفقیت بروزرسانی شد.' : 'Part details updated successfully.');
  };

  const handleDeletePart = (id: string) => {
    const targetPart = parts.find(p => p.id === id);
    setParts(prev => prev.filter(p => p.id !== id));
    if (targetPart) {
      addLog(
        'WARNING',
        `قطعه "${targetPart.nameFa}" از کاتالوگ حذف گردید.`,
        `Part "${targetPart.nameEn}" was deleted from active inventory.`
      );
    }
    showToast(lang === 'fa' ? 'قطعه با موفقیت از سیستم حذف شد.' : 'Part deleted successfully.');
  };

  const handleApproveOrder = (orderId: string) => {
    const invoiceId = 'SEP-INV-' + (Math.floor(50000 + Math.random() * 49999));
    
    // Find the order to get its total price for updating user balance
    const targetedOrder = orders.find(o => o.id === orderId);
    if (!targetedOrder) return;

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: 'APPROVED',
          statusFa: 'تأیید نهایی و پرداخت شده',
          sepidarSyncStatus: 'SYNCED',
          sepidarInvoiceId: invoiceId
        };
      }
      return o;
    }));

    // Increment balance
    setBalance(prev => prev + targetedOrder.totalPrice);

    addLog(
      'SUCCESS',
      `سفارش آفلاین ${orderId} مورد تأیید حسابداری قرار گرفت. سند مالی به شماره ${invoiceId} در سپیدار صادر شد.`,
      `Offline order ${orderId} approved by admin. Invoice ${invoiceId} committed in Sepidar ERP.`
    );
    showToast(lang === 'fa' ? `سفارش ${orderId} تأیید نهایی و در سپیدار صادر شد.` : `Order ${orderId} approved and synced with Sepidar.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans pb-12 flex flex-col justify-between transition-colors duration-200" dir={lang === 'fa' ? 'rtl' : 'ltr'} id="app-wrapper">
      
      {/* Dynamic Success Toast */}
      {successToast && (
        <div className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 bg-slate-900 border border-slate-800 text-white font-bold text-xs sm:text-sm px-5 py-4 rounded-xl shadow-xl flex items-center gap-3 animate-fade-in" id="toast-banner">
          <CheckCircle2 className="text-orange-500 shrink-0" size={20} />
          <span>{successToast}</span>
        </div>
      )}

      {/* Main Bilingual B2B Header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        tier={tier}
        setTier={setTier}
        creditLimit={creditLimit}
        balance={balance}
        theme={theme}
        setTheme={setTheme}
        managerMode={managerMode}
        setManagerMode={setManagerMode}
      />

      {/* Portal Main Body Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex-1 w-full" id="portal-main-body">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6 gap-2" id="portal-nav-tabs">
          <button
            onClick={() => { setActiveTab('CATALOG'); setSelectedPart(null); }}
            className={`py-3 px-4 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'CATALOG'
                ? 'border-orange-600 text-orange-600 font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            id="tab-catalog-view"
          >
            <Store size={16} />
            {lang === 'fa' ? 'کاتالوگ و ثبت سفارش' : 'Parts Catalog & Ordering'}
          </button>

          <button
            onClick={() => { setActiveTab('CART'); setSelectedPart(null); }}
            className={`py-3 px-4 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all cursor-pointer relative ${
              activeTab === 'CART'
                ? 'border-orange-600 text-orange-600 font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            id="tab-cart-view"
          >
            <ShoppingBag size={16} />
            {lang === 'fa' ? 'سبد خرید' : 'Shopping Cart'}
            {cartItems.length > 0 && (
              <span className="bg-orange-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full absolute -top-1 -right-1 animate-pulse">
                {lang === 'fa' ? cartItems.length.toLocaleString('fa-IR') : cartItems.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setActiveTab('DASHBOARD'); setSelectedPart(null); }}
            className={`py-3 px-4 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
              activeTab === 'DASHBOARD'
                ? 'border-orange-600 text-orange-600 font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            id="tab-finance-view"
          >
            <FileCheck2 size={16} />
            {t.customerPanel}
            <span className="bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-[9px] font-black px-1.5 py-0.5 rounded-full">
              {lang === 'fa' ? 'مالی' : 'Accounts'}
            </span>
          </button>

          {managerMode && (
            <button
              onClick={() => { setActiveTab('ADMIN'); setSelectedPart(null); }}
              className={`py-3 px-4 text-xs sm:text-sm font-extrabold flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                activeTab === 'ADMIN'
                  ? 'border-orange-600 text-orange-600 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
              id="tab-admin-view"
            >
              <Database size={16} />
              {lang === 'fa' ? 'مدیریت محصولات' : 'Product Catalog Editor'}
              <span className="bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 text-[9px] font-black px-1.5 py-0.5 rounded-full">
                {lang === 'fa' ? 'مدیر' : 'Admin'}
              </span>
            </button>
          )}
        </div>



        {/* Dynamic Tab Rendering */}
        {activeTab === 'ADMIN' ? (
          <AdminProductPanel
            lang={lang}
            parts={parts}
            onAddPart={handleAddPart}
            onUpdatePart={handleUpdatePart}
            onDeletePart={handleDeletePart}
            orders={orders}
            onApproveOrder={handleApproveOrder}
          />
        ) : activeTab === 'CART' ? (
          <CartAndWooCommercePanel
            lang={lang}
            cartItems={cartItems}
            tier={tier}
            parts={parts}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={handleCheckout}
            onImportParts={(importedParts) => {
              setParts(prev => [...importedParts, ...prev]);
            }}
          />
        ) : activeTab === 'CATALOG' ? (
          selectedPart ? (
            <ProductDetails
              lang={lang}
              part={selectedPart}
              parts={parts}
              tier={tier}
              onAddToCart={handleAddToCart}
              onTriggerRfq={triggerPartRfq}
              creditLimit={creditLimit}
              balance={balance}
              onBack={() => setSelectedPart(null)}
              onSelectPart={setSelectedPart}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="catalog-view-grid">
              
              {/* Left side (Catalog, Search controls) */}
              <div className="lg:col-span-8 space-y-6" id="catalog-left-side">
                {/* Complex Search controls section (Part code, Car Filter, VIN) */}
                <SearchSection
                  lang={lang}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  activeSearchTab={activeSearchTab}
                  setActiveSearchTab={setActiveSearchTab}
                  selectedCarFilter={selectedCarFilter}
                  setSelectedCarFilter={setSelectedCarFilter}
                  decodedVinInfo={decodedVinInfo}
                  setDecodedVinInfo={setDecodedVinInfo}
                />

                {/* Core parts list explorer */}
                <ProductGrid
                  lang={lang}
                  parts={parts}
                  tier={tier}
                  onAddToCart={handleAddToCart}
                  onTriggerRfq={triggerPartRfq}
                  searchQuery={searchQuery}
                  selectedCarFilter={selectedCarFilter}
                  onSelectPart={setSelectedPart}
                />
              </div>

            {/* Right side (Wholesale operations: Cart, Bulk importer, RFQ trigger) */}
            <div className="lg:col-span-4 space-y-6" id="catalog-right-side">
              {/* Interactive B2B Shopping Cart */}
              <ShoppingCartPanel
                lang={lang}
                cartItems={cartItems}
                tier={tier}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onCheckout={handleCheckout}
                onViewDetailedCart={() => setActiveTab('CART')}
              />

              {/* Tabular Quick Order Pad */}
              <QuickOrder
                lang={lang}
                parts={parts}
                onAddParsedItems={handleAddParsedBulkItems}
                onAddRfqItem={(oem, qty) => triggerPartRfq(`کد فنی درخواستی ${oem}`, oem)}
              />

              {/* Active Sync Terminal Logger */}
              <SepidarSyncTerminal
                lang={lang}
                logs={syncLogs}
                onTriggerManualSync={triggerManualSync}
                syncing={syncing}
              />

              {/* Collapsible / Optional Rare RFQ form */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm" id="accordion-rfq">
                <button
                  onClick={() => setShowRfqForm(!showRfqForm)}
                  className="w-full p-4 flex justify-between items-center text-xs font-black text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-100/60 transition-colors"
                  id="btn-toggle-rfq-form"
                >
                  <span className="flex items-center gap-1.5 text-orange-600">
                    <Layers size={14} />
                    {t.rfqTitle}
                  </span>
                  <span className="text-slate-400 text-xs">{showRfqForm ? '▲' : '▼'}</span>
                </button>
                {showRfqForm && (
                  <div className="p-3" id="rfq-collapsible-body">
                    <RfqForm
                      lang={lang}
                      prefilledOem={rfqPrefilledOem}
                      prefilledName={rfqPrefilledName}
                      onSubmitRfq={handleSubmitRfq}
                      onClose={() => setShowRfqForm(false)}
                    />
                  </div>
                )}
              </div>
            </div>

          </div>
        )
        ) : (
          /* Corporate B2B Account, Sepidar invoice lookup, Debt tracking */
          <div className="space-y-6 animate-fade-in" id="dashboard-view-grid">
            <CustomerDashboard
              lang={lang}
              tier={tier}
              orders={orders}
              rfqs={rfqs}
              creditLimit={creditLimit}
              balance={balance}
              parts={parts}
              onAddToCart={handleAddToCart}
              theme={theme}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="dashboard-bottom-row">
              <SepidarSyncTerminal
                lang={lang}
                logs={syncLogs}
                onTriggerManualSync={triggerManualSync}
                syncing={syncing}
              />
              
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between" id="sepidar-guide-card">
                <div className="space-y-2">
                  <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Database size={15} className="text-orange-600" />
                    {lang === 'fa' ? 'راهنمای ماژول اتصال به سپیدار' : 'Sepidar Integration Manual'}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-450 leading-relaxed font-semibold">
                    {lang === 'fa' 
                      ? 'تمامی فاکتورها، مانده بدهی و تغییرات سقف اعتبار نمایش داده شده در این پنل به صورت زنده از بانک اطلاعاتی نرم‌افزار مالی سپیدار واکشی می‌شوند. ثبت نهایی فاکتورهای این پلتفرم از طریق وب‌سرویس رسمی سپیدار همکاران سیستم ارسال می‌گردد.'
                      : 'All invoice records, credit lines, and outstanding balances are fetched from the Sepidar ERP server. Invoices generated through YadakB2B are pushed using standard SOAP client payloads to the official Sepidar System interface.'}
                  </p>
                </div>
                
                <div className="p-3 bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/40 rounded-xl text-[11px] text-orange-800 dark:text-orange-400 leading-normal font-bold" id="integration-alert-tip">
                  💡 {lang === 'fa'
                    ? 'به منظور تست عملیات، یک قطعه را به سبد خرید افزوده و روی "ثبت نهایی سفارش" کلیک کنید تا صدور خودکار فاکتور در سیستم سپیدار را مشاهده نمایید.'
                    : 'To test execution, add a spare part to the cart and click "Finalize Order" to observe live generation of invoices on the Sepidar console.'}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Page Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 w-full flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 dark:text-slate-500 gap-4" id="app-footer">
        <p id="footer-copyright">
          {lang === 'fa' 
            ? '© ۱۴۰۵ سامانه تخصصی YadakB2B. تمامی حقوق برای صنف قطعات یدکی خودرو محفوظ است.'
            : '© 2026 YadakB2B Portal. All rights reserved.'}
        </p>
        <p className="font-mono text-[10px]" id="footer-engine">
          Powered by React 19 & Sepidar ERP Sync Core
        </p>
      </footer>

      {/* Yadak AI Chat assistant floating widget */}
      <AiChatWidget lang={lang} />

    </div>
  );
}
