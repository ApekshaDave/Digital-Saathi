import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Users } from 'lucide-react';
import { GUIDES, TOPICS } from '../data/content';
import { TopicIcon } from '../components/Icons';

export default function FamilyPage({ lang, copy }) {
  const recommendedGuides = GUIDES.slice(0, 4);

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#E7EEE0] border border-[#D5E0CA] rounded-3xl p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#143D29] shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {copy.familyModal.title}
            </h1>
            <p className="text-[16px] text-[#354B3E] mt-1.5 font-medium">
              {copy.familyModal.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Gentle Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {copy.familyModal.tips.map((tip, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl border border-[#E4E1D6] shadow-2xs space-y-3"
          >
            <span className="w-9 h-9 rounded-full bg-[#143D29] text-white font-bold text-base flex items-center justify-center">
              {idx + 1}
            </span>
            <h2 className="font-bold text-[#143D29] text-[18px] leading-snug">
              {tip.title}
            </h2>
            <p className="text-[15px] text-[#4F6257] leading-relaxed">
              {tip.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Guides to Share with Parents */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#143D29]">
          {copy.faqSection.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendedGuides.map((guide) => {
            const topic = TOPICS.find((t) => t.id === guide.topicId);
            return (
              <Link
                key={guide.id}
                to={`/guide/${guide.id}`}
                className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] rounded-2xl p-5 flex items-center justify-between gap-4 transition-colors group"
              >
                <div className="flex items-start gap-3.5">
                  {topic && <TopicIcon name={topic.iconName} />}
                  <div>
                    <div className="font-bold text-[#143D29] group-hover:underline">
                      {guide[lang].question}
                    </div>
                    <div className="text-sm text-[#586A5F] mt-1">
                      {guide[lang].summary}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#143D29] shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
