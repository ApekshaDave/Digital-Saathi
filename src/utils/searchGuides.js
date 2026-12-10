const FILLER_WORDS = new Set([
  'a', 'an', 'the', 'to', 'in', 'on', 'of', 'for', 'and', 'or', 'is', 'are',
  'my', 'me', 'how', 'what', 'why', 'when', 'where', 'with', 'from', 'not',
  'ka', 'ki', 'ke', 'ko', 'mein', 'me', 'par', 'pe', 'se', 'hai', 'hain',
  'ho', 'raha', 'rahi', 'rahe', 'nahi', 'nai', 'nhi', 'kaise', 'kya', 'karna',
  'karein', 'karu', 'aur', 'ya', 'bhi', 'kisi', 'koi', 'mera', 'meri', 'apna',
  'apne', 'par', 'wala', 'wali', 'wale',
]);

const SYNONYM_GROUPS = [
  ['audio', 'voice', 'mic', 'microphone', 'record', 'recording', 'awaaz', 'awaz', 'sound', 'speaker', 'volume', 'earpiece', 'sunai', 'bolkar'],
  ['photo', 'foto', 'pic', 'pics', 'picture', 'pictures', 'image', 'images', 'tasveer', 'gallery', 'camera', 'blurry', 'dhundhla', 'hd'],
  ['send', 'bhejna', 'bhejein', 'bhejo', 'share', 'attach'],
  ['video', 'vedio', 'vidio', 'vdo', 'facetime', 'camera', 'flip', 'chehra'],
  ['call', 'calls', 'calling', 'phone', 'ring', 'ghanti', 'answer', 'uthana', 'missed', 'mute', 'unmute'],
  ['wifi', 'internet', 'net', 'network', 'connect', 'connection', 'slow', 'reconnecting', 'data', 'router', 'password'],
  ['tv', 'netflix', 'hotstar', 'youtube', 'ott', 'movie', 'movies', 'film', 'serial', 'show', 'remote'],
  ['payment', 'upi', 'pay', 'paise', 'paisa', 'money', 'gpay', 'phonepe', 'paytm', 'qr', 'balance', 'bank', 'pin'],
  ['scam', 'fraud', 'fake', 'nakli', 'dhokha', 'thag', 'otp', 'kyc', 'lottery', 'bijli', 'electricity', 'link', 'hack', 'hacked', 'blackmail', 'unknown', 'stranger', 'anjaan', 'block', 'report', 'safety', 'suraksha'],
  ['text', 'font', 'size', 'bada', 'large', 'small', 'chhota', 'akshar', 'eyesight', 'aankh', 'ankh', 'eyes', 'zoom', 'dikhta'],
  ['keyboard', 'typing', 'type', 'likhna', 'keys', 'hindi', 'english', 'bhasha', 'language', 'autocorrect', 'spacebar'],
  ['storage', 'space', 'jagah', 'memory', 'full', 'bhar', 'clean', 'saaf', 'hang', 'lag', 'slow', 'atak', 'restart', 'purana'],
  ['delete', 'mita', 'mitana', 'remove', 'hata', 'hatana', 'wrong', 'galat', 'edit', 'sudhar', 'sudharna', 'undo', 'archive', 'archived', 'gayab', 'missing'],
  ['group', 'groups', 'shor', 'noisy', 'mute', 'silent', 'chup', 'exit', 'leave', 'chhodna', 'nikalna'],
  ['pdf', 'document', 'documents', 'file', 'files', 'report', 'bill', 'ticket', 'download'],
  ['notification', 'notifications', 'alert', 'alerts', 'bell', 'ghanti', 'tone', 'ringtone', 'vibrate', 'vibration', 'battery'],
  ['backup', 'restore', 'recover', 'install', 'setup', 'verify'],
  ['privacy', 'private', 'last seen', 'dp', 'profile', 'status', 'location', 'lock'],
  ['facebook', 'fb', 'social', 'like', 'comment', 'post', 'posts', 'friend'],
  ['emoji', 'emojis', 'sticker', 'stickers', 'gif', 'gifs', 'smiley', 'heart', 'reaction', 'ticks', 'tick'],
  ['whatsapp', 'watsapp', 'whatsap', 'whtsapp', 'msg', 'message', 'messages', 'chat', 'chats'],
];

const SYNONYM_LOOKUP = (() => {
  const map = new Map();
  for (const group of SYNONYM_GROUPS) {
    for (const term of group) {
      const existing = map.get(term) || new Set();
      for (const peer of group) {
        if (peer !== term) existing.add(peer);
      }
      map.set(term, existing);
    }
  }
  return map;
})();

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function phoneticNormalize(word) {
  return word
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/(.)\1+/g, '$1');
}

function editDistance(a, b) {
  if (a === b) return 0;
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > 2) return 3;

  const dp = Array.from({ length: al + 1 }, () => new Array(bl + 1).fill(0));
  for (let i = 0; i <= al; i++) dp[i][0] = i;
  for (let j = 0; j <= bl; j++) dp[0][j] = j;

  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[al][bl];
}

