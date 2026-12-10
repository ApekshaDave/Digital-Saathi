import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutPage({ copy }) {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#143D29] shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {copy.aboutModal.title}
            </h1>
            <p className="text-[16px] text-[#2F4539] leading-relaxed mt-2 max-w-2xl">
              {copy.aboutModal.desc}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E4E1D6] rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {copy.aboutModal.features.map((feat, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 rounded-2xl bg-[#FCFBF7] border border-[#EAE7DD]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#2E6F4E] shrink-0 mt-0.5" />
              <span className="text-[15.5px] font-semibold text-[#143D29]">
                {feat}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-semibold text-sm"
          >
            <span>{copy.topicsSection.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/family"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E9EFE1] hover:bg-[#DCE7D0] text-[#143D29] font-semibold text-sm"
          >
            <span>{copy.nav.forFamily}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
