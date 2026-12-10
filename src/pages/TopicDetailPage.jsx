import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react';
import { TopicIcon } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';

export default function TopicDetailPage({ lang, copy }) {
  const { topicId } = useParams();
  const topic = TOPICS.find((t) => t.id === topicId);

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

  const topicGuides = GUIDES.filter((g) => g.topicId === topic.id);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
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
        <span className="font-semibold text-[#143D29]">{topic[lang].title}</span>
      </nav>

      {/* Topic Header Banner */}
      <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TopicIcon name={topic.iconName} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {topic[lang].title}
            </h1>
            <p className="text-[15.5px] text-[#3E5346] mt-1 font-medium">
              {topic[lang].subtitle}
            </p>
          </div>
        </div>
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#D4DACB] text-sm font-semibold text-[#143D29] hover:bg-[#FAFBF8] self-start sm:self-center"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.topicsSection.viewAll}</span>
        </Link>
      </div>

      {/* Guides List */}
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
                    {guide.duration} • {guide[lang].steps.length} steps
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#143D29] group-hover:underline">
                  {guide[lang].question}
                </h2>
                <p className="text-[15px] text-[#55675C]">
                  {guide[lang].summary}
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#EEF3EA] group-hover:bg-[#143D29] text-[#143D29] group-hover:text-white flex items-center justify-center shrink-0 transition-colors mt-1">
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
