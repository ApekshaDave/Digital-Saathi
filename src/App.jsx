import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import TopicsPage from './pages/TopicsPage';
import TopicDetailPage from './pages/TopicDetailPage';
import GuideDetailPage from './pages/GuideDetailPage';
import CommonProblemsPage from './pages/CommonProblemsPage';
import FamilyPage from './pages/FamilyPage';
import AboutPage from './pages/AboutPage';
import VoiceHelpPage from './pages/VoiceHelpPage';
import { UI_COPY, TOPICS } from './data/content';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [lang, setLang] = useState('hinglish');
  const [largeText, setLargeText] = useState(false);

  const copy = UI_COPY[lang];

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F7F5EE] text-[#162E22] ${
        largeText ? 'text-[17px]' : ''
      }`}
    >
      <ScrollToTop />
      <Navbar
        lang={lang}
        setLang={setLang}
        copy={copy}
        topics={TOPICS}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage lang={lang} copy={copy} />} />
          <Route path="/topics" element={<TopicsPage lang={lang} copy={copy} />} />
          <Route
            path="/topics/:topicId"
            element={<TopicDetailPage lang={lang} copy={copy} />}
          />
          <Route
            path="/guide/:guideId"
            element={<GuideDetailPage lang={lang} copy={copy} />}
          />
          <Route
            path="/common-problems"
            element={<CommonProblemsPage lang={lang} copy={copy} />}
          />
          <Route path="/family" element={<FamilyPage lang={lang} copy={copy} />} />
          <Route path="/about" element={<AboutPage copy={copy} />} />
          <Route path="/voice" element={<VoiceHelpPage lang={lang} copy={copy} />} />
          <Route path="*" element={<HomePage lang={lang} copy={copy} />} />
        </Routes>
      </main>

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
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
