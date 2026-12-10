import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, MessageSquare } from 'lucide-react';
import { getRegisteredUsers, getFeedbackList } from '../utils/storage';

function countBy(items, key) {
  const counts = {};
  for (const item of items) {
    const val = item[key] || 'Not specified';
    counts[val] = (counts[val] || 0) + 1;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

export default function InsightsPage({ copy }) {
  const users = useMemo(() => getRegisteredUsers(), []);
  const feedbacks = useMemo(() => getFeedbackList(), []);
  const ins = copy.insightsPage;

  const genderStats = useMemo(() => countBy(users, 'gender'), [users]);
  const ageStats = useMemo(() => countBy(users, 'ageGroup'), [users]);
  const phoneStats = useMemo(() => countBy(users, 'phoneType'), [users]);

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.pages.backHome}</span>
        </Link>

        <div className="bg-[#EEF2E7] border border-[#DCE2D2] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
              {ins.title}
            </h1>
            <p className="text-[15.5px] text-[#3E5346] mt-1 font-medium">
              {ins.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-white rounded-2xl px-4 py-3 border border-[#D4DACB] text-center">
              <div className="text-2xl font-extrabold text-[#143D29]">
                {users.length}
              </div>
              <div className="text-xs font-semibold text-[#55675C]">
                {ins.totalUsers}
              </div>
            </div>
            <div className="bg-white rounded-2xl px-4 py-3 border border-[#D4DACB] text-center">
              <div className="text-2xl font-extrabold text-[#143D29]">
                {feedbacks.length}
              </div>
              <div className="text-xs font-semibold text-[#55675C]">
                {ins.totalFeedback}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demographics Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {[
          { heading: ins.genderHeading, rows: genderStats },
          { heading: ins.ageHeading, rows: ageStats },
          { heading: ins.phoneHeading, rows: phoneStats },
        ].map((group) => (
          <div
            key={group.heading}
            className="bg-white border border-[#E5E2D8] rounded-2xl p-5 shadow-2xs space-y-3"
          >
            <div className="flex items-center gap-2 text-[#143D29] font-bold">
              <Users className="w-4 h-4 text-[#2E6F4E]" />
              <h2>{group.heading}</h2>
            </div>

            <div className="space-y-2">
              {group.rows.map(([label, count]) => (
                <div
                  key={label}
                  className="flex items-center justify-between text-sm py-1.5 border-b border-[#F1EFE7] last:border-none"
                >
                  <span className="text-[#284033] font-medium pr-2">{label}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EA] text-[#143D29] font-bold text-xs shrink-0">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Submitted Feedback List */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xl font-bold text-[#143D29]">
          <MessageSquare className="w-5 h-5 text-[#2E6F4E]" />
          <h2>{ins.feedbackHeading}</h2>
        </div>

        {feedbacks.length > 0 ? (
          <div className="space-y-3">
            {feedbacks.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E5E2D8] rounded-2xl p-5 space-y-2 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#143D29]">
                    {item.userName} ({item.ageGroup} • {item.phoneType})
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.topic && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3F6EF] text-[#143D29] font-semibold">
                        {item.topic}
                      </span>
                    )}
                    {item.experience && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF7E6] text-[#7A4B00] font-semibold">
                        {item.experience}
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3EA] text-[#284326] font-semibold">
                      {item.area}
                    </span>
                  </div>
                </div>
                <p className="text-[15px] text-[#1B3126] leading-relaxed">
                  {item.message}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E5E2D8] rounded-2xl p-6 text-sm text-[#55675C]">
            {ins.noFeedback}
          </div>
        )}
      </section>
    </div>
  );
}
