import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareHeart, ArrowRight } from 'lucide-react';

export default function FeedbackSection({ copy }) {
  const fb = copy.feedbackSection;

  return (
    <section
      aria-labelledby="feedback-heading"
      className="border-t border-[#E5E2D8] bg-[#FAF8F2] py-8 sm:py-10"
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E4E1D6] rounded-3xl p-5 sm:p-7 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#EEF3EA] flex items-center justify-center text-[#143D29] shrink-0">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="feedback-heading"
                className="text-lg sm:text-xl font-bold text-[#143D29]"
              >
                {fb.heading}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#55675C] mt-1 leading-relaxed">
                {fb.subtitle}
              </p>
            </div>
          </div>

          <Link
            to="/feedback"
            className="px-6 py-3.5 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 shrink-0 self-start sm:self-center shadow-xs transition-colors"
          >
            <span>{fb.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
