import React from 'react';
import { Link } from 'react-router-dom';
import { Search, UserPlus } from 'lucide-react';
import heroSeniorImg from '../assets/hero-senior.jpg';

export default function HeroSection({
  copy,
  currentUser,
  onGoToSearch,
}) {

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
        {/* Subtle decorative accent lines near phone */}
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
        <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-11 lg:py-12 md:max-w-[64%] lg:max-w-[66%] xl:max-w-3xl">
          {/* Headline */}
          <h1 className="text-[27px] sm:text-[36px] lg:text-[42px] font-extrabold tracking-tight text-[#123724] leading-[1.18] sm:leading-[1.15] mb-3 sm:mb-3.5">
            {copy.hero.titleLine1}
            <span className="sm:hidden"> </span>
            <br className="hidden sm:inline" />
            {copy.hero.titleLine2}
          </h1>

          {/* Subtitle */}
          <p className="text-[15px] sm:text-[17px] text-[#354B3E] leading-relaxed max-w-[540px] mb-6 sm:mb-7 font-medium">
            {copy.hero.subtitle}
          </p>

          {/* Hero Action Buttons: Khojein (go to search bar) + Sath Jude (only when logged out) */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-header-search="true"
              onClick={onGoToSearch}
              className="h-[48px] sm:h-[52px] px-6 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-[15px] sm:text-base inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span>{copy.nav.searchButton}</span>
            </button>

            {!currentUser && (
              <Link
                to="/login"
                className="h-[48px] sm:h-[52px] px-6 rounded-xl bg-white/95 hover:bg-white text-[#143D29] border-2 border-[#143D29] font-semibold text-[15px] sm:text-base inline-flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <UserPlus className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span>{copy.nav.joinUs}</span>
              </Link>
            )}
          </div>

          {/* Mobile photo card */}
          <div className="mt-5 md:hidden rounded-2xl overflow-hidden border border-[#DCD9CE] shadow-xs aspect-[16/9] max-h-64">
            <img
              src={heroSeniorImg}
              alt="Smiling senior woman using her smartphone comfortably at home"
              className="w-full h-full object-cover object-[center_18%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
