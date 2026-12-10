import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import FeedbackSection from './components/FeedbackSection';
import SeoManager from './components/SeoManager';
import HomePage from './pages/HomePage';
import TopicsPage from './pages/TopicsPage';
import TopicDetailPage from './pages/TopicDetailPage';
import GuideDetailPage from './pages/GuideDetailPage';
import CommonProblemsPage from './pages/CommonProblemsPage';
import FamilyPage from './pages/FamilyPage';
import AboutPage from './pages/AboutPage';
import AuthGatePage from './pages/AuthGatePage';
import InsightsPage from './pages/InsightsPage';
import FeedbackPage from './pages/FeedbackPage';
import { UI_COPY, TOPICS } from './data/content';
import { getCurrentSession, clearCurrentSession } from './utils/storage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function RequireAuth({ currentUser, lang, setLang, copy, onAuthorized, children }) {
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <AuthGatePage
        lang={lang}
        setLang={setLang}
        copy={copy}
        onAuthorized={(user) => {
          onAuthorized(user);
          navigate('/', { replace: true });
        }}
        onBackHome={() => navigate('/')}
      />
    );
  }

  return children;
}

function AppShell({ lang, setLang, copy, currentUser, onAuthorized, onSignOut }) {
  const [largeText, setLargeText] = useState(false);
  const [headerSearchOpen, setHeaderSearchOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function handleOpenHeaderSearch() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setHeaderSearchOpen(true);
  }

  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? '112.5%' : '100%';
    return () => {
      document.documentElement.style.fontSize = '100%';
    };
  }, [largeText]);

  const protectedProps = {
    currentUser,
    lang,
    setLang,
    copy,
    onAuthorized,
  };

  // If currently on an auth-gated route while logged out, show the full AuthGatePage cleanly
  const isProtectedRoute =
    pathname.startsWith('/topics') ||
    pathname.startsWith('/guide') ||
    pathname.startsWith('/common-problems') ||
    pathname.startsWith('/insights') ||
    pathname.startsWith('/feedback') ||
    pathname === '/login';

  if (!currentUser && isProtectedRoute) {
    return (
      <>
        <ScrollToTop />
        <AuthGatePage
          lang={lang}
          setLang={setLang}
          copy={copy}
          onAuthorized={(user) => {
            onAuthorized(user);
            navigate('/', { replace: true });
          }}
          onBackHome={() => navigate('/')}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#162E22]">
      <ScrollToTop />
      <SeoManager lang={lang} copy={copy} />
      <Navbar
        lang={lang}
        setLang={setLang}
        copy={copy}
        topics={TOPICS}
        currentUser={currentUser}
        onSignOut={onSignOut}
        largeText={largeText}
        setLargeText={setLargeText}
        searchOpen={headerSearchOpen}
        setSearchOpen={setHeaderSearchOpen}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                lang={lang}
                copy={copy}
                currentUser={currentUser}
                onGoToSearch={handleOpenHeaderSearch}
              />
            }
          />
          <Route
            path="/topics"
            element={
              <RequireAuth {...protectedProps}>
                <TopicsPage lang={lang} copy={copy} />
              </RequireAuth>
            }
          />
          <Route
            path="/topics/:topicId"
            element={
              <RequireAuth {...protectedProps}>
                <TopicDetailPage lang={lang} copy={copy} />
              </RequireAuth>
            }
          />
          <Route
            path="/guide/:guideId"
            element={
              <RequireAuth {...protectedProps}>
                <GuideDetailPage lang={lang} copy={copy} />
              </RequireAuth>
            }
          />
          <Route
            path="/common-problems"
            element={
              <RequireAuth {...protectedProps}>
                <CommonProblemsPage lang={lang} copy={copy} />
              </RequireAuth>
            }
          />
          <Route path="/family" element={<FamilyPage lang={lang} copy={copy} />} />
          <Route path="/about" element={<AboutPage copy={copy} />} />
          <Route
            path="/feedback"
            element={
              <RequireAuth {...protectedProps}>
                <FeedbackPage copy={copy} currentUser={currentUser} />
              </RequireAuth>
            }
          />
          <Route
            path="/insights"
            element={
              <RequireAuth {...protectedProps}>
                <InsightsPage copy={copy} />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route
            path="*"
            element={
              <HomePage
                lang={lang}
                copy={copy}
                currentUser={currentUser}
                onGoToSearch={handleOpenHeaderSearch}
              />
            }
          />
        </Routes>
      </main>

      {(pathname === '/topics' || pathname === '/about') && (
        <FeedbackSection copy={copy} />
      )}

      <footer className="border-t border-[#E5E2D8] bg-[#F2EFE7] py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-[#4F6257]">
          <div className="text-center md:text-left">
            <span className="font-bold text-[#143D29]">{copy.brandName}</span>
            {' — '}
            <span>{copy.footer.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {currentUser ? (
              <>
                <span className="text-xs font-semibold text-[#284033]">
                  Namaste, {currentUser.name}
                </span>

                <Link
                  to="/feedback"
                  className="text-xs font-semibold text-[#143D29] hover:underline"
                >
                  {copy.nav.feedbackLink}
                </Link>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
                >
                  {copy.footer.signOut}
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-xs font-semibold text-[#143D29] hover:underline"
              >
                {copy.authGate.googleButton}
              </Link>
            )}

            <div className="flex items-center gap-1.5 pl-1 border-l border-[#D6D2C6]">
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
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('hinglish');
  const [currentUser, setCurrentUser] = useState(() => getCurrentSession());
  const copy = UI_COPY[lang] || UI_COPY.hinglish;

  function handleSignOut() {
    clearCurrentSession();
    window.google?.accounts?.id?.disableAutoSelect?.();
    setCurrentUser(null);
  }

  return (
    <HashRouter>
      <AppShell
        lang={lang}
        setLang={setLang}
        copy={copy}
        currentUser={currentUser}
        onAuthorized={(user) => setCurrentUser(user)}
        onSignOut={handleSignOut}
      />
    </HashRouter>
  );
}
