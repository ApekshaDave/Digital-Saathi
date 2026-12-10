import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  Square,
  Share2,
  CheckCircle2,
  PlayCircle,
  Lightbulb,
} from 'lucide-react';
import { TopicIcon } from '../components/Icons';
import { TOPICS, GUIDES } from '../data/content';

export default function GuideDetailPage({ lang, copy }) {
  const { guideId } = useParams();
  const guide = GUIDES.find((g) => g.id === guideId);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [helpfulState, setHelpfulState] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsSpeaking(false);
    setHelpfulState(null);
    setCopied(false);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [guideId]);

  if (!guide) {
    return (
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#143D29]">
          {copy.hero.noResultsTitle}
        </h1>
        <Link
          to="/common-problems"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#143D29] text-white font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.nav.commonProblems}</span>
        </Link>
      </div>
    );
  }

  const topic = TOPICS.find((t) => t.id === guide.topicId);
  const guideData = guide[lang];
  const relatedGuides = GUIDES.filter(
    (g) => g.topicId === guide.topicId && g.id !== guide.id
  );

  function toggleAudio() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const fullText = `${guideData.question}. ${guideData.steps
      .map((s, idx) => `Step ${idx + 1}: ${s}`)
      .join('. ')}. ${guideData.tip}`;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = lang === 'hinglish' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  async function handleShare() {
    const shareText = `*Digital Saathi Guide*\n*${guideData.question}*\n\n${guideData.steps
      .map((s, i) => `${i + 1}. ${s}`)
      .join('\n')}\n\nTip: ${guideData.tip}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
      }
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#55675C]">
        <Link to="/" className="hover:text-[#143D29] font-medium">
          {copy.nav.home}
        </Link>
        <span>/</span>
        {topic && (
          <>
            <Link to={`/topics/${topic.id}`} className="hover:text-[#143D29] font-medium">
              {topic[lang].title}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="font-semibold text-[#143D29] truncate max-w-xs sm:max-w-md">
          {guideData.question}
        </span>
      </nav>

      {/* Main Guide Card */}
      <article className="bg-white border border-[#E5E2D8] rounded-3xl overflow-hidden shadow-xs">
        <div className="px-6 sm:px-8 py-6 bg-[#EEF2E7] border-b border-[#DCE2D2] flex items-start gap-4">
          {topic && <TopicIcon name={topic.iconName} />}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29] leading-snug">
              {guideData.question}
            </h1>
            <p className="text-[15.5px] text-[#3E5346] mt-1.5 font-medium">
              {guideData.summary}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Audio + Duration Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F5] p-4 rounded-2xl border border-[#E6E3DA]">
            <button
              type="button"
              onClick={toggleAudio}
              className={`px-5 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-[#B42318] text-white'
                  : 'bg-[#143D29] hover:bg-[#0F3120] text-white'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>{copy.modal.stopAudio}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>{copy.modal.listenAudio}</span>
                </>
              )}
            </button>

            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475B50] bg-white border border-[#E2E0D6] px-3.5 py-1.5 rounded-full">
              <PlayCircle className="w-4 h-4 text-[#143D29]" />
              {guide.duration} • {copy.modal.stepsLabel}
            </span>
          </div>

          {/* Step-by-Step Cards */}
          <ol className="space-y-4">
            {guideData.steps.map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-4 bg-[#FCFBF7] p-5 rounded-2xl border border-[#E5E2D8]"
              >
                <span className="w-9 h-9 rounded-full bg-[#143D29] text-white font-bold text-base flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <p className="text-[17px] leading-relaxed text-[#1B3126] font-medium">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          {/* Helpful Tip Box */}
          <div className="bg-[#EEF4E4] border border-[#D4DFC1] rounded-2xl p-5 flex items-start gap-3.5">
            <Lightbulb className="w-6 h-6 text-[#1E5631] shrink-0 mt-0.5" />
            <p className="text-[15.5px] text-[#1A3B27] font-medium leading-relaxed">
              {guideData.tip}
            </p>
          </div>

          {/* Actions Row */}
          <div className="pt-4 border-t border-[#E6E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F3F5EE] border border-[#CFCBC0] text-[#143D29] font-semibold text-sm cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? copy.modal.copiedToast : copy.modal.shareFamily}</span>
            </button>

            <div className="flex items-center gap-2.5 flex-wrap">
              {helpfulState === 'yes' ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18603A]">
                  <CheckCircle2 className="w-5 h-5" />
                  {copy.modal.helpfulThanks}
                </span>
              ) : (
                <>
                  <span className="text-sm font-medium text-[#56685D]">
                    {copy.modal.helpfulPrompt}
                  </span>
                  <button
                    type="button"
                    onClick={() => setHelpfulState('yes')}
                    className="px-3.5 py-2 rounded-lg bg-[#E6EFE0] hover:bg-[#D7E6CE] text-[#143D29] text-sm font-bold cursor-pointer"
                  >
                    {copy.modal.helpfulYes}
                  </button>
                  <Link
                    to="/family"
                    className="px-3.5 py-2 rounded-lg bg-[#F3EFE6] hover:bg-[#EAE3D4] text-[#3B4B41] text-sm font-semibold"
                  >
                    {copy.modal.helpfulNeedFamily}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#143D29]">
            {copy.pages.relatedGuides}
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.id}
                to={`/guide/${rel.id}`}
                className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] rounded-2xl p-4 flex items-center justify-between gap-4 transition-colors group"
              >
                <div>
                  <div className="font-bold text-[#143D29] group-hover:underline">
                    {rel[lang].question}
                  </div>
                  <div className="text-sm text-[#586A5F]">{rel[lang].summary}</div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#143D29] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
