import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mic, Square } from 'lucide-react';
import { GUIDES } from '../data/content';

export default function VoiceHelpPage({ lang, copy }) {
  const navigate = useNavigate();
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

  function handleVoiceMatch(spokenText) {
    const q = spokenText.toLowerCase();
    const match = GUIDES.find((guide) =>
      guide.keywords.some((kw) => q.includes(kw))
    );
    if (match) {
      navigate(`/guide/${match.id}`);
    } else {
      navigate('/common-problems');
    }
  }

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
        setTimeout(() => handleVoiceMatch(text), 450);
      }
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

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
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{copy.pages.backHome}</span>
      </Link>

      <div className="bg-white border border-[#E4E1D6] rounded-3xl overflow-hidden shadow-xs">
        <div className="px-6 sm:px-8 py-6 bg-[#EEF2E7] border-b border-[#DCE2D2] text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143D29]">
            {copy.voiceModal.title}
          </h1>
          <p className="text-[15px] text-[#4A5E53] mt-1.5">
            {copy.voiceModal.subtitle}
          </p>
        </div>

        <div className="p-6 sm:p-8 text-center space-y-6">
          <div className="flex flex-col items-center py-3">
            <div className="relative">
              {listening && (
                <span className="absolute inset-0 rounded-full bg-[#2E6F4E] animate-pulse-ring" />
              )}
              <button
                type="button"
                onClick={listening ? stopListening : startListening}
                className={`relative w-24 h-24 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 cursor-pointer ${
                  listening ? 'bg-[#B42318]' : 'bg-[#143D29] hover:bg-[#0F3120]'
                }`}
                aria-label={
                  listening ? copy.voiceModal.stopMic : copy.voiceModal.startMic
                }
              >
                {listening ? (
                  <Square className="w-8 h-8 fill-current" />
                ) : (
                  <Mic className="w-9 h-9" />
                )}
              </button>
            </div>
            <span className="mt-4 text-base font-bold text-[#143D29]">
              {listening ? copy.voiceModal.listening : copy.voiceModal.startMic}
            </span>
          </div>

          {transcript && (
            <div className="bg-[#EEF4E4] border border-[#D4DFC1] rounded-2xl p-4 text-base text-[#143D29]">
              <span className="font-semibold">
                {copy.voiceModal.transcriptLabel}{' '}
              </span>
              "{transcript}"
            </div>
          )}

          {unsupported && (
            <div className="bg-[#FEF3C7] border border-[#F59E0B]/40 rounded-2xl p-4 text-sm text-[#78350F]">
              {copy.voiceModal.unsupported}
            </div>
          )}

          <div className="text-left pt-4 border-t border-[#E6E3DA]">
            <div className="text-sm font-semibold text-[#5B6E63] mb-3">
              {copy.voiceModal.samplePromptsLabel}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {copy.voiceModal.samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleVoiceMatch(prompt)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#FAF9F5] hover:bg-[#EEF3EA] border border-[#E4E1D6] text-[15px] font-semibold text-[#143D29] cursor-pointer text-left transition-colors"
                >
                  <span>"{prompt}"</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
