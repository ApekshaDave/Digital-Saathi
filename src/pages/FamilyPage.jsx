import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Compass,
  Smartphone,
} from 'lucide-react';
import familyHelpImg from '../assets/family-help.jpg';
import { TopicIcon } from '../components/Icons';
import { TOPICS } from '../data/content';
import { pickLang } from '../utils/i18n';

export default function FamilyPage({ lang, copy }) {
  const f = copy.familyPage;

  const compactTopics = useMemo(() => {
    const order = ['whatsapp', 'mobile-settings', 'wifi', 'online-safety'];
    return order
      .map((id) => TOPICS.find((t) => t.id === id))
      .filter(Boolean);
  }, []);

  const stepIcons = [MessageCircle, Compass, Smartphone];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14 sm:space-y-20">
      {/* 1. Hero Section: Two-column Left (Copy + CTA) / Right (Photograph) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#143D29] leading-[1.18] tracking-tight">
            {f.heroHeading}
          </h1>

          <p className="text-[16.5px] sm:text-[18px] text-[#354B3E] leading-relaxed font-medium max-w-xl">
            {f.heroDesc}
          </p>

          <div className="pt-2">
            <Link
              to="/common-problems"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-[15.5px] shadow-xs transition-colors"
            >
              <span>{f.heroCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden shadow-sm bg-[#EAE6DC]">
            <img
              src={familyHelpImg}
              alt="Indian adult daughter calmly guiding her elderly mother on a smartphone at home"
              className="w-full h-auto object-cover block"
            />
          </div>
        </div>
      </section>

      {/* 2. How Family Can Help: Three horizontal steps with minimal icons and subtle separators */}
      <section aria-labelledby="family-how-heading" className="space-y-8">
        <h2
          id="family-how-heading"
          className="text-[22px] sm:text-[26px] font-bold text-[#143D29] tracking-tight"
        >
          {f.howHelpHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFDCD0] border-t border-b border-[#DFDCD0]">
          {f.howHelpSteps.map((step, idx) => {
            const IconComp = stepIcons[idx];
            return (
              <div
                key={step.num}
                className="py-6 md:py-7 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-wider text-[#2E6F4E]">
                    {step.num}
                  </span>
                  <IconComp
                    className="w-5 h-5 text-[#4A6355]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-[18.5px] font-bold text-[#143D29] leading-snug">
                  {step.title}
                </h3>

                <p className="text-[15.5px] text-[#4A5E53] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Common Problems: Four compact category cards + simple CTA */}
      <section aria-labelledby="family-common-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="family-common-heading"
            className="text-[22px] sm:text-[26px] font-bold text-[#143D29] tracking-tight"
          >
            {f.commonHeading}
          </h2>

          <Link
            to="/common-problems"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#143D29] hover:underline underline-offset-4 self-start sm:self-auto shrink-0"
          >
            <span>{f.commonCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {compactTopics.map((topic) => (
            <Link
              key={topic.id}
              to={`/topics/${topic.id}`}
              className="bg-white/80 hover:bg-white border border-[#E6E3DA] rounded-2xl px-4 py-4 flex items-center gap-3.5 hover:shadow-sm transition-all group"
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

      {/* 4. Closing Section */}
      <section className="bg-[#E9EFE1]/85 rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center space-y-6">
        <h2 className="text-[22px] sm:text-[28px] font-bold text-[#143D29] leading-snug max-w-2xl mx-auto">
          {f.closingHeading}
        </h2>

        <div>
          <Link
            to="/topics"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-[15.5px] shadow-xs transition-colors"
          >
            <span>{f.closingCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
