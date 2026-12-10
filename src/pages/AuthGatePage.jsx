import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import { DigitalSaathiLogo } from '../components/Icons';
import {
  getRegisteredUsers,
  findUserByEmail,
  registerAndLoginGoogleUser,
  loginSavedGoogleUser,
} from '../utils/storage';

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.105-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.225 1.16-3.24 0-5.985-2.19-6.965-5.14H1.03v3.14C3.045 21.14 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.035 14.01A7.18 7.18 0 0 1 4.65 12c0-.7.13-1.38.385-2.01V6.85H1.03A11.98 11.98 0 0 0 0 12c0 1.94.465 3.77 1.03 5.15l4.005-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.85c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.075 1.19 15.3 0 12 0 7.21 0 3.045 2.86 1.03 6.85l4.005 3.14C6.015 7.04 8.76 4.85 12 4.85Z"
      />
    </svg>
  );
}

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${(`00${c.charCodeAt(0).toString(16)}`).slice(-2)}`)
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export default function AuthGatePage({
  lang,
  setLang,
  copy,
  onAuthorized,
  onBackHome,
}) {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const gisContainerRef = useRef(null);

  const [step, setStep] = useState('google'); // 'google' | 'google-sheet' | 'details'
  const [googleAccount, setGoogleAccount] = useState(null); // { name, email }
  const [nameInput, setNameInput] = useState('');
  const [gender, setGender] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [phoneType, setPhoneType] = useState('');
  const [error, setError] = useState('');

  const savedAccounts = getRegisteredUsers().filter((u) => u.provider === 'google');
  const auth = copy.authGate;

  // Load real Google Identity Services button if VITE_GOOGLE_CLIENT_ID is configured
  useEffect(() => {
    if (!googleClientId || step !== 'google') return;

    function initGis() {
      if (!window.google?.accounts?.id || !gisContainerRef.current) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: (response) => {
          const payload = decodeJwtPayload(response.credential);
          if (!payload?.email) return;
          handleGoogleIdentity({
            name: payload.name || payload.email.split('@')[0],
            email: payload.email,
          });
        },
      });
      gisContainerRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(gisContainerRef.current, {
        theme: 'outline',
        size: 'large',
        width: 320,
        text: 'continue_with',
      });
    }

    if (window.google?.accounts?.id) {
      initGis();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGis;
    document.head.appendChild(script);
  }, [googleClientId, step]);

  function handleGoogleIdentity(account) {
    const existing = findUserByEmail(account.email);
    if (existing && existing.gender && existing.ageGroup && existing.phoneType) {
      const loggedIn = loginSavedGoogleUser(account.email);
      if (loggedIn) {
        onAuthorized(loggedIn);
        return;
      }
    }
    setGoogleAccount(account);
    setError('');
    setStep('details');
  }

  function handleGoogleSheetSubmit(e) {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (!cleanName) {
      setError(auth.errorGoogle);
      return;
    }
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'user';
    handleGoogleIdentity({ name: cleanName, email: `${slug}@gmail.com` });
  }

  function handleDetailsSubmit(e) {
    e.preventDefault();
    if (!gender || !ageGroup || !phoneType || !googleAccount) {
      setError(auth.errorDetails);
      return;
    }
    setError('');
    const user = registerAndLoginGoogleUser({
      name: googleAccount.name,
      email: googleAccount.email,
      gender,
      ageGroup,
      phoneType,
    });
    onAuthorized(user);
  }

  const pillClass = (selected) =>
    `px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer text-left ${
      selected
        ? 'bg-[#143D29] text-white border-[#143D29] shadow-2xs'
        : 'bg-[#FAF9F5] text-[#284033] border-[#D8D4C8] hover:border-[#143D29]'
    }`;

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#162E22] flex flex-col">
      {/* Minimal Top Bar */}
      <header className="border-b border-[#E7E4DA] bg-[#FAF9F5]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <DigitalSaathiLogo className="w-9 h-9 shrink-0" />
            <div className="leading-tight">
              <div className="text-[18px] font-bold text-[#143D29]">
                {copy.brandName}
              </div>
              <div className="text-[11px] font-medium text-[#5A6C61]">
                {copy.brandTagline}
              </div>
            </div>
          </div>

          <div
            className="inline-flex items-center bg-white border border-[#DCD9CE] rounded-full p-0.5 shadow-2xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('hinglish')}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                lang === 'hinglish'
                  ? 'bg-[#143D29] text-white'
                  : 'text-[#314438] hover:text-[#143D29]'
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#143D29] text-white'
                  : 'text-[#314438] hover:text-[#143D29]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </header>

      {/* Main Google OAuth Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-[560px] space-y-3">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E5D44] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{copy.pages.backHome}</span>
            </button>
          )}
          <div className="bg-white border border-[#E4E1D6] rounded-3xl shadow-sm overflow-hidden">
          <div className="bg-[#EEF2E7] border-b border-[#DCE2D2] px-6 sm:px-8 py-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-[#143D29] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E6F4E]" />
              <span>{auth.badge}</span>
            </div>
            <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#143D29] leading-snug">
              {auth.title}
            </h1>
            <p className="text-[15px] text-[#3E5346] leading-relaxed">
              {auth.subtitle}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {error && (
              <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-sm font-semibold text-[#991B1B]">
                {error}
              </div>
            )}

            {/* Step 1: Google OAuth button */}
            {step === 'google' && (
              <div className="space-y-4 py-2">
                {googleClientId ? (
                  <div className="flex justify-center" ref={gisContainerRef} />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setStep('google-sheet');
                    }}
                    className="w-full h-13 px-5 rounded-xl bg-white hover:bg-[#FAF9F5] border-2 border-[#D4D0C5] hover:border-[#143D29] text-[#1F2937] font-bold text-[16px] inline-flex items-center justify-center gap-3 shadow-xs transition-all cursor-pointer"
                  >
                    <GoogleGIcon />
                    <span>{auth.googleButton}</span>
                  </button>
                )}
              </div>
            )}

            {/* Step 1b: Google Account Picker (when no GIS client ID is configured) */}
            {step === 'google-sheet' && (
              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep('google');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E5D44] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <div className="flex items-center gap-3">
                  <GoogleGIcon />
                  <div>
                    <h2 className="text-lg font-bold text-[#143D29]">
                      {auth.googleSheetTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A5E53]">
                      {auth.googleSheetSubtitle}
                    </p>
                  </div>
                </div>

                {savedAccounts.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#5A6C61]">
                      {auth.savedAccountsLabel}
                    </div>
                    <div className="space-y-2">
                      {savedAccounts.map((acc) => (
                        <button
                          key={acc.contactKey}
                          type="button"
                          onClick={() =>
                            handleGoogleIdentity({
                              name: acc.name,
                              email: acc.contact,
                            })
                          }
                          className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF9F5] hover:bg-[#EEF3EA] border border-[#DCD9CE] text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 rounded-full bg-[#143D29] text-white font-bold text-sm flex items-center justify-center shrink-0">
                              {acc.name.charAt(0).toUpperCase()}
                            </span>
                            <div>
                              <div className="text-sm font-bold text-[#143D29]">
                                {acc.name}
                              </div>
                              <div className="text-xs text-[#55675C]">
                                {acc.contact}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#143D29]" />
                        </button>
                      ))}
                    </div>
                    <div className="text-xs font-bold text-[#5A6C61] pt-2">
                      {auth.orNewGoogle}
                    </div>
                  </div>
                )}

                <form onSubmit={handleGoogleSheetSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-[#143D29] mb-1.5">
                      {auth.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder={auth.namePlaceholder}
                      className="w-full h-12 px-4 rounded-xl bg-[#FAF9F5] border border-[#CFCBC0] text-[15px] text-[#143D29] focus:bg-white focus:border-[#143D29] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <GoogleGIcon />
                    <span>{auth.googleVerifyBtn}</span>
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Demographics (Gender, Age Group, Phone Type) */}
            {step === 'details' && googleAccount && (
              <form onSubmit={handleDetailsSubmit} className="space-y-5">
                <div className="flex items-center justify-between gap-3 bg-[#F4F6F0] border border-[#DCE2D2] rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <GoogleGIcon />
                    <div className="min-w-0">
                      <div className="text-xs text-[#4A5E53]">
                        {auth.signedInAs}
                      </div>
                      <div className="text-sm font-bold text-[#143D29] truncate">
                        {googleAccount.name}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setGoogleAccount(null);
                      setError('');
                      setStep('google');
                    }}
                    className="text-xs font-semibold text-[#2E5D44] hover:underline shrink-0 cursor-pointer"
                  >
                    {auth.changeAccount}
                  </button>
                </div>

                {/* Gender */}
                <div>
                  <div className="text-sm font-bold text-[#143D29] mb-2">
                    {auth.genderLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {auth.genders.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={pillClass(gender === g)}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Age Group */}
                <div>
                  <div className="text-sm font-bold text-[#143D29] mb-2">
                    {auth.ageLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {auth.ageGroups.map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setAgeGroup(age)}
                        className={pillClass(ageGroup === age)}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Phone Type */}
                <div>
                  <div className="text-sm font-bold text-[#143D29] mb-2">
                    {auth.phoneLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {auth.phoneTypes.map((phone) => (
                      <button
                        key={phone}
                        type="button"
                        onClick={() => setPhoneType(phone)}
                        className={pillClass(phoneType === phone)}
                      >
                        {phone}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-13 rounded-xl bg-[#143D29] hover:bg-[#0F3120] text-white font-bold text-[16px] inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>{auth.submitProfile}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}
