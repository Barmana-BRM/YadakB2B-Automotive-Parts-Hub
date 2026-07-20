/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CustomerTier } from '../types';
import { translations } from '../data/translations';
import { 
  Wrench, 
  User, 
  Settings, 
  Signal, 
  Languages, 
  WifiOff, 
  Sparkles, 
  CreditCard,
  Sun,
  Moon,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';

interface NavbarProps {
  lang: 'fa' | 'en';
  setLang: (lang: 'fa' | 'en') => void;
  tier: CustomerTier;
  setTier: (tier: CustomerTier) => void;
  creditLimit: number;
  balance: number;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  managerMode: boolean;
  setManagerMode: (val: boolean) => void;
}

export default function Navbar({
  lang,
  setLang,
  tier,
  setTier,
  creditLimit,
  balance,
  theme,
  setTheme,
  managerMode,
  setManagerMode,
}: NavbarProps) {
  const t = translations[lang];
  const isRtl = lang === 'fa';

  const formatPrice = (num: number) => {
    if (lang === 'fa') {
      return num.toLocaleString('fa-IR') + ' ' + t.unit;
    }
    return num.toLocaleString() + ' ' + t.unit;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200" id="main-header">
      {/* Top micro-bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-2" id="micro-bar">
        <div className="flex items-center space-x-3 gap-3 flex-wrap justify-center sm:justify-start" id="top-left-meta">
          <span className="flex items-center gap-1 text-emerald-400 font-bold">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {t.syncConnected}
          </span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-slate-400 hidden md:inline font-mono">Sepidar API Core: OK</span>
        </div>
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3" id="top-right-meta">
          {/* Manager Mode Switch */}
          <button 
            onClick={() => setManagerMode(!managerMode)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer ${
              managerMode 
                ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-transparent'
            }`}
            title={lang === 'fa' ? 'حالت مدیریت محصولات' : 'Toggle manager mode'}
            id="btn-manager-mode-toggle"
          >
            {managerMode ? <ShieldCheck size={12} className="text-orange-500" /> : <Settings size={12} />}
            <span>
              {lang === 'fa' ? (managerMode ? 'مدیریت فعال' : 'پنل مدیریت') : (managerMode ? 'Admin Active' : 'Admin')}
            </span>
          </button>

          {/* Dark Mode Toggle */}
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer p-1"
            id="btn-theme-toggle"
            title={lang === 'fa' ? 'تغییر قالب سایت' : 'Toggle dark mode'}
          >
            {theme === 'dark' ? <Sun size={13} className="text-amber-400" /> : <Moon size={13} />}
            <span className="font-semibold text-[10px] sm:text-xs hidden xs:inline">{lang === 'fa' ? (theme === 'dark' ? 'روز' : 'شب') : (theme === 'dark' ? 'Light' : 'Dark')}</span>
          </button>


          
          <span className="text-slate-700">|</span>

          {/* Language Toggle */}
          <button 
            onClick={() => setLang(lang === 'fa' ? 'en' : 'fa')}
            className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer p-1"
            id="btn-lang-toggle"
          >
            <Languages size={13} />
            <span className="font-semibold text-[10px] sm:text-xs">{lang === 'fa' ? 'English' : 'فارسی'}</span>
          </button>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="main-nav-container">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3" id="nav-brand">
          <div className="p-2.5 bg-orange-600 text-white rounded-xl shadow-md flex items-center justify-center">
            <Wrench size={24} className="transform rotate-45" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight" id="app-title-h1">
              {t.appName}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400" id="app-subtitle-p">
              {t.appSub}
            </p>
          </div>
        </div>

        {/* B2B Customer Info & Tier Selector */}
        <div className="flex flex-wrap items-center gap-3 md:gap-4" id="b2b-controls-container">
          {/* Customer Pricing Tier Selector */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-1.5 flex gap-1 items-center" id="tier-selector">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 px-2 font-semibold hidden lg:inline">
              {t.customerGroup}:
            </span>
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value as CustomerTier)}
              className="bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 font-semibold rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
              id="select-customer-tier"
            >
              <option value={CustomerTier.WHOLESALER}>{t.tierWholesaler}</option>
              <option value={CustomerTier.GARAGE}>{t.tierGarage}</option>
              <option value={CustomerTier.RETAILER}>{t.tierRetailer}</option>
            </select>
          </div>

          {/* Quick Credit Overview */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 flex items-center gap-3" id="nav-credit-indicator">
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400" id="credit-limit-wrapper">
              <CreditCard size={15} className="text-slate-400" />
              <div className="text-left text-right">
                <p className="text-[10px] text-slate-400 leading-none">{t.creditCeiling}</p>
                <p className="text-xs font-black text-slate-800 dark:text-slate-200 leading-tight mt-0.5 font-mono">
                  {formatPrice(creditLimit)}
                </p>
              </div>
            </div>
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" id="divider-credit"></div>
            <div className="text-left text-right" id="debt-wrapper">
              <p className="text-[10px] text-slate-400 leading-none">{t.outstandingBalance}</p>
              <p className="text-xs font-black text-red-600 dark:text-red-400 leading-tight mt-0.5 font-mono">
                {formatPrice(balance)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
