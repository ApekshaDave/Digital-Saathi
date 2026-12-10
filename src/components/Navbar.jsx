import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ArrowRight,
  LogOut,
  MessageSquareHeart,
  Type,
  Globe,
} from 'lucide-react';
import { DigitalSaathiLogo, TopicIcon } from './Icons';
import UserAvatar from './UserAvatar';
import { GUIDES } from '../data/content';
import { searchGuides } from '../utils/searchGuides';

export default function Navbar({
  lang,
  setLang,
  copy,
  topics,
  currentUser,
  onSignOut,
  largeText,
  setLargeText,
  searchOpen,
  setSearchOpen,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const userMenuRef = useRef(null);
  const searchContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const path = location.pathname;
  const isHome = path === '/';
  const isTopics =
    path.startsWith('/topics') ||
    path.startsWith('/guide') ||
    path.startsWith('/common-problems');
  const isCommon = path.startsWith('/common-problems');
  const isFamily = path.startsWith('/family');
  const isAbout = path.startsWith('/about');

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target) &&
        !e.target.closest?.('[data-open-header-search]')
      ) {
        setSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const headerSearchResults = useMemo(() => {
    if (!headerQuery.trim()) return [];
    return searchGuides(GUIDES, headerQuery, { maxResults: 6 });
  }, [headerQuery]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = headerQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    setHeaderQuery('');
    navigate(`/common-problems?q=${encodeURIComponent(q)}`);
  }

  const navLinkClass = (isActive) =>
    `relative py-2 text-[15px] font-medium transition-colors cursor-pointer ${
      isActive
        ? 'text-[#143D29] font-semibold'
        : 'text-[#314438] hover:text-[#143D29]'
    }`;

  return (
    <header
      ref={searchContainerRef}
      className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E7E4DA]"
    >
      <div className="max-w-[1200px] mx-auto px-3.5 sm:px-6 lg:px-8 h-[66px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 text-left group min-w-0"
        >
          <DigitalSaathiLogo className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 transition-transform group-hover:scale-105" />
          <div className="leading-tight truncate">
            <div className="text-[16.5px] sm:text-[19px] font-bold tracking-tight text-[#143D29] truncate">
              {copy.brandName}
            </div>
            <div className="text-[10.5px] sm:text-[11.5px] font-medium text-[#5A6C61] truncate">
              {copy.brandTagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <Link to="/" className={navLinkClass(isHome)}>
            {copy.nav.home}
            {isHome && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#143D29] rounded-full" />
            )}
          </Link>

          {/* Madad ke Topics dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`${navLinkClass(isTopics)} inline-flex items-center gap-1`}
              aria-expanded={dropdownOpen}
            >
              {copy.nav.topics}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
              {isTopics && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#143D29] rounded-full" />
              )}
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-[#E4E1D6] p-2 z-50">
                <div className="grid grid-cols-2 gap-1.5 mb-1.5">
                  <Link
                    to="/topics"
                    className="block px-3 py-2 rounded-xl bg-[#F3F6EF] text-xs font-bold text-[#143D29] hover:bg-[#E7EFE0] text-center"
                  >
                    {copy.topicsSection.viewAll}
                  </Link>
                  <Link
                    to="/common-problems"
                    className={`block px-3 py-2 rounded-xl text-xs font-bold text-center transition-colors ${
                      isCommon
                        ? 'bg-[#143D29] text-white'
                        : 'bg-[#EEF3EA] text-[#143D29] hover:bg-[#DCE7D4]'
                    }`}
                  >
                    {copy.nav.commonProblems}
                  </Link>
                </div>
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate(`/topics/${topic.id}`);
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

          <Link to="/family" className={navLinkClass(isFamily)}>
            {copy.nav.forFamily}
            {isFamily && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#143D29] rounded-full" />
            )}
          </Link>

          <Link to="/about" className={navLinkClass(isAbout)}>
            {copy.nav.about}
            {isAbout && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#143D29] rounded-full" />
            )}
          </Link>
        </nav>

        {/* Right Controls: Search + Language Pill + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setDropdownOpen(false);
              setUserMenuOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={copy.nav.searchButton}
            aria-expanded={searchOpen}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              searchOpen
                ? 'bg-[#143D29] text-white border-[#143D29]'
                : 'bg-white text-[#143D29] border-[#DCD9CE] hover:border-[#143D29]'
            }`}
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">{copy.nav.searchButton}</span>
          </button>

          <div
            className="inline-flex items-center bg-white border border-[#DCD9CE] rounded-full p-0.5 sm:p-1 shadow-2xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('hinglish')}
              className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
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
              className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#143D29] text-white shadow-xs'
                  : 'text-[#314438] hover:text-[#143D29]'
              }`}
            >
              English
            </button>
          </div>

          {/* Logged-in User Logo & Menu (Font size, Feedback form, Logout) */}
          {currentUser && (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(false);
                  setUserMenuOpen((prev) => !prev);
                }}
                aria-label={`Account menu for ${currentUser.name}`}
                aria-expanded={userMenuOpen}
                title={currentUser.name}
                className="rounded-full shadow-xs ring-2 ring-[#DCE5D4] hover:ring-[#143D29] cursor-pointer transition-transform active:scale-95 flex items-center justify-center"
              >
                <UserAvatar user={currentUser} className="w-9 h-9 sm:w-10 sm:h-10" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-[#E4E1D6] p-3.5 z-50 space-y-3">
                  {/* User Greeting */}
                  <div className="pb-2.5 border-b border-[#EFECE4] flex items-center gap-3">
                    <UserAvatar user={currentUser} className="w-10 h-10" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#143D29] truncate">
                        Namaste, {currentUser.name}
                      </div>
                      <div className="text-xs text-[#5A6C61] truncate">
                        {currentUser.ageGroup} • {currentUser.phoneType}
                      </div>
                    </div>
                  </div>

                  {/* 1. Language Selection */}
                  <div className="flex items-center justify-between gap-2 px-1">
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#143D29]">
                      <Globe className="w-4 h-4 text-[#2E6F4E]" />
                      <span>{copy.nav.languageLabel}</span>
                    </div>
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLang('hinglish')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                          lang === 'hinglish'
                            ? 'bg-[#143D29] text-white border-[#143D29]'
                            : 'bg-[#FAF9F5] text-[#143D29] border-[#CFCBC0]'
                        }`}
                      >
                        Hinglish
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                          lang === 'en'
                            ? 'bg-[#143D29] text-white border-[#143D29]'
                            : 'bg-[#FAF9F5] text-[#143D29] border-[#CFCBC0]'
                        }`}
                      >
                        English
                      </button>
                    </div>
                  </div>

                  {/* 2. Font Size Increasing */}
                  <div className="flex items-center justify-between gap-2 px-1 border-t border-[#EFECE4] pt-2.5">
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#143D29]">
                      <Type className="w-4 h-4 text-[#2E6F4E]" />
                      <span>{copy.footer.textSize}</span>
                    </div>
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setLargeText(false)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                          !largeText
                            ? 'bg-[#143D29] text-white border-[#143D29]'
                            : 'bg-[#FAF9F5] text-[#143D29] border-[#CFCBC0]'
                        }`}
                      >
                        {copy.footer.normal}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLargeText(true)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                          largeText
                            ? 'bg-[#143D29] text-white border-[#143D29]'
                            : 'bg-[#FAF9F5] text-[#143D29] border-[#CFCBC0]'
                        }`}
                      >
                        {copy.footer.large}
                      </button>
                    </div>
                  </div>

                  {/* 3. Feedback Page Link */}
                  <div className="border-t border-[#EFECE4] pt-2.5">
                    <Link
                      to="/feedback"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-[#F3F6EF] text-sm font-semibold text-[#143D29]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageSquareHeart className="w-4 h-4 text-[#2E6F4E]" />
                        <span>{copy.nav.feedbackLink}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#2E6F4E]" />
                    </Link>
                  </div>

                  {/* 4. Logout */}
                  <div className="border-t border-[#EFECE4] pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-sm font-bold text-[#991B1B] cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{copy.footer.signOut}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-[#DCD9CE] bg-white text-[#143D29] cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Header Search Bar */}
      {searchOpen && (
        <div className="bg-white border-t border-[#E7E4DA] shadow-lg">
          <div className="max-w-[1200px] mx-auto px-3.5 sm:px-6 lg:px-8 py-3">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#5D7064] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setSearchOpen(false);
                  }}
                  placeholder={copy.nav.searchPlaceholder}
                  aria-label={copy.nav.searchPlaceholder}
                  className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#FAF9F5] border border-[#CFCBC0] text-sm sm:text-[15px] text-[#143D29] placeholder:text-[#748278] focus:bg-white focus:border-[#143D29] focus:outline-none"
                />
                {headerQuery && (
                  <button
                    type="button"
                    onClick={() => setHeaderQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#66776D] hover:bg-[#EAE7DD] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="h-11 px-4 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white text-sm font-semibold shrink-0 cursor-pointer"
              >
                {copy.nav.searchButton}
              </button>
            </form>

            {headerQuery.trim().length > 0 && (
              <div className="mt-2.5 space-y-1 max-h-72 overflow-y-auto">
                {headerSearchResults.length > 0 ? (
                  headerSearchResults.map((guide) => (
                    <button
                      key={guide.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setHeaderQuery('');
                        navigate(`/guide/${guide.id}`);
                      }}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#F1F5EC] text-left transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="font-semibold text-[#143D29] text-[15px]">
                          {guide[lang].question}
                        </div>
                        <div className="text-xs sm:text-sm text-[#586A5F]">
                          {guide[lang].summary}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#143D29] shrink-0" />
                    </button>
                  ))
                ) : (
                  <div className="p-2 text-sm text-[#5E7065]">
                    {copy.hero.noResultsTitle} — {copy.hero.noResultsDesc}{' '}
                    <span className="inline-flex flex-wrap gap-1.5 mt-1.5">
                      {topics.slice(0, 4).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setHeaderQuery('');
                            navigate(`/topics/${t.id}`);
                          }}
                          className="px-2.5 py-1 rounded-full bg-[#EEF3EA] hover:bg-[#DCE7D4] text-xs font-semibold text-[#143D29] cursor-pointer"
                        >
                          {t[lang].title}
                        </button>
                      ))}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E7E4DA] px-4 py-3 space-y-1 shadow-lg max-h-[calc(100vh-66px)] overflow-y-auto">
          <Link
            to="/"
            className={`block px-3.5 py-2.5 rounded-xl font-semibold ${
              isHome ? 'bg-[#EEF3EA] text-[#143D29]' : 'text-[#314438] hover:bg-[#F3F6EF]'
            }`}
          >
            {copy.nav.home}
          </Link>
          <Link
            to="/topics"
            className={`block px-3.5 py-2.5 rounded-xl font-semibold ${
              isTopics && !isCommon ? 'bg-[#EEF3EA] text-[#143D29]' : 'text-[#314438] hover:bg-[#F3F6EF]'
            }`}
          >
            {copy.nav.topics}
          </Link>
          <Link
            to="/common-problems"
            className={`block pl-7 pr-3.5 py-2 rounded-xl text-sm font-semibold ${
              isCommon ? 'bg-[#EEF3EA] text-[#143D29]' : 'text-[#4A5E53] hover:bg-[#F3F6EF]'
            }`}
          >
            ↳ {copy.nav.commonProblems}
          </Link>
          <Link
            to="/family"
            className={`block px-3.5 py-2.5 rounded-xl font-semibold ${
              isFamily ? 'bg-[#EEF3EA] text-[#143D29]' : 'text-[#314438] hover:bg-[#F3F6EF]'
            }`}
          >
            {copy.nav.forFamily}
          </Link>
          <Link
            to="/about"
            className={`block px-3.5 py-2.5 rounded-xl font-semibold ${
              isAbout ? 'bg-[#EEF3EA] text-[#143D29]' : 'text-[#314438] hover:bg-[#F3F6EF]'
            }`}
          >
            {copy.nav.about}
          </Link>
        </div>
      )}
    </header>
  );
}
