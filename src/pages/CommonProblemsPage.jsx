import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { TopicIcon } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';
import { searchGuides } from '../utils/searchGuides';
import { pickLang } from '../utils/i18n';

const ALLOWED_TOPIC_IDS = ['whatsapp', 'social-media', 'tv-ott', 'mobile-settings'];

export default function CommonProblemsPage({ lang, copy }) {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [selectedTopicId, setSelectedTopicId] = useState('all');
  const [filterText, setFilterText] = useState(initialQuery);

  const allowedTopics = useMemo(
    () =>
      ALLOWED_TOPIC_IDS.map((id) => TOPICS.find((t) => t.id === id)).filter(
        Boolean
      ),
    []
  );

  const allowedGuides = useMemo(
    () => GUIDES.filter((g) => ALLOWED_TOPIC_IDS.includes(g.topicId)),
    []
  );

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setFilterText(qParam);
    }
  }, [searchParams]);

  const filteredGuides = useMemo(() => {
    const topicScoped =
      selectedTopicId === 'all'
        ? allowedGuides
        : allowedGuides.filter((guide) => guide.topicId === selectedTopicId);

    if (!filterText.trim()) return topicScoped;
    return searchGuides(topicScoped, filterText);
  }, [allowedGuides, selectedTopicId, filterText]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {copy.pages.commonProblemsTitle}
            </h1>
            <p className="text-[15.5px] text-[#3E5346] mt-1.5 font-medium max-w-xl">
              {copy.pages.commonProblemsSubtitle}
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#5D7064] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={copy.pages.searchProblemsPlaceholder}
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-[#CFCBC0] text-sm text-[#143D29] focus:border-[#143D29] focus:outline-none"
            />
            {filterText && (
              <button
                type="button"
                onClick={() => setFilterText('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#66776D] hover:bg-[#F0EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Topic Filter Pills */}
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2 pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          type="button"
          onClick={() => setSelectedTopicId('all')}
          className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            selectedTopicId === 'all'
              ? 'bg-[#143D29] text-white border-[#143D29]'
              : 'bg-white text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
          }`}
        >
          {copy.pages.allFilter}
        </button>
        {allowedTopics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => setSelectedTopicId(topic.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedTopicId === topic.id
                ? 'bg-[#143D29] text-white border-[#143D29]'
                : 'bg-white text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
            }`}
          >
            {pickLang(topic, lang).title}
          </button>
        ))}
      </div>

      {/* Problems Grid */}
      {filteredGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGuides.map((guide) => {
            const topic = TOPICS.find((t) => t.id === guide.topicId);
            return (
              <Link
                key={guide.id}
                to={`/guide/${guide.id}`}
                className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl p-5 flex items-center justify-between gap-4 shadow-2xs hover:shadow-sm transition-all group"
              >
                <div className="flex items-start gap-3.5">
                  {topic && <TopicIcon name={topic.iconName} />}
                  <div>
                    <div className="text-xs font-semibold text-[#2E5D44] mb-1">
                      {topic ? pickLang(topic, lang).title : ''} • {guide.duration}
                    </div>
                    <h2 className="font-bold text-[17px] text-[#143D29] group-hover:underline leading-snug">
                      {pickLang(guide, lang).question}
                    </h2>
                    <p className="text-sm text-[#586A5F] mt-1">
                      {pickLang(guide, lang).summary}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#143D29] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E5E2D8] rounded-2xl p-8 text-center text-[#4F6257] font-medium">
          {copy.pages.noMatchingProblems}
        </div>
      )}
    </div>
  );
}
