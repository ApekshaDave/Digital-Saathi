import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  Search,
  List,
  Check,
  Users,
  LayoutGrid,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import { TopicIcon, PhoneThumbnail } from './components/Icons';
import {
  GuideModal,
  TopicGuidesModal,
  VoiceModal,
  FamilyModal,
  AboutModal,
} from './components/Modals';
import { UI_COPY, TOPICS, GUIDES } from './data/content';

export default function App() {
  const [lang, setLang] = useState('hinglish');
  const [largeText, setLargeText] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('home');

  // Modal states
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [selectedTopicForModal, setSelectedTopicForModal] = useState(null);
  const [showAllProblemsModal, setShowAllProblemsModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const copy = UI_COPY[lang];

  const featuredGuides = useMemo(
    () => GUIDES.filter((g) => g.featured),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);

    return GUIDES.filter((guide) => {
      const text = [
        guide.hinglish.question,
        guide.hinglish.summary,
        guide.en.question,
        guide.en.summary,
        ...guide.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.some((token) => text.includes(token));
    }).slice(0, 5);
  }, [searchQuery]);

  function handleVoiceSearch(spokenText) {
    setShowVoiceModal(false);
    const q = spokenText.toLowerCase();
    const match = GUIDES.find((guide) =>
      guide.keywords.some((kw) => q.includes(kw))
    );
    if (match) {
      setSelectedGuide(match);
    } else {
      setSearchQuery(spokenText);
    }
  }

  function openTopic(topic) {
    setActiveNav('topics');
    setSelectedTopicForModal(topic);
  }

  function handleBackToHome() {
    setActiveNav('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const stepIcons = [Search, List, Check];

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F7F5EE] text-[#162E22] ${
        largeText ? 'text-[17px]' : ''
      }`}
    >
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        copy={copy}
        topics={TOPICS}
        activeNav={activeNav}
        onSelectHome={handleBackToHome}
        onSelectTopic={openTopic}
        onSelectCommonProblems={() => {
          setActiveNav('common');
          setShowAllProblemsModal(true);
        }}
        onOpenFamily={() => {
          setActiveNav('family');
          setShowFamilyModal(true);
        }}
        onOpenAbout={() => {
          setActiveNav('about');
          setShowAboutModal(true);
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Banner */}
        <HeroSection
          copy={copy}
          lang={lang}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchResults={searchResults}
          onSelectGuide={(guide) => setSelectedGuide(guide)}
          onOpenVoice={() => setShowVoiceModal(true)}
          topics={TOPICS}
          onSelectTopic={openTopic}
        />

        {/* Body Sections Container */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-9">
          {/* 1. Topics Section */}
          <section aria-labelledby="topics-heading">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2
                id="topics-heading"
                className="text-[21px] sm:text-[23px] font-bold text-[#143D29] tracking-tight"
              >
                {copy.topicsSection.heading}
              </h2>
              <button
                type="button"
                onClick={() => setShowAllProblemsModal(true)}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#143D29] hover:underline underline-offset-4 cursor-pointer shrink-0"
              >
                <span>{copy.topicsSection.viewAll}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic)}
                  className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl px-4 py-3.5 flex items-center gap-3.5 text-left shadow-2xs hover:shadow-sm transition-all cursor-pointer group"
                >
                  <TopicIcon name={topic.iconName} />
                  <div className="min-w-0">
                    <div className="font-bold text-[16px] text-[#143D29] group-hover:text-[#0F3120] truncate">
                      {topic[lang].title}
                    </div>
                    <div className="text-[13px] text-[#55675C] truncate">
                      {topic[lang].subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 2. How It Works + Family Useful Row */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Kaise kaam karta hai? Card */}
            <div className="lg:col-span-8 bg-white border border-[#E5E2D8] rounded-2xl p-5 sm:p-6 shadow-2xs">
              <h2 className="text-[20px] sm:text-[21px] font-bold text-[#143D29] mb-4">
                {copy.howItWorks.heading}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {copy.howItWorks.steps.map((step, index) => {
                  const IconComp = stepIcons[index];
                  return (
                    <div key={step.num} className="flex items-start gap-3">
                      <div className="relative w-11 h-11 rounded-full bg-[#EEF3EA] border border-[#DCE5D4] flex items-center justify-center shrink-0 mt-0.5">
                        <IconComp className="w-5 h-5 text-[#143D29]" strokeWidth={2} />
                        <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#143D29] text-white text-[11px] font-bold flex items-center justify-center shadow-2xs">
                          {step.num}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[15.5px] text-[#143D29] leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-[13px] text-[#55675C] leading-relaxed mt-1">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Family ke liye bhi useful Card */}
            <button
              type="button"
              onClick={() => setShowFamilyModal(true)}
              className="lg:col-span-4 bg-[#E9EFE1] hover:bg-[#E2EBD7] border border-[#D7E2CA] rounded-2xl p-5 sm:p-6 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#DCE6D1] flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-5 h-5 text-[#143D29]" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-bold text-[17.5px] text-[#143D29] leading-snug">
                    {copy.familyCard.heading}
                  </h2>
                  <p className="text-[13.5px] text-[#3E5346] leading-relaxed mt-1.5">
                    {copy.familyCard.desc}
                  </p>
                </div>
              </div>

              <span className="w-9 h-9 rounded-full bg-[#143D29] text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </section>

          {/* 3. Commonly Asked Questions Section */}
          <section aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="text-[21px] sm:text-[23px] font-bold text-[#143D29] tracking-tight mb-4"
            >
              {copy.faqSection.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {featuredGuides.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedGuide(guide)}
                  className="bg-white hover:bg-[#FAFBF8] border border-[#E5E2D8] hover:border-[#B9C8B4] rounded-2xl p-3 flex items-center gap-3.5 text-left shadow-2xs hover:shadow-sm transition-all cursor-pointer group relative"
                >
                  <PhoneThumbnail type={guide.thumbnailType} />
                  <div className="pr-5">
                    <div className="font-bold text-[15px] text-[#143D29] leading-snug">
                      {guide[lang].question}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#344A3D] absolute bottom-3 right-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}

              {/* Aur problems dekhein Card */}
              <button
                type="button"
                onClick={() => setShowAllProblemsModal(true)}
                className="bg-[#EFECE1] hover:bg-[#E7E3D4] border border-[#DFDBD0] rounded-2xl px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#E3E7D8] flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-5 h-5 text-[#143D29]" />
                  </div>
                  <span className="font-bold text-[15.5px] text-[#143D29]">
                    {copy.faqSection.moreProblems}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#143D29] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Clean Senior-friendly Footer with Accessibility Font Toggle */}
      <footer className="border-t border-[#E5E2D8] bg-[#F2EFE7] py-5 mt-4">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#4F6257]">
          <div className="text-center sm:text-left">
            <span className="font-bold text-[#143D29]">{copy.brandName}</span>
            {' — '}
            <span>{copy.footer.tagline}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold">{copy.footer.textSize}</span>
            <button
              type="button"
              onClick={() => setLargeText(false)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                !largeText
                  ? 'bg-[#143D29] text-white border-[#143D29]'
                  : 'bg-white text-[#143D29] border-[#CFCBC0]'
              }`}
            >
              {copy.footer.normal}
            </button>
            <button
              type="button"
              onClick={() => setLargeText(true)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                largeText
                  ? 'bg-[#143D29] text-white border-[#143D29]'
                  : 'bg-white text-[#143D29] border-[#CFCBC0]'
              }`}
            >
              {copy.footer.large}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedGuide && (
        <GuideModal
          guide={selectedGuide}
          topic={TOPICS.find((t) => t.id === selectedGuide.topicId)}
          lang={lang}
          copy={copy}
          onClose={() => setSelectedGuide(null)}
          onBackToTopic={
            selectedTopicForModal
              ? () => setSelectedGuide(null)
              : undefined
          }
          onOpenFamily={() => setShowFamilyModal(true)}
        />
      )}

      {selectedTopicForModal && !selectedGuide && (
        <TopicGuidesModal
          topic={selectedTopicForModal}
          guides={GUIDES.filter((g) => g.topicId === selectedTopicForModal.id)}
          topics={TOPICS}
          lang={lang}
          copy={copy}
          onSelectGuide={(guide) => setSelectedGuide(guide)}
          onClose={() => {
            setSelectedTopicForModal(null);
            setActiveNav('home');
          }}
        />
      )}

      {showAllProblemsModal && !selectedGuide && (
        <TopicGuidesModal
          topic={null}
          guides={GUIDES}
          topics={TOPICS}
          lang={lang}
          copy={copy}
          onSelectGuide={(guide) => {
            setShowAllProblemsModal(false);
            setSelectedGuide(guide);
          }}
          onClose={() => {
            setShowAllProblemsModal(false);
            setActiveNav('home');
          }}
        />
      )}

      {showVoiceModal && (
        <VoiceModal
          lang={lang}
          copy={copy}
          onVoiceSearch={handleVoiceSearch}
          onClose={() => setShowVoiceModal(false)}
        />
      )}

      {showFamilyModal && (
        <FamilyModal
          copy={copy}
          onClose={() => {
            setShowFamilyModal(false);
            setActiveNav('home');
          }}
        />
      )}

      {showAboutModal && (
        <AboutModal
          copy={copy}
          onClose={() => {
            setShowAboutModal(false);
            setActiveNav('home');
          }}
        />
      )}
    </div>
  );
}
