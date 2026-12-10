import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react';
import { TopicIcon } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';
import { pickLang } from '../utils/i18n';

const AAM_PROBLEM_TOPICS = ['whatsapp', 'mobile-settings', 'tv-ott', 'social-media'];

export default function TopicsPage({ lang, copy }) {
  const quickCommonGuides = useMemo(() => {
    return AAM_PROBLEM_TOPICS.map((topicId) =>
      GUIDES.find((g) => g.topicId === topicId && (topicId !== 'whatsapp' || g.categoryId))
    ).filter(Boolean);
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
            {copy.pages.allTopicsTitle}
          </h1>
          <p className="text-[15.5px] text-[#3E5346] mt-2 max-w-2xl font-medium">
            {copy.pages.allTopicsSubtitle}
          </p>
        </div>
      </div>

      {/* All Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TOPICS.map((topic) => {
          const topicGuides = GUIDES.filter(
            (g) => g.topicId === topic.id && (topic.id !== 'whatsapp' || g.categoryId)
          );

          return (
            <div
              key={topic.id}
              className="bg-white border border-[#E5E2D8] rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <TopicIcon name={topic.iconName} />
                    <div>
                      <h2 className="text-xl font-bold text-[#143D29]">
                        {pickLang(topic, lang).title}
                      </h2>
                      <p className="text-sm text-[#55675C]">
                        {pickLang(topic, lang).subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F2F4ED] text-[#284326] shrink-0">
                    {topicGuides.length} {copy.pages.guidesCount}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-t border-[#EFECE4] pt-4">
                  {topicGuides.slice(0, 4).map((guide) => (
                    <Link
                      key={guide.id}
                      to={`/guide/${guide.id}`}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#F3F6EE] text-[#143D29] font-medium text-[15px] transition-colors group"
                    >
                      <span>{pickLang(guide, lang).question}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 text-[#2E5D44] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to={`/topics/${topic.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#143D29] hover:underline self-start"
              >
                <span>{pickLang(topic, lang).title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Small Aam Problems Section */}
      <section
        aria-labelledby="aam-problems-section-heading"
        className="bg-[#FAF8F2] border border-[#E5E2D8] rounded-3xl p-5 sm:p-7 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E1E5D6] flex items-center justify-center shrink-0">
              <LayoutGrid className="w-5 h-5 text-[#143D29]" />
            </div>
            <div>
              <h2
                id="aam-problems-section-heading"
                className="text-lg sm:text-xl font-bold text-[#143D29]"
              >
                {copy.nav.commonProblems}
              </h2>
              <p className="text-xs sm:text-sm text-[#55675C]">
                {copy.pages.commonProblemsSubtitle}
              </p>
            </div>
          </div>

          <Link
            to="/common-problems"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            <span>{copy.faqSection.moreProblems}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickCommonGuides.map((guide) => {
            const topic = TOPICS.find((t) => t.id === guide.topicId);
            return (
              <Link
                key={guide.id}
                to={`/guide/${guide.id}`}
                className="bg-white border border-[#E5E2D8] hover:border-[#143D29] rounded-2xl p-4 flex flex-col justify-between gap-2.5 transition-all group"
              >
                <div>
                  {topic && (
                    <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF3EA] text-[#143D29] mb-2">
                      {pickLang(topic, lang).title}
                    </span>
                  )}
                  <div className="text-sm sm:text-[15px] font-bold text-[#143D29] leading-snug">
                    {pickLang(guide, lang).question}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E5D44]">
                  <span>{copy.pages.readGuide}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
