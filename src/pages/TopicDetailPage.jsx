import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, PlayCircle, Search, X } from 'lucide-react';
import { TopicIcon } from '../components/Icons';
import { TOPICS, GUIDES, WHATSAPP_CATEGORIES } from '../data/content';
import { searchGuides } from '../utils/searchGuides';
import { pickLang } from '../utils/i18n';

export default function TopicDetailPage({ lang, copy }) {
  const { topicId } = useParams();
  const topic = TOPICS.find((t) => t.id === topicId);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [query, setQuery] = useState('');

  const isWhatsApp = topic?.id === 'whatsapp';

  const topicGuides = useMemo(() => {
    if (!topic) return [];
    const list = GUIDES.filter((g) => g.topicId === topic.id);
    if (!isWhatsApp) return list;

    const scoped = list.filter(
      (g) =>
        Boolean(g.categoryId) &&
        (selectedCategory === 'all' || g.categoryId === selectedCategory)
    );
    if (!query.trim()) return scoped;
    return searchGuides(scoped, query);
  }, [topic, isWhatsApp, selectedCategory, query]);

  if (!topic) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#143D29]">
          {copy.pages.allTopicsTitle}
        </h1>
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#143D29] text-white font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.topicsSection.viewAll}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#55675C]">
        <Link to="/" className="hover:text-[#143D29] font-medium">
          {copy.nav.home}
        </Link>
        <span>/</span>
        <Link to="/topics" className="hover:text-[#143D29] font-medium">
          {copy.nav.topics}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#143D29]">{pickLang(topic, lang).title}</span>
      </nav>

      {/* Topic Header Banner */}
      <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TopicIcon name={topic.iconName} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {pickLang(topic, lang).title}
            </h1>
            <p className="text-[15.5px] text-[#3E5346] mt-1 font-medium">
              {pickLang(topic, lang).subtitle}
              {isWhatsApp && ` • ${WHATSAPP_CATEGORIES.length} ${copy.pages.categoriesLabel}`}
            </p>
          </div>
        </div>
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#D4DACB] text-sm font-semibold text-[#143D29] hover:bg-[#FAFBF8] self-start md:self-center shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.topicsSection.viewAll}</span>
        </Link>
      </div>

      {/* Categorized WhatsApp Experience */}
      {isWhatsApp ? (
        <div className="space-y-6">
          {/* Search + Category Pills */}
          <div className="space-y-3">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#5D7064] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.pages.searchTopicPlaceholder}
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-white border border-[#CFCBC0] text-sm text-[#143D29] focus:border-[#143D29] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#66776D] hover:bg-[#F0EFE9] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2 pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-[#143D29] text-white border-[#143D29]'
                    : 'bg-white text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                }`}
              >
                {copy.pages.allCategories}
              </button>
              {WHATSAPP_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#143D29] text-white border-[#143D29]'
                      : 'bg-white text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                  }`}
                >
                  {pickLang(cat, lang).title}
                </button>
              ))}
            </div>
          </div>

          {/* Render Categorized Sections */}
          <div className="space-y-6">
            {WHATSAPP_CATEGORIES.filter(
              (cat) => selectedCategory === 'all' || cat.id === selectedCategory
            ).map((cat) => {
              const items = topicGuides.filter((g) => g.categoryId === cat.id);
              if (items.length === 0) return null;

              return (
                <section
                  key={cat.id}
                  className="bg-white border border-[#E5E2D8] rounded-3xl overflow-hidden shadow-2xs"
                >
                  <div className="px-5 sm:px-7 py-4 sm:py-5 bg-[#F6F8F3] border-b border-[#E5E8DE] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#143D29]">
                        {pickLang(cat, lang).title}
                      </h2>
                      <p className="text-sm text-[#4F6257] mt-0.5">
                        {pickLang(cat, lang).desc}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#DCE2D2] text-[#284326] self-start sm:self-center shrink-0">
                      {items.length} {copy.pages.guidesCount}
                    </span>
                  </div>

                  <div className="divide-y divide-[#EFECE4]">
                    {items.map((guide) => (
                      <Link
                        key={guide.id}
                        to={`/guide/${guide.id}`}
                        className="px-5 sm:px-7 py-4 flex items-center justify-between gap-4 hover:bg-[#FAFBF8] transition-colors group"
                      >
                        <div className="min-w-0">
                          <h3 className="font-bold text-[15.5px] sm:text-[16.5px] text-[#143D29] group-hover:underline leading-snug">
                            {pickLang(guide, lang).question}
                          </h3>
                          <p className="text-sm text-[#586A5F] mt-0.5 line-clamp-2">
                            {pickLang(guide, lang).summary}
                          </p>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-[#EEF3EA] group-hover:bg-[#143D29] text-[#143D29] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}

            {topicGuides.length === 0 && (
              <div className="bg-white border border-[#E5E2D8] rounded-2xl p-8 text-center text-[#4F6257] font-medium">
                {copy.pages.noMatchingProblems}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Standard Topic Guides List */
        <div className="space-y-4">
          {topicGuides.map((guide) => (
            <Link
              key={guide.id}
              to={`/guide/${guide.id}`}
              className="block bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl p-5 sm:p-6 shadow-2xs hover:shadow-sm transition-all group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E5D44] bg-[#EEF3EA] px-3 py-1 rounded-full">
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>
                      {guide.duration} • {pickLang(guide, lang).steps.length} steps
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#143D29] group-hover:underline">
                    {pickLang(guide, lang).question}
                  </h2>
                  <p className="text-[15px] text-[#55675C]">
                    {pickLang(guide, lang).summary}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#EEF3EA] group-hover:bg-[#143D29] text-[#143D29] group-hover:text-white flex items-center justify-center shrink-0 transition-colors mt-1">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
