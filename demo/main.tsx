import React from 'react';
import { createRoot } from 'react-dom/client';
import ViewingKeyInspector from '../ViewingKeyInspector';

// Mirrors the card shell of the wiki's tools/ToolTabs.tsx so the screenshot matches /tools.
if (location.hash.includes('dark')) document.documentElement.classList.add('dark');

createRoot(document.getElementById('root')!).render(
  <div className="mx-auto w-full max-w-3xl px-4 py-10">
    <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/60 dark:border-white/10 dark:bg-white/[0.03] overflow-hidden">
      <div className="px-5 pt-5 pb-4 sm:px-7 sm:pt-7 sm:pb-5 border-b border-slate-200 dark:border-white/10">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-brand dark:text-brand-soft bg-brand/10 border border-brand/30 px-2 py-1 rounded mb-3">
          ZIP 316
        </span>
        <h2 className="m-0 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white leading-tight">
          Viewing Key Inspector
        </h2>
        <p className="mb-0 mt-1 text-[13px] sm:text-sm text-slate-600 dark:text-slate-400">
          See which pools a viewing key covers and what it reveals before you share it
        </p>
      </div>
      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <ViewingKeyInspector />
      </div>
    </div>
  </div>,
);