const SEARCHABLE_LANG_KEYS = ['hinglish', 'en', 'hi', 'gu', 'ta', 'te', 'mr'];

function getGuideIndex(guide) {
  const titleParts = [];
  const summaryParts = [];
  for (const key of SEARCHABLE_LANG_KEYS) {
    if (guide[key]?.question) titleParts.push(guide[key].question);
    if (guide[key]?.summary) summaryParts.push(guide[key].summary);
  }
  const titleText = normalizeText(titleParts.join(' '));
  const summaryText = normalizeText(summaryParts.join(' '));
  const keywordText = normalizeText(
    `${guide.keywords.join(' ')} ${guide.categoryId || ''} ${guide.topicId || ''}`
  );
  const combined = `${titleText} ${summaryText} ${keywordText}`;
  const words = Array.from(new Set(combined.split(' ').filter(Boolean)));
  const phoneticWords = words.map(phoneticNormalize);

  return { titleText, summaryText, keywordText, combined, words, phoneticWords };
}

function expandTokenSynonyms(token) {
  const peers = new Set();
  const direct = SYNONYM_LOOKUP.get(token);
  if (direct) {
    for (const p of direct) peers.add(p);
  }
  const phon = phoneticNormalize(token);
  const phonMatch = SYNONYM_LOOKUP.get(phon);
  if (phonMatch) {
    for (const p of phonMatch) peers.add(p);
  }
  // Also match partial keys when user types >= 4 chars (e.g. "notif" -> "notification")
  if (token.length >= 4) {
    for (const [key, groupPeers] of SYNONYM_LOOKUP.entries()) {
      if (key.startsWith(token) || editDistance(token, key) <= (token.length >= 6 ? 2 : 1)) {
        peers.add(key);
        for (const p of groupPeers) peers.add(p);
      }
    }
  }
  return Array.from(peers);
}

function scoreGuide(guide, cleanQuery, meaningfulTokens) {
  const idx = getGuideIndex(guide);
  let score = 0;
  let matchedCount = 0;

  if (idx.titleText.includes(cleanQuery)) score += 60;
  else if (idx.keywordText.includes(cleanQuery)) score += 45;
  else if (idx.combined.includes(cleanQuery)) score += 30;

  for (const token of meaningfulTokens) {
    const phonToken = phoneticNormalize(token);
    let tokenMatched = false;

    if (idx.keywordText.includes(token)) {
      score += 24;
      tokenMatched = true;
    } else if (idx.titleText.includes(token)) {
      score += 22;
      tokenMatched = true;
    } else if (idx.summaryText.includes(token)) {
      score += 14;
      tokenMatched = true;
    }

    if (!tokenMatched && phonToken.length >= 3) {
      const phonHit = idx.phoneticWords.some(
        (w) => w === phonToken || (w.length >= 4 && w.startsWith(phonToken))
      );
      if (phonHit) {
        score += 16;
        tokenMatched = true;
      }
    }

    if (!tokenMatched && token.length >= 4) {
      const maxDist = token.length >= 6 ? 2 : 1;
      const fuzzyHit = idx.words.some(
        (w) => w.length >= 4 && editDistance(token, w) <= maxDist
      );
      if (fuzzyHit) {
        score += 11;
        tokenMatched = true;
      }
    }

    // Synonym expansion
    const synonyms = expandTokenSynonyms(token);
    let synMatched = false;
    const isAudioQuery = token === 'audio' || token === 'awaz' || token === 'awaaz' || token === 'voice';
    if (isAudioQuery && guide.categoryId === 'voice-notes') {
      score += 24;
      synMatched = true;
    }

    for (const syn of synonyms) {
      const hasTitleOrKw =
        syn.length <= 3
          ? idx.words.includes(syn)
          : idx.titleText.includes(syn) || idx.keywordText.includes(syn);
      const hasSummary =
        syn.length <= 3 ? idx.words.includes(syn) : idx.summaryText.includes(syn);

      if (hasTitleOrKw) {
        score += tokenMatched ? 4 : 15;
        synMatched = true;
        break;
      }
      if (hasSummary) {
        score += tokenMatched ? 2 : 9;
        synMatched = true;
        break;
      }
    }

    if (tokenMatched || synMatched) {
      matchedCount += 1;
    }
  }

  if (meaningfulTokens.length > 1 && matchedCount > 0) {
    score += matchedCount * 18;
  }

  if (score > 0 && guide.featured) {
    score += 3;
  }

  return score;
}

export function searchGuides(guides, rawQuery, { maxResults = null } = {}) {
  const cleanQuery = normalizeText(rawQuery);
  if (!cleanQuery) return guides;

  const rawTokens = cleanQuery.split(' ').filter(Boolean);
  const filtered = rawTokens.filter((t) => !FILLER_WORDS.has(t));
  const meaningfulTokens = filtered.length > 0 ? filtered : rawTokens;

  const scored = guides
    .map((guide) => ({
      guide,
      score: scoreGuide(guide, cleanQuery, meaningfulTokens),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.guide);

  return maxResults ? scored.slice(0, maxResults) : scored;
}
