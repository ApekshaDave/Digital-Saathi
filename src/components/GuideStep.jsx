import React from 'react';

export default function GuideStep({
  stepNumber,
  heading,
  description,
  imagePath,
  imageAlt,
  note,
}) {
  return (
    <li className="bg-[#FCFBF7] p-4 sm:p-6 rounded-2xl border border-[#E5E2D8]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        {/* LEFT: Step number, instruction heading, supporting explanation, optional note */}
        <div className="flex-1 min-w-0 flex items-start gap-3.5 sm:gap-4">
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#143D29] text-white font-bold text-sm sm:text-base flex items-center justify-center shrink-0 mt-0.5">
            {stepNumber}
          </span>

          <div className="flex-1 min-w-0 space-y-1.5">
            {heading && (
              <h3 className="text-[16px] sm:text-[17.5px] font-bold text-[#143D29] leading-snug">
                {heading}
              </h3>
            )}

            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#1B3126] font-medium">
              {description}
            </p>

            {note && (
              <p className="text-[13.5px] leading-relaxed text-[#4A5E53] bg-[#F3F5EE] border border-[#DCE3D3] rounded-xl px-3.5 py-2 mt-2">
                {note}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: Relevant reference image (only shown when an exact image exists) */}
        {imagePath && (
          <div className="w-full md:w-[220px] lg:w-[235px] shrink-0 flex items-center justify-center">
            <img
              src={imagePath}
              alt={imageAlt || heading || `Step ${stepNumber}`}
              className="w-auto max-w-[220px] md:max-w-full h-auto max-h-[340px] object-contain rounded-2xl shadow-sm"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </li>
  );
}
