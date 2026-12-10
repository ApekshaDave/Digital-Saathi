import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DigitalSaathiLogo, TopicIcon } from '../components/Icons';

export default function AboutPage({ copy }) {
  const about = copy.aboutPage;

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Back Link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{copy.pages.backHome}</span>
      </Link>

      {/* Hero Story Section */}
      <section className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-9 space-y-5">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#143D29] leading-tight">
          {about.headline}
        </h1>

        <div className="space-y-3.5 text-[16px] sm:text-[17.5px] text-[#284033] leading-relaxed">
          {about.introParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <p className="text-lg sm:text-xl font-bold text-[#143D29] pt-1">
          {about.introHighlight}
        </p>
      </section>

      {/* Humara Purpose */}
      <section className="bg-white border border-[#E5E2D8] rounded-3xl p-6 sm:p-9 shadow-2xs space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#143D29]">
          {about.purposeHeading}
        </h2>
        <div className="space-y-3.5 text-[16px] sm:text-[17px] text-[#2F4539] leading-relaxed">
          {about.purposeParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* Hum aapki kis tarah madad karte hain? */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#143D29]">
          {about.helpHeading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {about.helpItems.map((item) => (
            <Link
              key={item.topicId}
              to={`/topics/${item.topicId}`}
              className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl p-5 flex items-start gap-4 shadow-2xs hover:shadow-sm transition-all group"
            >
              <TopicIcon name={item.iconName} />
              <div className="space-y-1">
                <h3 className="font-bold text-[17px] text-[#143D29] group-hover:underline">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#4F6257] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Digital Saathi Matters */}
      <section className="bg-[#FAF8F2] border border-[#E5E2D8] rounded-3xl p-6 sm:p-9 space-y-5">
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-[#143D29]">
            {about.mattersHeading}
          </h2>
          <p className="text-[16px] sm:text-[17px] text-[#2F4539] leading-relaxed">
            {about.mattersDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {about.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E0DDD2] rounded-2xl p-5 sm:p-6 space-y-1.5"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#143D29]">
                {stat.value}
              </div>
              <p className="text-[15px] text-[#475B50] leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs sm:text-sm italic text-[#5B6E63]">
          {about.sourceNote}
        </p>
      </section>

      {/* Humara Sapna + Sign Off */}
      <section className="bg-[#E9EFE1] border border-[#D7E2CA] rounded-3xl p-6 sm:p-9 space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-[#143D29]">
          {about.dreamHeading}
        </h2>

        <div className="space-y-3.5 text-[16px] sm:text-[17px] text-[#284033] leading-relaxed">
          {about.dreamParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <p className="text-lg sm:text-xl font-bold text-[#143D29]">
          {about.dreamHighlight}
        </p>

        <div className="pt-4 border-t border-[#D1DCC3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <DigitalSaathiLogo className="w-10 h-10 shrink-0" />
            <div>
              <div className="text-lg font-extrabold text-[#143D29]">
                {about.signOffTitle}
              </div>
              <div className="text-sm font-semibold text-[#3B5546]">
                {about.signOffTagline}
              </div>
            </div>
          </div>

          <Link
            to="/topics"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-sm self-start sm:self-center"
          >
            <span>{copy.topicsSection.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
