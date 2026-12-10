import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  MessageSquareHeart,
  CheckCircle2,
  Send,
  User,
} from 'lucide-react';
import { addFeedbackEntry } from '../utils/storage';

export default function FeedbackPage({ copy, currentUser }) {
  const fb = copy.feedbackSection;
  const pageCopy = copy.feedbackPage;

  const [selectedAreaIdx, setSelectedAreaIdx] = useState(0);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [selectedExperienceIdx, setSelectedExperienceIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) return;
    addFeedbackEntry({
      message,
      area: fb.areas[selectedAreaIdx] || fb.areas[0],
      topic: pageCopy.topics[selectedTopicIdx] || pageCopy.topics[0],
      experience: pageCopy.experiences[selectedExperienceIdx] || pageCopy.experiences[0],
      user: currentUser,
    });
    setMessage('');
    setSubmitted(true);
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Top Navigation & Header Banner */}
      <div className="space-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#143D29] text-xs font-bold">
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#2E6F4E]" />
            <span>{pageCopy.badge}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29] leading-snug">
            {pageCopy.heading}
          </h1>
          <p className="text-[15.5px] text-[#3E5346] leading-relaxed max-w-2xl font-medium">
            {pageCopy.subtitle}
          </p>
        </div>
      </div>

      {/* Main Detailed Feedback Card */}
      <div className="bg-white border border-[#E4E1D6] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6">
        {currentUser && (
          <div className="rounded-2xl bg-[#FAF9F5] border border-[#E7E4DA] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#143D29] text-white font-bold flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#5A6C61]">
                  {pageCopy.yourDetailsLabel}
                </div>
                <div className="text-sm sm:text-base font-bold text-[#143D29]">
                  {currentUser.name}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#284033]">
              <span className="px-3 py-1 rounded-full bg-white border border-[#DCD9CE]">
                {currentUser.gender}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#DCD9CE]">
                {currentUser.ageGroup}
              </span>
              <span className="px-3 py-1 rounded-full bg-white border border-[#DCD9CE]">
                {currentUser.phoneType}
              </span>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="rounded-2xl bg-[#EEF4E4] border border-[#CFE0C0] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-7 h-7 text-[#18603A] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xl font-bold text-[#143D29]">
                  {fb.thanksTitle}
                </h2>
                <p className="text-[15px] text-[#354B3E] mt-1">{fb.thanksDesc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-5 py-2.5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white text-sm font-semibold cursor-pointer self-start sm:self-center shrink-0"
            >
              {fb.sendAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Feedback Area */}
            <div className="space-y-2.5">
              <label className="block text-sm sm:text-[15px] font-bold text-[#143D29]">
                {pageCopy.areaLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {fb.areas.map((area, idx) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedAreaIdx(idx)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedAreaIdx === idx
                        ? 'bg-[#143D29] text-white border-[#143D29]'
                        : 'bg-[#FAF9F5] text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Topic */}
            <div className="space-y-2.5">
              <label className="block text-sm sm:text-[15px] font-bold text-[#143D29]">
                {pageCopy.topicLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {pageCopy.topics.map((topic, idx) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopicIdx(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedTopicIdx === idx
                        ? 'bg-[#EEF3EA] text-[#143D29] border-[#143D29] ring-1 ring-[#143D29]'
                        : 'bg-[#FAF9F5] text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Experience */}
            <div className="space-y-2.5">
              <label className="block text-sm sm:text-[15px] font-bold text-[#143D29]">
                {pageCopy.experienceLabel}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {pageCopy.experiences.map((exp, idx) => (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => setSelectedExperienceIdx(idx)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border text-center transition-colors cursor-pointer ${
                      selectedExperienceIdx === idx
                        ? 'bg-[#143D29] text-white border-[#143D29]'
                        : 'bg-[#FAF9F5] text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Detailed Message */}
            <div className="space-y-2">
              <label
                htmlFor="detailed-feedback-message"
                className="block text-sm sm:text-[15px] font-bold text-[#143D29]"
              >
                {pageCopy.messageLabel}
              </label>
              <textarea
                id="detailed-feedback-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={pageCopy.messagePlaceholder}
                className="w-full rounded-2xl bg-[#FAF9F5] border border-[#CFCBC0] p-4 text-sm sm:text-[15.5px] text-[#143D29] placeholder:text-[#748278] focus:bg-white focus:border-[#143D29] focus:outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={!message.trim()}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] disabled:opacity-50 text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{fb.submit}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
