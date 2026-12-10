import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TOPICS, GUIDES } from '../data/content';
import { pickLang } from '../utils/i18n';

const HTML_LANG_MAP = {
  hinglish: 'hi-Latn',
  en: 'en',
  hi: 'hi',
  gu: 'gu',
  ta: 'ta',
  te: 'te',
  mr: 'mr',
};

function upsertMeta(selector, attrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!data) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export default function SeoManager({ lang, copy }) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = HTML_LANG_MAP[lang] || 'en';

    let title = `${copy.brandName} — ${copy.brandTagline}`;
    let description = copy.hero.subtitle;
    let schema = null;

    if (pathname === '/') {
      title = `${copy.brandName} — ${copy.brandTagline}`;
      description = copy.hero.subtitle;
    } else if (pathname === '/topics') {
      title = `${copy.pages.allTopicsTitle} | ${copy.brandName}`;
      description = copy.pages.allTopicsSubtitle;
    } else if (pathname.startsWith('/topics/')) {
      const topicId = pathname.replace('/topics/', '');
      const topic = TOPICS.find((t) => t.id === topicId);
      if (topic) {
        const topicData = pickLang(topic, lang);
        title = `${topicData.title} | ${copy.brandName}`;
        description = `${topicData.title}: ${topicData.subtitle}`;
      }
    } else if (pathname.startsWith('/guide/')) {
      const guideId = pathname.replace('/guide/', '');
      const guide = GUIDES.find((g) => g.id === guideId);
      if (guide) {
        const gData = pickLang(guide, lang);
        title = `${gData.question} | ${copy.brandName}`;
        description = gData.summary || copy.hero.subtitle;
        schema = {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: gData.question,
          description: gData.summary,
          inLanguage: HTML_LANG_MAP[lang] || 'en',
          step: (gData.steps || []).map((stepText, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: `Step ${idx + 1}`,
            text: stepText,
          })),
        };
      }
    } else if (pathname === '/common-problems') {
      title = `${copy.pages.commonProblemsTitle} | ${copy.brandName}`;
      description = copy.pages.commonProblemsSubtitle;
    } else if (pathname === '/family') {
      title = `${copy.nav.forFamily} | ${copy.brandName}`;
      description = copy.familyPage.heroDesc;
    } else if (pathname === '/about') {
      title = `${copy.nav.about} | ${copy.brandName}`;
      description = copy.aboutPage.headline;
    } else if (pathname === '/feedback') {
      title = `${copy.nav.feedbackLink} | ${copy.brandName}`;
      description = copy.feedbackPage.subtitle;
    }

    document.title = title;
    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertJsonLd('ds-route-schema', schema);
  }, [pathname, lang, copy]);

  return null;
}
