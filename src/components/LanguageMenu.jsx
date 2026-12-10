import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LANGUAGES, getLanguageMeta } from '../utils/i18n';

export default function LanguageMenu({ lang, setLang, align = 'right' }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const current = getLanguageMeta(lang);

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language menu"
        className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white hover:bg-[#FAF9F5] border border-[#DCD9CE] hover:border-[#143D29] text-xs sm:text-sm font-semibold text-[#143D29] shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
      >
        <Globe className="w-4 h-4 text-[#2E6F4E] shrink-0" />
        <span>{current.nativeLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#4A5E53] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Choose language"
          className={`absolute ${
            align === 'left' ? 'left-0' : 'right-0'
          } mt-2 w-60 bg-white rounded-2xl shadow-xl border border-[#E4E1D6] p-1.5 z-50 space-y-0.5`}
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EEF3EA] text-[#143D29]'
                    : 'hover:bg-[#FAF9F5] text-[#284033]'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-snug">
                    {item.nativeLabel}
                  </div>
                  <div className="text-[11px] text-[#5A6C61] truncate">
                    {item.englishLabel}
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#143D29] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
