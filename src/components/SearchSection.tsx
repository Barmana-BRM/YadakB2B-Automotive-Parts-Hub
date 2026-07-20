/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { translations } from '../data/translations';
import { lookupVin } from '../data/partsData';
import { Search, Car, HelpCircle, FileText, CheckCircle2 } from 'lucide-react';

interface SearchSectionProps {
  lang: 'fa' | 'en';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeSearchTab: 'OEM' | 'MODEL' | 'VIN';
  setActiveSearchTab: (tab: 'OEM' | 'MODEL' | 'VIN') => void;
  selectedCarFilter: string;
  setSelectedCarFilter: (filter: string) => void;
  decodedVinInfo: { modelFa: string; modelEn: string; year: string; engine: string } | null;
  setDecodedVinInfo: (info: { modelFa: string; modelEn: string; year: string; engine: string } | null) => void;
}

export default function SearchSection({
  lang,
  searchQuery,
  setSearchQuery,
  activeSearchTab,
  setActiveSearchTab,
  selectedCarFilter,
  setSelectedCarFilter,
  decodedVinInfo,
  setDecodedVinInfo,
}: SearchSectionProps) {
  const t = translations[lang];
  const [vinInput, setVinInput] = useState('');
  const [vinError, setVinError] = useState(false);

  const sampleVins = [
    { code: 'KMHSH81BDGU', label: lang === 'fa' ? 'النترا ۲۰۱۶' : 'Elantra 2016' },
    { code: 'KNADD412CD5', label: lang === 'fa' ? 'سراتو سایپا' : 'Cerato Saipa' },
    { code: 'KMHSH81D7FU', label: lang === 'fa' ? 'سانتافه ۲۰۱۵' : 'Santa Fe 2015' },
    { code: 'A9C206T5X77', label: lang === 'fa' ? 'پژو ۲۰۶ تیپ ۵' : 'Peugeot 206 T5' },
  ];

  const handleVinDecode = (code: string) => {
    const info = lookupVin(code);
    if (info) {
      setDecodedVinInfo(info);
      setVinError(false);
      // Set the search query or car filter to filter corresponding parts
      setSelectedCarFilter(lang === 'fa' ? info.modelFa : info.modelEn);
      setSearchQuery(''); // clear text search to let VIN filter work
    } else {
      setDecodedVinInfo(null);
      setVinError(true);
    }
  };

  const clearVinFilter = () => {
    setDecodedVinInfo(null);
    setSelectedCarFilter('');
    setVinInput('');
    setVinError(false);
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 mb-6 shadow-sm" id="search-section-outer">
      {/* Search Type Tabs */}
      <div className="flex border-b border-slate-200 mb-5" id="search-tabs-container">
        <button
          onClick={() => {
            setActiveSearchTab('OEM');
            setSelectedCarFilter('');
          }}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 px-3 border-b-2 transition-all ${
            activeSearchTab === 'OEM'
              ? 'border-orange-600 text-orange-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="tab-oem-search"
        >
          <Search size={16} />
          {t.searchByCode}
        </button>

        <button
          onClick={() => {
            setActiveSearchTab('MODEL');
            setSelectedCarFilter('');
          }}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 px-3 border-b-2 transition-all ${
            activeSearchTab === 'MODEL'
              ? 'border-orange-600 text-orange-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="tab-model-search"
        >
          <Car size={16} />
          {t.searchByCar}
        </button>

        <button
          onClick={() => {
            setActiveSearchTab('VIN');
          }}
          className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-2 px-3 border-b-2 transition-all ${
            activeSearchTab === 'VIN'
              ? 'border-orange-600 text-orange-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="tab-vin-search"
        >
          <FileText size={16} />
          {t.searchByVin}
        </button>
      </div>

      {/* SEARCH BY OEM / TEXT */}
      {activeSearchTab === 'OEM' && (
        <div className="relative" id="oem-search-wrapper">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" id="oem-search-icon">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-medium"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="input-oem-search"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 text-xs font-bold"
              id="btn-clear-search"
            >
              ×
            </button>
          )}
        </div>
      )}

      {/* SEARCH BY CAR MODEL */}
      {activeSearchTab === 'MODEL' && (
        <div className="space-y-3" id="model-search-wrapper">
          <div className="flex flex-wrap gap-2" id="car-models-filters-container">
            {[
              { id: 'all', label: lang === 'fa' ? 'همه خودروها' : 'All Vehicles', query: '' },
              { id: 'tu5', label: lang === 'fa' ? 'موتور TU5 (۲۰۶ / ۲۰۷)' : 'Peugeot TU5 (206/207)', query: 'TU5' },
              { id: 'santafe', label: lang === 'fa' ? 'هیوندای سانتافه' : 'Hyundai Santa Fe', query: 'Santa Fe' },
              { id: 'tucson', label: lang === 'fa' ? 'هیوندای توسان' : 'Hyundai Tucson', query: 'Tucson' },
              { id: 'sorento', label: lang === 'fa' ? 'کیا سورنتو' : 'Kia Sorento', query: 'Sorento' },
              { id: 'xu7', label: lang === 'fa' ? 'پژو ۴۰۵ و سمند XU7' : 'Samand/405 XU7', query: 'XU7' },
              { id: 'cerato', label: lang === 'fa' ? 'کیا سراتو' : 'Kia Cerato', query: 'Cerato' },
            ].map((car) => (
              <button
                key={car.id}
                onClick={() => setSelectedCarFilter(car.query)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  (selectedCarFilter === car.query)
                    ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
                id={`btn-filter-car-${car.id}`}
              >
                <Car size={14} />
                {car.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 flex items-center gap-1" id="filter-tip">
            <HelpCircle size={12} />
            {lang === 'fa' ? 'انتخاب هر مدل، قطعات کاملاً سازگار را فیلتر می‌کند.' : 'Selecting a model filters specifically compatible parts.'}
          </p>
        </div>
      )}

      {/* SEARCH BY VIN CHASSIS */}
      {activeSearchTab === 'VIN' && (
        <div className="space-y-4" id="vin-search-wrapper">
          <div className="flex flex-col sm:flex-row gap-2" id="vin-input-group">
            <input
              type="text"
              className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs sm:text-sm font-mono tracking-widest uppercase"
              placeholder={t.vinPlaceholder}
              value={vinInput}
              onChange={(e) => setVinInput(e.target.value)}
              id="input-vin"
            />
            <button
              onClick={() => handleVinDecode(vinInput)}
              className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              id="btn-decode-vin"
            >
              {t.decodeVin}
            </button>
          </div>

          {/* Preset Sample VINs */}
          <div className="flex flex-wrap items-center gap-2" id="sample-vins-container">
            <span className="text-[11px] text-slate-400">{lang === 'fa' ? 'نمونه‌های آماده تست:' : 'Test Samples:'}</span>
            {sampleVins.map((vin) => (
              <button
                key={vin.code}
                onClick={() => {
                  setVinInput(vin.code);
                  handleVinDecode(vin.code);
                }}
                className="px-2.5 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors text-[10px] sm:text-xs font-mono"
                id={`btn-sample-vin-${vin.code}`}
              >
                {vin.label} ({vin.code})
              </button>
            ))}
          </div>

          {/* Decoded VIN output */}
          {decodedVinInfo && (
            <div className="p-4 bg-orange-50 border border-orange-200/60 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in" id="vin-result-card">
              <div className="space-y-1" id="vin-result-specs">
                <p className="text-[11px] text-orange-800 font-bold flex items-center gap-1">
                  <CheckCircle2 size={13} className="text-orange-600" />
                  {t.vinResult}
                </p>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-4 gap-y-1 mt-2 text-xs" id="specs-grid">
                  <div>
                    <span className="text-slate-400">{t.carModel}: </span>
                    <span className="font-extrabold text-slate-800">{lang === 'fa' ? decodedVinInfo.modelFa : decodedVinInfo.modelEn}</span>
                  </div>
                  <div className="hidden sm:block text-slate-300">|</div>
                  <div>
                    <span className="text-slate-400">{t.productionYear}: </span>
                    <span className="font-extrabold text-slate-800">{decodedVinInfo.year}</span>
                  </div>
                  <div className="hidden sm:block text-slate-300">|</div>
                  <div>
                    <span className="text-slate-400">{t.engineType}: </span>
                    <span className="font-extrabold text-slate-800">{decodedVinInfo.engine}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={clearVinFilter}
                className="px-3 py-1 bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold rounded-lg text-xs transition-colors self-start sm:self-auto cursor-pointer"
                id="btn-clear-vin-filter"
              >
                {lang === 'fa' ? 'حذف فیلتر شاسی' : 'Clear VIN Filter'}
              </button>
            </div>
          )}

          {vinError && (
            <p className="text-xs text-red-600 font-bold" id="vin-error-text">
              {t.vinNotFound}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
