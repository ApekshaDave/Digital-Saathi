import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, LayoutGrid } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { TopicIcon, PhoneThumbnail } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';
import { pickLang } from '../utils/i18n';

export default function HomePage({ lang, copy, currentUser, onGoToSearch }) {
  const featuredGuides = useMemo(() => GUIDES.filter((g) => g.featured), []);

  const homeTopics = useMemo(() => {
    const order = ['whatsapp', 'mobile-settings', 'tv-ott', 'social-media'];
    return order
      .map((id) => TOPICS.find((t) => t.id === id))
      .filter(Boolean);
  }, []);

  return (
    <>
      <HeroSection
        copy={copy}
        currentUser={currentUser}
        onGoToSearch={onGoToSearch}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12 sm:space-y-16">
        {/* 1. Open, Airy "Kaise kaam karta hai?" Flow (no outer/inner boxes) */}
        <section aria-labelledby="how-it-works-heading">
          <h2
            id="how-it-works-heading"
            className="text-[21px] sm:text-[24px] font-bold text-[#143D29] tracking-tight mb-6"
          >
            {copy.howItWorks.heading}
          </h2>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Subtle connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-12 right-24 h-px bg-[#DCE1D5]"
            />

            {copy.howItWorks.steps.map((step) => (
              <div key={step.num} className="relative flex md:flex-col items-start gap-4 md:gap-3">
                <span className="relative z-10 w-10 h-10 rounded-full bg-[#143D29] text-white text-base font-bold flex items-center justify-center shrink-0 shadow-xs ring-4 ring-[#F7F5EE]">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-bold text-[17px] text-[#143D29] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] text-[#55675C] leading-relaxed mt-1">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Open Topics Grid (borderless, calm surface) */}
        <section aria-labelledby="topics-heading">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2
              id="topics-heading"
              className="text-[21px] sm:text-[24px] font-bold text-[#143D29] tracking-tight"
            >
              {copy.topicsSection.heading}
            </h2>
            <Link
              to="/topics"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#143D29] hover:underline underline-offset-4 shrink-0"
            >
              <span>{copy.topicsSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {homeTopics.map((topic) => (
              <Link
                key={topic.id}
                to={`/topics/${topic.id}`}
                className="bg-white/70 hover:bg-white rounded-2xl px-4 py-4 flex items-center gap-3.5 text-left hover:shadow-md transition-all group"
              >
                <TopicIcon name={topic.iconName} />
                <div className="min-w-0">
                  <div className="font-bold text-[16px] text-[#143D29] group-hover:text-[#0F3120] truncate">
                    {pickLang(topic, lang).title}
                  </div>
                  <div className="text-[13.5px] text-[#55675C] truncate">
                    {pickLang(topic, lang).subtitle}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Commonly Asked Questions Section */}
        <section aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="text-[21px] sm:text-[24px] font-bold text-[#143D29] tracking-tight mb-5"
          >
            {copy.faqSection.heading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.id}
                to={`/guide/${guide.id}`}
                className="bg-white/80 hover:bg-white rounded-2xl p-3.5 flex items-center gap-3.5 text-left hover:shadow-md transition-all group"
              >
                <PhoneThumbnail type={guide.thumbnailType} />
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                  <div className="font-bold text-[15px] text-[#143D29] leading-snug">
                    {pickLang(guide, lang).question}
                  </div>
                  <div className="flex justify-end">
                    <ArrowRight className="w-4 h-4 text-[#344A3D] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}

            <Link
              to="/common-problems"
              className="bg-[#EDEAE0]/85 hover:bg-[#E7E3D4] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E1E5D6] flex items-center justify-center shrink-0">
                  <LayoutGrid className="w-5 h-5 text-[#143D29]" />
                </div>
                <span className="font-bold text-[15.5px] text-[#143D29]">
                  {copy.faqSection.moreProblems}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#143D29] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        {/* 4. Calm Full-Width Family Banner */}
        <section>
          <Link
            to="/family"
            className="bg-[#E9EFE1]/85 hover:bg-[#E2EBD7] rounded-3xl px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left transition-colors group"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-[#143D29]" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-bold text-[18px] sm:text-[19px] text-[#143D29] leading-snug">
                  {copy.familyCard.heading}
                </h2>
                <p className="text-[14px] sm:text-[15px] text-[#3E5346] leading-relaxed mt-0.5">
                  {copy.familyCard.desc}
                </p>
              </div>
            </div>

            <span className="w-10 h-10 rounded-full bg-[#143D29] text-white flex items-center justify-center shrink-0 self-end sm:self-center transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </section>
      </div>
    </>
  );
}
