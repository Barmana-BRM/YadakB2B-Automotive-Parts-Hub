import React, { useState } from 'react';
import { Part, Order } from '../types';
import { translations } from '../data/translations';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  Check, 
  Search, 
  Package, 
  FileText, 
  Tag, 
  TrendingUp, 
  ShieldCheck, 
  ArrowLeftRight,
  Globe,
  PlusCircle,
  Eye,
  UploadCloud
} from 'lucide-react';

interface AdminProductPanelProps {
  lang: 'fa' | 'en';
  parts: Part[];
  onAddPart: (part: Part) => void;
  onUpdatePart: (part: Part) => void;
  onDeletePart: (id: string) => void;
  orders?: Order[];
  onApproveOrder?: (orderId: string) => void;
}

export default function AdminProductPanel({
  lang,
  parts,
  onAddPart,
  onUpdatePart,
  onDeletePart,
  orders = [],
  onApproveOrder,
}: AdminProductPanelProps) {
  const isRtl = lang === 'fa';
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPart, setEditingPart] = useState<Part | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [adminSubTab, setAdminSubTab] = useState<'catalog' | 'payments'>('catalog');

  const pendingOrders = orders.filter(o => o.paymentMethod === 'offline' && o.status === 'PENDING');
  const pendingPaymentsCount = pendingOrders.length;

  // Form states for Add/Edit
  const [formId, setFormId] = useState('');
  const [formNameFa, setFormNameFa] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formOem, setFormOem] = useState('');
  const [formAltOems, setFormAltOems] = useState('');
  const [formBrandFa, setFormBrandFa] = useState('');
  const [formBrandEn, setFormBrandEn] = useState('');
  const [formCategoryFa, setFormCategoryFa] = useState('');
  const [formCategoryEn, setFormCategoryEn] = useState('');
  const [formCompatibleFa, setFormCompatibleFa] = useState('');
  const [formCompatibleEn, setFormCompatibleEn] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formStock, setFormStock] = useState(0);
  const [formOriginFa, setFormOriginFa] = useState('');
  const [formOriginEn, setFormOriginEn] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formRequireInquiry, setFormRequireInquiry] = useState(false);
  const [formInquiryPhone, setFormInquiryPhone] = useState('');

  // Drag and Drop Upload States & Handlers
  const [isDragging, setIsDragging] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setFormImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const openEdit = (part: Part) => {
    setEditingPart(part);
    setIsAddingNew(false);
    
    setFormId(part.id);
    setFormNameFa(part.nameFa);
    setFormNameEn(part.nameEn);
    setFormOem(part.oemNumber);
    setFormAltOems(part.altOemNumbers.join(', '));
    setFormBrandFa(part.brandFa);
    setFormBrandEn(part.brandEn);
    setFormCategoryFa(part.categoryFa);
    setFormCategoryEn(part.categoryEn);
    setFormCompatibleFa(part.compatibleCarsFa.join(', '));
    setFormCompatibleEn(part.compatibleCarsEn.join(', '));
    setFormPrice(part.basePriceIrt);
    setFormStock(part.stockLevel);
    setFormOriginFa(part.originFa);
    setFormOriginEn(part.originEn);
    setFormImage(part.image);
    setFormRequireInquiry(!!part.requireInquiry);
    setFormInquiryPhone(part.inquiryPhone || '');
  };

  const openAdd = () => {
    setIsAddingNew(true);
    setEditingPart(null);

    setFormId('p_' + Date.now());
    setFormNameFa('');
    setFormNameEn('');
    setFormOem('');
    setFormAltOems('');
    setFormBrandFa('');
    setFormBrandEn('');
    setFormCategoryFa('سیستم ترمز');
    setFormCategoryEn('Braking System');
    setFormCompatibleFa('');
    setFormCompatibleEn('');
    setFormPrice(100000);
    setFormStock(10);
    setFormOriginFa('کره جنوبی');
    setFormOriginEn('South Korea');
    setFormImage('https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=200');
    setFormRequireInquiry(false);
    setFormInquiryPhone('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const preparedPart: Part = {
      id: formId,
      nameFa: formNameFa.trim(),
      nameEn: formNameEn.trim(),
      oemNumber: formOem.trim(),
      altOemNumbers: formAltOems.split(',').map(s => s.trim()).filter(Boolean),
      brandFa: formBrandFa.trim() || 'جنیون اصلی',
      brandEn: formBrandEn.trim() || 'Genuine Parts',
      categoryFa: formCategoryFa.trim() || 'سیستم ترمز',
      categoryEn: formCategoryEn.trim() || 'Braking System',
      compatibleCarsFa: formCompatibleFa.split(',').map(s => s.trim()).filter(Boolean),
      compatibleCarsEn: formCompatibleEn.split(',').map(s => s.trim()).filter(Boolean),
      basePriceIrt: Number(formPrice) || 0,
      stockLevel: Number(formStock) || 0,
      originFa: formOriginFa.trim() || 'کره جنوبی',
      originEn: formOriginEn.trim() || 'South Korea',
      image: formImage.trim() || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=200',
      requireInquiry: formRequireInquiry,
      inquiryPhone: formInquiryPhone.trim() || undefined
    };

    if (isAddingNew) {
      onAddPart(preparedPart);
      setIsAddingNew(false);
    } else {
      onUpdatePart(preparedPart);
      setEditingPart(null);
    }
  };

  const filteredParts = parts.filter(p => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    return p.oemNumber.toLowerCase().includes(q) ||
      p.nameFa.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.brandFa.toLowerCase().includes(q) ||
      p.brandEn.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6 animate-fade-in" id="admin-panel-container">
      {/* Panel Top Meta info */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl relative overflow-hidden" id="admin-banner">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-black flex items-center gap-2 text-white">
              <ShieldCheck className="text-orange-500 shrink-0" size={24} />
              {isRtl ? 'پنل مدیریت کاتالوگ و کنترل انبار سپیدار' : 'Catalog & Inventory Management Panel'}
            </h2>
            <p className="text-xs text-slate-400">
              {isRtl 
                ? 'پشتیبانی از افزودن قطعات جدید، تصحیح کد فنی OEM، بروزرسانی قیمت‌های پایه و سهمیه موجودی همزمان با ERP.'
                : 'Manage OEM reference codes, adjust core base prices, and synchronize wholesale stock allocation.'}
            </p>
          </div>
          {adminSubTab === 'catalog' && (
            <button
              onClick={openAdd}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer hover:shadow transition-all hover:scale-103 active:scale-97"
              id="btn-admin-add-part"
            >
              <Plus size={16} />
              <span>{isRtl ? 'افزودن قطعه یدکی جدید' : 'Add New Spare Part'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub tabs for Admin Panel */}
      <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl gap-2 w-max border border-slate-200/50 dark:border-slate-800" id="admin-sub-tabs">
        <button
          onClick={() => setAdminSubTab('catalog')}
          className={`px-4 py-2 text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            adminSubTab === 'catalog'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Package size={14} />
          {isRtl ? 'مدیریت کاتالوگ قطعات' : 'Spare Parts Catalog'}
        </button>
        <button
          onClick={() => setAdminSubTab('payments')}
          className={`px-4 py-2 text-xs font-black rounded-xl transition-all cursor-pointer flex items-center gap-2 relative ${
            adminSubTab === 'payments'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <TrendingUp size={14} />
          {isRtl ? 'تأیید تراکنش‌های آفلاین' : 'Offline Payments Review'}
          {pendingPaymentsCount > 0 && (
            <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full animate-pulse ml-1 mr-1">
              {pendingPaymentsCount}
            </span>
          )}
        </button>
      </div>

      {adminSubTab === 'catalog' ? (
        /* Main split grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="admin-split-grid">
        {/* Left Side: Product Table list (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4" id="admin-parts-list">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Package size={18} className="text-orange-600" />
              {isRtl ? 'لیست کل قطعات فعال سیستم' : 'Active Systems Inventory'}
              <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-lg font-mono text-[10px] font-extrabold">
                {parts.length}
              </span>
            </h3>
            
            {/* Inline search */}
            <div className="relative w-full sm:w-64" id="admin-search-wrapper">
              <input
                type="text"
                placeholder={isRtl ? 'جستجوی فنی قطعه...' : 'Search parts...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500 dark:text-white"
              />
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            </div>
          </div>

          <div className="overflow-x-auto" id="admin-table-wrapper">
            <table className="w-full text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap" id="admin-parts-table">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-left text-right">
                  <th className="pb-3 font-extrabold">{isRtl ? 'قطعه' : 'Part'}</th>
                  <th className="pb-3 font-extrabold">{isRtl ? 'کد فنی OEM' : 'OEM Code'}</th>
                  <th className="pb-3 font-extrabold">{isRtl ? 'برند' : 'Brand'}</th>
                  <th className="pb-3 font-extrabold">{isRtl ? 'قیمت پایه' : 'Base Price'}</th>
                  <th className="pb-3 font-extrabold text-center">{isRtl ? 'موجودی' : 'Stock'}</th>
                  <th className="pb-3 font-extrabold text-center">{isRtl ? 'عملیات' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredParts.map((part) => (
                  <tr key={part.id} className="border-b border-slate-100 dark:border-slate-800/60 last:border-none hover:bg-slate-50/40 dark:hover:bg-slate-950/20 transition-colors">
                    <td className="py-3">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={part.image} 
                          alt="" 
                          className="w-10 h-10 rounded-lg object-cover bg-slate-50 border border-slate-100 dark:border-slate-800 shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="truncate max-w-[150px]">
                          <p className="font-extrabold text-slate-900 dark:text-white truncate">
                            {isRtl ? part.nameFa : part.nameEn}
                          </p>
                          <p className="text-[10px] text-slate-400 font-bold truncate">
                            {isRtl ? part.categoryFa : part.categoryEn}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 font-mono font-bold text-slate-800 dark:text-slate-200">{part.oemNumber}</td>
                    <td className="py-3 font-semibold text-slate-500 dark:text-slate-400">
                      {isRtl ? part.brandFa : part.brandEn}
                    </td>
                    <td className="py-3 font-extrabold text-slate-900 dark:text-white font-mono">
                      {part.basePriceIrt.toLocaleString(isRtl ? 'fa-IR' : 'en-US')} {isRtl ? 'تومان' : 'IRT'}
                    </td>
                    <td className="py-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded-full font-mono font-bold text-[10px] ${
                        part.stockLevel > 50 
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400' 
                          : part.stockLevel > 0 
                            ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400' 
                            : 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400'
                      }`}>
                        {part.stockLevel.toLocaleString(isRtl ? 'fa-IR' : 'en-US')}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => openEdit(part)}
                          className="p-1.5 text-slate-500 hover:text-orange-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title={isRtl ? 'ویرایش مشخصات' : 'Edit details'}
                        >
                          <Edit2 size={13} />
                        </button>
                        
                        {deleteConfirmId === part.id ? (
                          <div className="flex items-center gap-1 animate-fade-in bg-rose-50 dark:bg-rose-950/40 px-1 py-0.5 rounded-lg border border-rose-100 dark:border-rose-900">
                            <button
                              onClick={() => {
                                onDeletePart(part.id);
                                setDeleteConfirmId(null);
                              }}
                              className="text-rose-600 hover:text-rose-700 font-extrabold text-[10px] px-1 hover:underline cursor-pointer"
                            >
                              {isRtl ? 'تأیید' : 'Confirm'}
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="text-slate-400 hover:text-slate-600 font-bold text-[10px] cursor-pointer"
                            >
                              <X size={11} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirmId(part.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            title={isRtl ? 'حذف قطعه' : 'Delete part'}
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Add/Edit Sticky Form (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm h-fit sticky top-24" id="admin-form-container">
          {editingPart || isAddingNew ? (
            <form onSubmit={handleSave} className="space-y-4" id="admin-part-form">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-orange-600" />
                  {isAddingNew 
                    ? (isRtl ? 'ثبت قطعه یدکی جدید' : 'Register New Part') 
                    : (isRtl ? 'ویرایش اطلاعات قطعه' : 'Modify Spare Part')}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPart(null);
                    setIsAddingNew(false);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Form Input fields */}
              <div className="space-y-3 text-xs" id="form-inputs-group">
                {/* Name Farsi */}
                <div>
                  <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'نام قطعه (فارسی)' : 'Part Name (Farsi)'}</label>
                  <input
                    type="text"
                    required
                    value={formNameFa}
                    onChange={(e) => setFormNameFa(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                  />
                </div>

                {/* Name English */}
                <div>
                  <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'نام قطعه (انگلیسی)' : 'Part Name (English)'}</label>
                  <input
                    type="text"
                    required
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono dark:text-white"
                  />
                </div>

                {/* OEM Codes */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'کد فنی OEM اصلی' : 'Primary OEM'}</label>
                    <input
                      type="text"
                      required
                      value={formOem}
                      onChange={(e) => setFormOem(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono uppercase dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'برند کالا' : 'Brand'}</label>
                    <input
                      type="text"
                      required
                      value={formBrandFa}
                      onChange={(e) => {
                        setFormBrandFa(e.target.value);
                        setFormBrandEn(e.target.value); // simple map
                      }}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-semibold dark:text-white"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'دسته‌بندی (فارسی)' : 'Category (FA)'}</label>
                    <input
                      type="text"
                      required
                      value={formCategoryFa}
                      onChange={(e) => setFormCategoryFa(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'دسته‌بندی (EN)' : 'Category (EN)'}</label>
                    <input
                      type="text"
                      required
                      value={formCategoryEn}
                      onChange={(e) => setFormCategoryEn(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    />
                  </div>
                </div>

                {/* Price and Stock */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'قیمت پایه (تومان)' : 'Base Price (IRT)'}</label>
                    <input
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono font-bold dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'موجودی کل انبار' : 'Total Stock'}</label>
                    <input
                      type="number"
                      required
                      value={formStock}
                      onChange={(e) => setFormStock(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono font-bold dark:text-white"
                    />
                  </div>
                </div>

                {/* Compatible Vehicles */}
                <div>
                  <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'خودروهای همخوان (فارسی، جدا شده با کاما)' : 'Compatible Cars (FA, comma separated)'}</label>
                  <input
                    type="text"
                    value={formCompatibleFa}
                    onChange={(e) => setFormCompatibleFa(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    placeholder="سمند سورن، پژو ۴۰۵"
                  />
                </div>

                {/* Compatible Vehicles EN */}
                <div>
                  <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'خودروهای همخوان (EN، جدا شده با کاما)' : 'Compatible Cars (EN, comma separated)'}</label>
                  <input
                    type="text"
                    value={formCompatibleEn}
                    onChange={(e) => setFormCompatibleEn(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    placeholder="Samand, Peugeot 405"
                  />
                </div>

                {/* Origin countries */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'ساخت کشور (فارسی)' : 'Origin (FA)'}</label>
                    <input
                      type="text"
                      value={formOriginFa}
                      onChange={(e) => setFormOriginFa(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'ساخت کشور (EN)' : 'Origin (EN)'}</label>
                    <input
                      type="text"
                      value={formOriginEn}
                      onChange={(e) => setFormOriginEn(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium dark:text-white"
                    />
                  </div>
                </div>

                {/* Inquiry Settings (Section 2.1) */}
                <div className="bg-orange-500/5 dark:bg-orange-500/10 border border-orange-500/10 dark:border-orange-500/20 rounded-2xl p-4 space-y-3" id="inquiry-settings-block">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="form-require-inquiry-checkbox"
                      checked={formRequireInquiry}
                      onChange={(e) => setFormRequireInquiry(e.target.checked)}
                      className="w-4 h-4 text-orange-600 bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 rounded focus:ring-orange-500 focus:ring-2 cursor-pointer"
                    />
                    <label htmlFor="form-require-inquiry-checkbox" className="font-extrabold text-xs text-slate-700 dark:text-slate-200 cursor-pointer select-none">
                      {isRtl ? 'نیاز به استعلام قیمت (پنهان کردن قیمت و نمایش دکمه استعلام)' : 'Requires price inquiry (Hides price, shows Call/Chat button)'}
                    </label>
                  </div>
                  
                  {formRequireInquiry && (
                    <div className="animate-fade-in space-y-1">
                      <label className="block font-bold text-slate-500 mb-1 text-[11px]">
                        {isRtl ? 'شماره تماس یا واتس‌اپ جهت استعلام (مثال: 989120000000)' : 'Inquiry Phone/WhatsApp (e.g., 989120000000)'}
                      </label>
                      <input
                        type="text"
                        value={formInquiryPhone}
                        placeholder="989120000000"
                        onChange={(e) => setFormInquiryPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono text-xs dark:text-white"
                      />
                    </div>
                  )}
                </div>

                {/* Picture Upload & URL */}
                <div className="space-y-3" id="product-image-uploader-wrapper">
                  <label className="block font-bold text-slate-500 mb-1">{isRtl ? 'تصویر محصول' : 'Product Image'}</label>
                  
                  {/* Drag and Drop Zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      isDragging 
                        ? 'border-orange-500 bg-orange-500/5 shadow-inner' 
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                    onClick={() => document.getElementById('admin-image-upload-input')?.click()}
                    id="image-dropzone"
                  >
                    <input
                      type="file"
                      id="admin-image-upload-input"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                    
                    {formImage ? (
                      <div className="relative group/img-preview inline-block" id="image-preview-container">
                        <img
                          src={formImage}
                          alt="Preview"
                          className="w-24 h-24 rounded-xl object-contain bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm mx-auto"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ea580c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'><path d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'></path><polyline points='3.27 6.96 12 12.01 20.73 6.96'></polyline><line x1='12' y1='22.08' x2='12' y2='12'></line></svg>";
                          }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormImage('');
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-md transition-colors cursor-pointer"
                          title={isRtl ? 'حذف تصویر' : 'Delete Image'}
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" id="upload-prompt">
                        <UploadCloud size={28} className="text-orange-500 shrink-0" />
                        <p className="text-xs font-bold">
                          {isRtl 
                            ? 'برای بارگذاری فایل کلیک کنید یا عکس را اینجا رها کنید' 
                            : 'Click to upload or drag & drop an image'}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {isRtl ? 'پشتیبانی از فرمت‌های JPG, PNG, WEBP و SVG' : 'Supports JPG, PNG, WEBP, and SVG formats'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Manual URL Input */}
                  <div>
                    <label className="block font-bold text-[10px] text-slate-400 mb-1">{isRtl ? 'یا آدرس اینترنتی تصویر را وارد کنید' : 'Or paste a web image URL'}</label>
                    <input
                      type="text"
                      value={formImage}
                      placeholder="https://example.com/part.jpg"
                      onChange={(e) => setFormImage(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 font-mono text-[11px] dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Submission actions */}
              <div className="flex gap-2.5 pt-3" id="form-actions-buttons">
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs py-2.5 rounded-xl transition-all shadow-md cursor-pointer hover:shadow"
                >
                  {isRtl ? 'ذخیره نهایی اطلاعات قطعه' : 'Save Inventory Item'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingPart(null);
                    setIsAddingNew(false);
                  }}
                  className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  {isRtl ? 'انصراف' : 'Cancel'}
                </button>
              </div>
            </form>
          ) : (
            <div className="py-16 text-center text-slate-400 text-xs flex flex-col items-center justify-center gap-3" id="admin-form-placeholder">
              <PlusCircle size={32} className="text-slate-300 animate-pulse" />
              <div>
                <p className="font-extrabold text-slate-600 dark:text-slate-300 mb-1">
                  {isRtl ? 'آماده برای همگام‌سازی یا ویرایش' : 'Ready for Sync or Editing'}
                </p>
                <p className="text-[11px] text-slate-400 max-w-[200px] mx-auto leading-normal">
                  {isRtl 
                    ? 'برای ویرایش اطلاعات کافیست روی آیکون مداد در جلوی هر محصول کلیک کنید.' 
                    : 'Select any part to edit details or click Add Part to insert a new technical record.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      ) : (
        /* Offline Payments Review View */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6" id="admin-payments-review-tab">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck size={18} className="text-orange-600 animate-pulse" />
              {isRtl ? 'تأیید تراکنش‌های آفلاین و فیش‌های بانکی همکاران' : 'Partners Pending Offline Invoices & Transfer Receipts'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">
              {isRtl 
                ? 'در این بخش لیست سفارشاتی که با روش "واریز آفلاین / فیش حواله" ثبت شده‌اند نمایش داده می‌شود. با تایید فیش واریز، فاکتور سپیدار صادر شده و موجودی همکار بروز می‌گردد.'
                : 'Review submitted bank receipts and wire transfers. Approving transactions commits financial invoices in Sepidar automatically.'}
            </p>
          </div>

          {pendingOrders.length === 0 ? (
            <div className="py-16 text-center text-slate-400 text-xs space-y-2" id="admin-payments-empty">
              <Check className="mx-auto text-emerald-500 w-10 h-10 border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50 dark:bg-emerald-950/20 rounded-full p-2" />
              <p className="font-extrabold text-slate-700 dark:text-slate-300">
                {isRtl ? 'هیچ سفارش یا فیش در انتظار تأییدی وجود ندارد.' : 'All offline transactions processed. Good job!'}
              </p>
              <p className="text-[11px] text-slate-400">
                {isRtl ? 'تمامی خریدهای آفلاین پیشین همکاران تأیید نهایی شده‌اند.' : 'Every pending bank deposit has been successfully cleared.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6" id="admin-payments-list">
              {pendingOrders.map(order => (
                <div key={order.id} className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50/50 dark:bg-slate-950/20 space-y-4 hover:border-orange-500/10 transition-all" id={`admin-payment-row-${order.id}`}>
                  <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-xs text-slate-900 dark:text-white">{order.id}</span>
                        <span className="bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 text-[10px] font-extrabold px-2 py-0.5 rounded-lg">
                          {isRtl ? 'در انتظار تأیید مالی' : 'Pending Clearance'}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-semibold">{isRtl ? `تاریخ ثبت سفارش: ${order.date}` : `Submitted on: ${order.date}`}</p>
                    </div>
                    <div className="text-left text-right">
                      <span className="text-[10px] text-slate-400 font-bold block">{isRtl ? 'مبلغ کل فاکتور:' : 'Gross Amount:'}</span>
                      <span className="font-mono font-black text-sm text-orange-600">
                        {isRtl ? order.totalPrice.toLocaleString('fa-IR') + ' تومان' : order.totalPrice.toLocaleString() + ' Toman'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Items column */}
                    <div className="md:col-span-1 space-y-2">
                      <p className="text-[11px] font-extrabold text-slate-500">{isRtl ? 'اقلام فاکتور:' : 'Order Items:'}</p>
                      <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-lg p-2 text-[10px] flex justify-between items-center">
                            <span className="font-bold text-slate-800 dark:text-slate-200 max-w-[120px] truncate">{item.partName}</span>
                            <span className="font-mono text-slate-500 font-extrabold">x{item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Receipt details column */}
                    <div className="md:col-span-1 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 dark:border-amber-500/20 rounded-xl p-3 space-y-2">
                      <p className="text-[11px] font-extrabold text-orange-600 dark:text-orange-400 flex items-center gap-1">
                        <FileText size={12} />
                        {isRtl ? 'جزئیات فیش واریزی:' : 'Wire Deposit Metadata:'}
                      </p>
                      <div className="space-y-1.5 text-[10px] text-slate-600 dark:text-slate-300">
                        <p>{isRtl ? 'کد رهگیری فیش: ' : 'Receipt Reference: '} <span className="font-mono font-black text-slate-800 dark:text-white bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800">{order.offlineReceipt || 'نامشخص'}</span></p>
                        <p>{isRtl ? 'بانک مبدأ واریزکننده: ' : 'Originating Bank: '} <span className="font-bold text-slate-850 dark:text-white">{order.offlineBank || 'نامشخص'}</span></p>
                        <p className="text-[9px] text-slate-400">{isRtl ? 'انتقال مقصد: حساب جاری پاسارگاد شرکت' : 'Target Account: Pasargad Co.'}</p>
                      </div>
                    </div>

                    {/* Action column */}
                    <div className="md:col-span-1 flex flex-col justify-center items-stretch md:items-end gap-3">
                      <button
                        onClick={() => onApproveOrder && onApproveOrder(order.id)}
                        className="w-full sm:w-auto px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md hover:shadow-lg cursor-pointer hover:scale-102"
                        id={`btn-approve-payment-${order.id}`}
                      >
                        <Check size={14} />
                        {isRtl ? 'تأیید فیش و صدور سند سپیدار' : 'Approve & Issue ERP Invoice'}
                      </button>
                      <p className="text-[9px] text-slate-400 text-center md:text-right max-w-[200px] leading-relaxed font-semibold">
                        {isRtl 
                          ? 'تأیید این گزینه فاکتور را در جدول سپیدار صادر کرده و مانده بدهی/سهمیه همکار را به درستی به روزرسانی می‌کند.'
                          : 'Clearing this ledger item commits a valid sales invoice in WooCommerce & Sepidar and adjusts credit balances.'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
