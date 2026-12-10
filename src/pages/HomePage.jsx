import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  List,
  Check,
  Users,
  LayoutGrid,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { TopicIcon, PhoneThumbnail } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';

export default function HomePage({ lang, copy }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const featuredGuides = useMemo(() => GUIDES.filter((g) => g.featured), []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);

    return GUIDES.filter((guide) => {
      const text = [
        guide.hinglish.question,
        guide.hinglish.summary,
        guide.en.question,
        guide.en.summary,
        ...guide.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.some((token) => text.includes(token));
    }).slice(0, 5);
  }, [searchQuery]);

  const stepIcons = [Search, List, Check];

  return (
    <>
      <HeroSection
        copy={copy}
        lang={lang}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        onSelectGuide={(guide) => navigate(`/guide/${guide.id}`)}
        onOpenVoice={() => navigate('/voice')}
        topics={TOPICS}
        onSelectTopic={(topic) => navigate(`/topics/${topic.id}`)}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-9">
        {/* 1. Topics Section */}
        <section aria-labelledby="topics-heading">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2
              id="topics-heading"
              className="text-[21px] sm:text-[23px] font-bold text-[#143D29] tracking-tight"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {TOPICS.map((topic) => (
              <Link
                key={topic.id}
                to={`/topics/${topic.id}`}
                className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl px-4 py-3.5 flex items-center gap-3.5 text-left shadow-2xs hover:shadow-sm transition-all group"
              >
                <TopicIcon name={topic.iconName} />
                <div className="min-w-0">
                  <div className="font-bold text-[16px] text-[#143D29] group-hover:text-[#0F3120] truncate">
                    {topic[lang].title}
                  </div>
                  <div className="text-[13px] text-[#55675C] truncate">
                    {topic[lang].subtitle}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 2. How It Works + Family Useful Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-8 bg-white border border-[#E5E2D8] rounded-2xl p-5 sm:p-6 shadow-2xs">
            <h2 className="text-[20px] sm:text-[21px] font-bold text-[#143D29] mb-4">
              {copy.howItWorks.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {copy.howItWorks.steps.map((step, index) => {
                const IconComp = stepIcons[index];
                return (
                  <div key={step.num} className="flex items-start gap-3">
                    <div className="relative w-11 h-11 rounded-full bg-[#EEF3EA] border border-[#DCE5D4] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComp className="w-5 h-5 text-[#143D29]" strokeWidth={2} />
                      <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#143D29] text-white text-[11px] font-bold flex items-center justify-center shadow-2xs">
                        {step.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[15.5px] text-[#143D29] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[13px] text-[#55675C] leading-relaxed mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Link
            to="/family"
            className="lg:col-span-4 bg-[#E9EFE1] hover:bg-[#E2EBD7] border border-[#D7E2CA] rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 text-left transition-colors group"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#DCE6D1] flex items-center justify-center shrink-0 mt-0.5">
                <Users className="w-5 h-5 text-[#143D29]" strokeWidth={2} />
              </div>
              <div>
                <h2 className="font-bold text-[17.5px] text-[#143D29] leading-snug">
                  {copy.familyCard.heading}
                </h2>
                <p className="text-[13.5px] text-[#3E5346] leading-relaxed mt-1.5">
                  {copy.familyCard.desc}
                </p>
              </div>
            </div>

            <span className="w-9 h-9 rounded-full bg-[#143D29] text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </section>

        {/* 3. Commonly Asked Questions Section */}
        <section aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="text-[21px] sm:text-[23px] font-bold text-[#143D29] tracking-tight mb-4"
          >
            {copy.faqSection.heading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.id}
                to={`/guide/${guide.id}`}
                className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl p-3 flex items-center gap-3.5 text-left shadow-2xs hover:shadow-sm transition-all group relative"
              >
                <PhoneThumbnail type={guide.thumbnailType} />
                <div className="pr-5">
                  <div className="font-bold text-[15px] text-[#143D29] leading-snug">
                    {guide[lang].question}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#344A3D] absolute bottom-3 right-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}

            <Link
              to="/common-problems"
              className="bg-[#EFECE1] hover:bg-[#E7E3D4] border border-[#DFDBD0] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E3E7D8] flex items-center justify-center shrink-0">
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
      </div>
    </>
  );
}
