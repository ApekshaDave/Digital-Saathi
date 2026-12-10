import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Volume2,
  Square,
  Share2,
  CheckCircle2,
  Mic,
  ArrowRight,
  PlayCircle,
  Lightbulb,
  Users,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { TopicIcon } from './Icons';

function ModalBackdrop({ onClose, children, maxWidth = 'max-w-2xl' }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D2016]/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`bg-[#FCFBF7] w-full ${maxWidth} rounded-3xl shadow-2xl border border-[#DFDCD1] overflow-hidden my-auto max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function GuideModal({
  guide,
  topic,
  lang,
  copy,
  onClose,
  onBackToTopic,
  onOpenFamily,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [helpfulState, setHelpfulState] = useState(null);
  const [copied, setCopied] = useState(false);

  const guideData = guide[lang];

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [guide]);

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
    <ModalBackdrop onClose={onClose} maxWidth="max-w-2xl">
      {/* Header */}
      <div className="px-6 py-5 bg-[#EEF2E7] border-b border-[#DCE2D2] flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          {topic && <TopicIcon name={topic.iconName} />}
          <div>
            {onBackToTopic && (
              <button
                type="button"
                onClick={onBackToTopic}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E5D44] hover:underline mb-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {copy.modal.backToTopics}
              </button>
            )}
            <h2 className="text-xl sm:text-2xl font-bold text-[#143D29] leading-snug">
              {guideData.question}
            </h2>
            <p className="text-sm text-[#4A5E53] mt-1">{guideData.summary}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/80 hover:bg-white text-[#143D29] border border-[#D4DACB] cursor-pointer shrink-0"
          aria-label={copy.modal.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="p-6 overflow-y-auto space-y-5">
        {/* Audio + Video Preview Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#E4E1D6]">
          <button
            type="button"
            onClick={toggleAudio}
            className={`px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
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

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475B50] bg-[#F2F4ED] px-3 py-1.5 rounded-full">
            <PlayCircle className="w-4 h-4 text-[#143D29]" />
            {guide.duration} • {copy.modal.stepsLabel}
          </span>
        </div>

        {/* Step-by-step Cards */}
        <ol className="space-y-3">
          {guideData.steps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#E5E2D8] shadow-2xs"
            >
              <span className="w-8 h-8 rounded-full bg-[#143D29] text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                {index + 1}
              </span>
              <p className="text-[16px] leading-relaxed text-[#1B3126] font-medium">
                {step}
              </p>
            </li>
          ))}
        </ol>

        {/* Helpful Tip Box */}
        <div className="bg-[#EEF4E4] border border-[#D4DFC1] rounded-2xl p-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#1E5631] shrink-0 mt-0.5" />
          <p className="text-[15px] text-[#1A3B27] font-medium leading-relaxed">
            {guideData.tip}
          </p>
        </div>

        {/* Actions: Share with family + Helpful check */}
        <div className="pt-2 border-t border-[#E6E3DA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F3F5EE] border border-[#CFCBC0] text-[#143D29] font-semibold text-sm cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>{copied ? copy.modal.copiedToast : copy.modal.shareFamily}</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            {helpfulState === 'yes' ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18603A]">
                <CheckCircle2 className="w-4 h-4" />
                {copy.modal.helpfulThanks}
              </span>
            ) : (
              <>
                <span className="text-xs font-medium text-[#56685D]">
                  {copy.modal.helpfulPrompt}
                </span>
                <button
                  type="button"
                  onClick={() => setHelpfulState('yes')}
                  className="px-3 py-1.5 rounded-lg bg-[#E6EFE0] hover:bg-[#D7E6CE] text-[#143D29] text-xs font-bold cursor-pointer"
                >
                  {copy.modal.helpfulYes}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFamily();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#F3EFE6] hover:bg-[#EAE3D4] text-[#3B4B41] text-xs font-semibold cursor-pointer"
                >
                  {copy.modal.helpfulNeedFamily}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function TopicGuidesModal({
  topic,
  guides,
  topics,
  lang,
  copy,
  onSelectGuide,
  onClose,
}) {
  const title = topic ? topic[lang].title : copy.nav.commonProblems;
  const subtitle = topic
    ? topic[lang].subtitle
    : copy.modal.guidesInTopic;

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-2xl">
      <div className="px-6 py-5 bg-[#EEF2E7] border-b border-[#DCE2D2] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {topic && <TopicIcon name={topic.iconName} />}
          <div>
            <h2 className="text-xl font-bold text-[#143D29]">{title}</h2>
            <p className="text-sm text-[#4A5E53]">{subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/80 hover:bg-white text-[#143D29] border border-[#D4DACB] cursor-pointer"
          aria-label={copy.modal.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 overflow-y-auto space-y-3">
        {guides.map((guide) => {
          const t = topics.find((item) => item.id === guide.topicId);
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => onSelectGuide(guide)}
              className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl bg-white hover:bg-[#F3F6EE] border border-[#E4E1D6] text-left transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                {!topic && t && <TopicIcon name={t.iconName} />}
                <div>
                  <div className="font-bold text-[16.5px] text-[#143D29] group-hover:underline">
                    {guide[lang].question}
                  </div>
                  <div className="text-sm text-[#586A5F] mt-0.5">
                    {guide[lang].summary}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#143D29] shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          );
        })}
      </div>
    </ModalBackdrop>
  );
}

export function VoiceModal({ lang, copy, onVoiceSearch, onClose }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [unsupported, setUnsupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setUnsupported(true);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'hinglish' ? 'en-IN' : 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join('');
      setTranscript(text);

      if (event.results[0].isFinal) {
        setListening(false);
        setTimeout(() => onVoiceSearch(text), 450);
      }
    };
    recognition.onerror = () => {
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopListening() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setListening(false);
  }

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="px-6 py-5 bg-[#EEF2E7] border-b border-[#DCE2D2] flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#143D29]">
          {copy.voiceModal.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/80 hover:bg-white text-[#143D29] border border-[#D4DACB] cursor-pointer"
          aria-label={copy.modal.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 text-center space-y-5">
        <p className="text-sm text-[#4A5E53]">{copy.voiceModal.subtitle}</p>

        <div className="flex flex-col items-center py-2">
          <div className="relative">
            {listening && (
              <span className="absolute inset-0 rounded-full bg-[#2E6F4E] animate-pulse-ring" />
            )}
            <button
              type="button"
              onClick={listening ? stopListening : startListening}
              className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 cursor-pointer ${
                listening ? 'bg-[#B42318]' : 'bg-[#143D29] hover:bg-[#0F3120]'
              }`}
              aria-label={
                listening ? copy.voiceModal.stopMic : copy.voiceModal.startMic
              }
            >
              {listening ? (
                <Square className="w-7 h-7 fill-current" />
              ) : (
                <Mic className="w-8 h-8" />
              )}
            </button>
          </div>
          <span className="mt-3 text-sm font-semibold text-[#143D29]">
            {listening ? copy.voiceModal.listening : copy.voiceModal.startMic}
          </span>
        </div>

        {transcript && (
          <div className="bg-[#EEF4E4] border border-[#D4DFC1] rounded-xl p-3 text-sm text-[#143D29]">
            <span className="font-semibold">{copy.voiceModal.transcriptLabel} </span>
            "{transcript}"
          </div>
        )}

        {unsupported && (
          <div className="bg-[#FEF3C7] border border-[#F59E0B]/40 rounded-xl p-3 text-xs text-[#78350F]">
            {copy.voiceModal.unsupported}
          </div>
        )}

        <div className="text-left pt-2 border-t border-[#E6E3DA]">
          <div className="text-xs font-semibold text-[#5B6E63] mb-2.5">
            {copy.voiceModal.samplePromptsLabel}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {copy.voiceModal.samplePrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onVoiceSearch(prompt)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#F2F5EC] border border-[#E4E1D6] text-sm font-medium text-[#143D29] cursor-pointer text-left"
              >
                <span>"{prompt}"</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function FamilyModal({ copy, onClose }) {
  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="px-6 py-5 bg-[#E7EEE0] border-b border-[#D5E0CA] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#143D29]">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-[#143D29]">
            {copy.familyModal.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/80 hover:bg-white text-[#143D29] border border-[#D4DACB] cursor-pointer"
          aria-label={copy.modal.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-4 overflow-y-auto">
        <p className="text-[15.5px] text-[#354B3E] font-medium">
          {copy.familyModal.subtitle}
        </p>
        <div className="space-y-3">
          {copy.familyModal.tips.map((tip, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#E4E1D6]"
            >
              <span className="w-7 h-7 rounded-full bg-[#143D29] text-white font-bold text-sm flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div>
                <h3 className="font-bold text-[#143D29] text-[16px]">
                  {tip.title}
                </h3>
                <p className="text-sm text-[#4F6257] mt-1 leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function AboutModal({ copy, onClose }) {
  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="px-6 py-5 bg-[#EEF2E7] border-b border-[#DCE2D2] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#143D29]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-[#143D29]">
            {copy.aboutModal.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/80 hover:bg-white text-[#143D29] border border-[#D4DACB] cursor-pointer"
          aria-label={copy.modal.close}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-[15.5px] text-[#2F4539] leading-relaxed">
          {copy.aboutModal.desc}
        </p>
        <ul className="space-y-2.5 bg-white p-4 rounded-2xl border border-[#E4E1D6]">
          {copy.aboutModal.features.map((feat, i) => (
            <li
              key={i}
              className="flex items-center gap-2.5 text-[15px] font-medium text-[#143D29]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#2E6F4E] shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    </ModalBackdrop>
  );
}
