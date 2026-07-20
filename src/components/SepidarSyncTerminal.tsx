/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SyncLog } from '../types';
import { translations } from '../data/translations';
import { Terminal, Database, Play, RefreshCw, Layers } from 'lucide-react';

interface SepidarSyncTerminalProps {
  lang: 'fa' | 'en';
  logs: SyncLog[];
  onTriggerManualSync: () => void;
  syncing: boolean;
}

export default function SepidarSyncTerminal({
  lang,
  logs,
  onTriggerManualSync,
  syncing,
}: SepidarSyncTerminalProps) {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredLogs = logs.filter((log) => {
    const matchesType = filterType === 'ALL' || log.type === filterType;
    const msg = (lang === 'fa' ? log.messageFa : log.messageEn).toLowerCase();
    const matchesSearch = 
      msg.includes(searchQuery.toLowerCase()) || 
      log.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.timestamp.includes(searchQuery);
    return matchesType && matchesSearch;
  });

  return (
    <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-lg overflow-hidden flex flex-col justify-between min-h-[350px]" id="terminal-outer">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3" id="terminal-header">
        <div className="flex items-center gap-2" id="terminal-title">
          <Terminal size={16} className="text-orange-500 animate-pulse" />
          <h3 className="text-xs sm:text-sm font-bold font-mono tracking-tight text-slate-200">
            {t.syncStatus}
          </h3>
        </div>
        <div className="flex items-center gap-2" id="terminal-actions">
          <span className="flex items-center gap-1 text-[10px] bg-slate-800 border border-slate-700 px-2.5 py-1 rounded text-emerald-400 font-mono">
            <Database size={10} />
            XML-RPC / REST API
          </span>
          <button
            onClick={onTriggerManualSync}
            disabled={syncing}
            className={`p-1.5 hover:bg-slate-800 rounded transition-colors text-slate-400 hover:text-white cursor-pointer ${
              syncing ? 'animate-spin' : ''
            }`}
            title={lang === 'fa' ? 'همگام‌سازی مجدد دستی' : 'Manual Re-Sync'}
            id="btn-manual-sync"
          >
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex-1 flex flex-col justify-between" id="terminal-content">
        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between mb-3" id="terminal-filters-row">
          <p className="text-[10px] text-slate-500 font-mono">
            {t.syncLogs}
          </p>

          {/* Quick Search & Filters */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto" id="terminal-controls">
            <input
              type="text"
              placeholder={lang === 'fa' ? 'جستجوی پیام...' : 'Search logs...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-2 py-1 text-[10px] font-mono bg-slate-900 border border-slate-800 rounded text-slate-300 placeholder-slate-600 focus:outline-none focus:border-slate-700 w-full sm:w-32"
              id="terminal-search-input"
            />
            
            <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded border border-slate-850" id="terminal-type-filters">
              {['ALL', 'INFO', 'SUCCESS', 'ERROR'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-1.5 py-0.5 text-[9px] font-mono font-bold rounded transition-colors cursor-pointer ${
                    filterType === type
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                  id={`btn-filter-${type.toLowerCase()}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Log Lines Area */}
        <div className="flex-1 overflow-y-auto space-y-2 max-h-[220px] min-h-[160px] bg-slate-900/50 p-3 rounded-lg border border-slate-800/80 font-mono text-[10px] sm:text-xs text-left" id="terminal-logs-window">
          {filteredLogs.length === 0 ? (
            <div className="text-slate-600 text-center py-8 italic text-[10px]">
              {lang === 'fa' ? 'هیچ موردی یافت نشد' : 'No logs match criteria'}
            </div>
          ) : (
            filteredLogs.map((log) => {
              const dateStr = log.timestamp;
              let typeColor = 'text-slate-400';
              if (log.type === 'SUCCESS') typeColor = 'text-emerald-400';
              if (log.type === 'ERROR') typeColor = 'text-red-400';
              if (log.type === 'WARNING') typeColor = 'text-amber-400';

              return (
                <div key={log.id} className="flex gap-2 last:mb-0 border-b border-slate-900/40 pb-1.5 animate-fade-in" id={`log-line-${log.id}`}>
                  <span className="text-slate-500 shrink-0 select-none">[{dateStr}]</span>
                  <span className={`${typeColor} font-bold shrink-0`}>[{log.type}]</span>
                  <span className="text-slate-300 break-all leading-normal">
                    {lang === 'fa' ? log.messageFa : log.messageEn}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info showing modular structure sync */}
        <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500 font-mono" id="terminal-footer">
          <span className="flex items-center gap-1">
            <Layers size={10} className="text-orange-500/80" />
            {lang === 'fa' ? 'ماژول همگام‌ساز مالی نسخه ۲.۴' : 'Financial Sync Module v2.4'}
          </span>
          <span>
            {lang === 'fa' ? 'انبار مرکزی: فعال' : 'Central Stock: ACTIVE'}
          </span>
        </div>
      </div>
    </div>
  );
}
