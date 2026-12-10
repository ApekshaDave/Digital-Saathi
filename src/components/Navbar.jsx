import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { DigitalSaathiLogo, TopicIcon } from './Icons';

export default function Navbar({
  lang,
  setLang,
  copy,
  topics,
  activeNav,
  onSelectHome,
  onSelectTopic,
  onSelectCommonProblems,
  onOpenFamily,
  onOpenAbout,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = (isActive) =>
    `relative py-2 text-[15px] font-medium transition-colors cursor-pointer ${
      isActive
        ? 'text-[#143D29] font-semibold'
        : 'text-[#314438] hover:text-[#143D29]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E7E4DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={onSelectHome}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <DigitalSaathiLogo className="w-10 h-10 transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <div className="text-[19px] font-bold tracking-tight text-[#143D29]">
              {copy.brandName}
            </div>
            <div className="text-[11.5px] font-medium text-[#5A6C61]">
              {copy.brandTagline}
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <button
            type="button"
            onClick={onSelectHome}
            className={navLinkClass(activeNav === 'home')}
          >
            {copy.nav.home}
            {activeNav === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#143D29] rounded-full" />
            )}
          </button>

          {/* Madad ke Topics dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`${navLinkClass(activeNav === 'topics')} inline-flex items-center gap-1`}
              aria-expanded={dropdownOpen}
            >
              {copy.nav.topics}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-[#E4E1D6] p-2 z-50">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onSelectTopic(topic);
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F3F6EF] text-left transition-colors cursor-pointer"
                  >
                    <TopicIcon name={topic.iconName} />
                    <div>
                      <div className="text-sm font-semibold text-[#143D29]">
                        {topic[lang].title}
                      </div>
                      <div className="text-xs text-[#5E7065]">
                        {topic[lang].subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onSelectCommonProblems}
            className={navLinkClass(activeNav === 'common')}
          >
            {copy.nav.commonProblems}
          </button>

          <button
            type="button"
            onClick={onOpenFamily}
            className={navLinkClass(activeNav === 'family')}
          >
            {copy.nav.forFamily}
          </button>

          <button
            type="button"
            onClick={onOpenAbout}
            className={navLinkClass(activeNav === 'about')}
          >
            {copy.nav.about}
          </button>
        </nav>

        {/* Right Controls: Language Pill + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center bg-white border border-[#DCD9CE] rounded-full p-1 shadow-2xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('hinglish')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                lang === 'hinglish'
                  ? 'bg-[#143D29] text-white shadow-xs'
                  : 'text-[#314438] hover:text-[#143D29]'
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#143D29] text-white shadow-xs'
                  : 'text-[#314438] hover:text-[#143D29]'
              }`}
            >
              English
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-[#DCD9CE] bg-white text-[#143D29]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E7E4DA] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectHome();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-xl font-semibold text-[#143D29] hover:bg-[#F3F6EF]"
          >
            {copy.nav.home}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectCommonProblems();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-xl font-medium text-[#314438] hover:bg-[#F3F6EF]"
          >
            {copy.nav.commonProblems}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenFamily();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-xl font-medium text-[#314438] hover:bg-[#F3F6EF]"
          >
            {copy.nav.forFamily}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAbout();
            }}
            className="block w-full text-left px-3 py-2.5 rounded-xl font-medium text-[#314438] hover:bg-[#F3F6EF]"
          >
            {copy.nav.about}
          </button>
        </div>
      )}
    </header>
  );
}
