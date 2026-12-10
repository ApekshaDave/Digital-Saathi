import React, { useState } from 'react';
import { MessageSquareHeart, CheckCircle2, Send } from 'lucide-react';
import { addFeedbackEntry } from '../utils/storage';

export default function FeedbackSection({ copy, currentUser }) {
  const fb = copy.feedbackSection;
  const [selectedArea, setSelectedArea] = useState(fb.areas[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) return;
    addFeedbackEntry({
      message,
      area: selectedArea,
      user: currentUser,
    });
    setMessage('');
    setSubmitted(true);
  }

  return (
    <section
      aria-labelledby="feedback-heading"
      className="border-t border-[#E5E2D8] bg-[#FAF8F2] py-8 sm:py-10"
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E4E1D6] rounded-3xl p-5 sm:p-7 shadow-2xs">
          {submitted ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#2E6F4E] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-lg font-bold text-[#143D29]">
                    {fb.thanksTitle}
                  </h2>
                  <p className="text-sm text-[#4A5E53] mt-0.5">{fb.thanksDesc}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-[#EEF3EA] hover:bg-[#DCE7D4] text-[#143D29] text-sm font-semibold cursor-pointer self-start sm:self-center shrink-0"
              >
                {fb.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EEF3EA] flex items-center justify-center text-[#143D29] shrink-0">
                  <MessageSquareHeart className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="feedback-heading"
                    className="text-lg sm:text-xl font-bold text-[#143D29]"
                  >
                    {fb.heading}
                  </h2>
                  <p className="text-sm text-[#55675C] mt-0.5">{fb.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {fb.areas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setSelectedArea(area)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      selectedArea === area
                        ? 'bg-[#143D29] text-white border-[#143D29]'
                        : 'bg-[#FAF9F5] text-[#314438] border-[#DCD9CE] hover:border-[#143D29]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={fb.placeholder}
                  aria-label={fb.placeholder}
                  className="flex-1 rounded-xl bg-[#FAF9F5] border border-[#CFCBC0] px-4 py-3 text-sm sm:text-[15px] text-[#143D29] placeholder:text-[#748278] focus:bg-white focus:border-[#143D29] focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="px-5 py-3 rounded-xl bg-[#143D29] hover:bg-[#0F3120] disabled:opacity-50 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shrink-0 self-end sm:self-stretch cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{fb.submit}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
