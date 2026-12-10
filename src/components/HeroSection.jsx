import React from 'react';
import { Headphones, Search, Mic, ArrowRight, X } from 'lucide-react';
import heroSeniorImg from '../assets/hero-senior.jpg';

export default function HeroSection({
  copy,
  lang,
  searchQuery,
  setSearchQuery,
  searchResults,
  onSelectGuide,
  onOpenVoice,
  topics,
  onSelectTopic,
}) {
  const showResultsDropdown = searchQuery.trim().length > 0;

  return (
    <section className="relative overflow-hidden bg-[#EFECE3]">
      {/* Full-bleed right-side senior photo stretched cleanly to the right viewport edge */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[64%] lg:w-[58%] xl:w-[55%] pointer-events-none select-none overflow-hidden">
        <img
          src={heroSeniorImg}
          alt="Smiling senior woman using her smartphone comfortably at home"
          className="w-full h-full object-cover object-[center_20%] scale-[1.03]"
        />
        {/* Smooth left-to-right gradient mask blending seamlessly into #EFECE3 with no hard vertical cut */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #EFECE3 0%, rgba(239,236,227,0.96) 16%, rgba(239,236,227,0.68) 34%, rgba(239,236,227,0.18) 56%, rgba(239,236,227,0) 76%)',
          }}
        />
        {/* Soft top & bottom fade into the page background so there is no harsh straight line */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(239,236,227,0.2) 0%, rgba(239,236,227,0) 14%, rgba(247,245,238,0) 80%, #F7F5EE 100%)',
          }}
        />
        {/* Subtle decorative voice/sparkle lines near phone */}
        <svg
          viewBox="0 0 60 60"
          className="absolute left-[38%] top-[34%] w-11 h-11 text-[#FFFDF7] drop-shadow-xs"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 32L4 28M19 20L12 10M30 14L31 3"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {/* Full-width bottom soft fade blending hero into main page background */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(247,245,238,0) 0%, #F7F5EE 100%)',
        }}
      />

      {/* Centered content container aligned with rest of page */}
      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Hero Content */}
        <div className="px-4 sm:px-6 lg:px-8 py-9 sm:py-11 lg:py-12 max-w-3xl">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5ECD0] border border-[#D4DFB4] text-[#284326] text-[13.5px] font-semibold mb-4 shadow-2xs">
            <Headphones className="w-4 h-4 text-[#1E442D]" strokeWidth={2.2} />
            <span>{copy.hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold tracking-tight text-[#123724] leading-[1.15] mb-3.5">
            {copy.hero.titleLine1}
            <br />
            {copy.hero.titleLine2}
          </h1>

          {/* Subtitle */}
          <p className="text-[16px] sm:text-[17px] text-[#354B3E] leading-relaxed max-w-[540px] mb-6 font-medium">
            {copy.hero.subtitle}
          </p>

          {/* Search Bar + Voice Button */}
          <div className="relative max-w-[710px]">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-[#5D7064] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.hero.searchPlaceholder}
                  aria-label={copy.hero.searchPlaceholder}
                  className="w-full h-[52px] pl-11 pr-10 rounded-xl bg-white border border-[#CFCBC0] text-[15px] text-[#143D29] placeholder:text-[#748278] shadow-xs focus:border-[#143D29] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#66776D] hover:bg-[#F0EFE9] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenVoice}
                className="h-[52px] px-5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] active:scale-[0.99] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 shadow-sm transition-all shrink-0 cursor-pointer"
              >
                <Mic className="w-5 h-5" />
                <span>{copy.hero.voiceButton}</span>
              </button>
            </div>

            {/* Live Search Results Dropdown */}
            {showResultsDropdown && (
              <div className="mt-2 bg-white rounded-2xl border border-[#DCD9CE] shadow-xl p-3 z-30">
                {searchResults.length > 0 ? (
                  <div className="space-y-1.5">
                    {searchResults.map((guide) => (
                      <button
                        key={guide.id}
                        type="button"
                        onClick={() => {
                          onSelectGuide(guide);
                          setSearchQuery('');
                        }}
                        className="w-full flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-[#F1F5EC] text-left transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="font-semibold text-[#143D29] text-[15.5px]">
                            {guide[lang].question}
                          </div>
                          <div className="text-sm text-[#586A5F]">
                            {guide[lang].summary}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#143D29] shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-2">
                    <div className="font-semibold text-[#143D29] text-sm mb-1">
                      {copy.hero.noResultsTitle}
                    </div>
                    <p className="text-xs text-[#5E7065] mb-2.5">
                      {copy.hero.noResultsDesc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {topics.slice(0, 4).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            onSelectTopic(t);
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#EEF3EA] hover:bg-[#DCE7D4] text-xs font-semibold text-[#143D29] cursor-pointer"
                        >
                          {t[lang].title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile photo card */}
          <div className="mt-6 md:hidden rounded-2xl overflow-hidden border border-[#DCD9CE] shadow-xs max-h-56">
            <img
              src={heroSeniorImg}
              alt="Smiling senior woman using her smartphone comfortably at home"
              className="w-full h-56 object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
