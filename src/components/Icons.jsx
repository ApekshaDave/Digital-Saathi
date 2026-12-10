import React from 'react';
import {
  Wifi,
  Tv,
  Smartphone,
  CreditCard,
  Video,
  Users,
  ShieldCheck,
} from 'lucide-react';

export function DigitalSaathiLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left dark leaf */}
      <path
        d="M21 36C12.5 34.5 7 26.5 8 15.5C15.5 16.5 21 23 21 36Z"
        fill="#143D29"
      />
      {/* Right lighter leaf */}
      <path
        d="M21.5 36C21.5 22 27.5 11.5 36.5 8.5C38 19.5 32 32.5 21.5 36Z"
        fill="#2E6F4E"
      />
      {/* Subtle vein */}
      <path
        d="M21.5 35.5C24.5 26 29 18 35.5 11"
        stroke="#F7F5EE"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function WhatsAppCircleIcon({ className = 'w-11 h-11' }) {
  return (
    <div
      className={`${className} rounded-full bg-[#25D366] flex items-center justify-center shadow-xs shrink-0`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-6 h-6 text-white fill-current"
        aria-hidden="true"
      >
        <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.27h.01c5.51 0 9.98-4.47 9.98-9.98A9.93 9.93 0 0 0 12.03 2Zm5.8 14.15c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
      </svg>
    </div>
  );
}

const TOPIC_ICON_CONFIG = {
  wifi: {
    Icon: Wifi,
    wrapperClass: 'bg-linear-to-br from-[#38BDF8] to-[#0284C7] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.3,
  },
  tv: {
    Icon: Tv,
    wrapperClass: 'bg-linear-to-br from-[#EF4444] to-[#B91C1C] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
  users: {
    Icon: Users,
    wrapperClass: 'bg-linear-to-br from-[#60A5FA] via-[#3B82F6] to-[#4F46E5] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
  smartphone: {
    Icon: Smartphone,
    wrapperClass: 'bg-linear-to-br from-[#FB923C] to-[#EA580C] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
  payment: {
    Icon: CreditCard,
    wrapperClass: 'bg-linear-to-br from-[#A855F7] to-[#7E22CE] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
  video: {
    Icon: Video,
    wrapperClass: 'bg-linear-to-br from-[#2DD4BF] to-[#0F766E] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
  shield: {
    Icon: ShieldCheck,
    wrapperClass: 'bg-linear-to-br from-[#10B981] to-[#047857] shadow-xs',
    iconClass: 'w-5 h-5 text-white',
    strokeWidth: 2.2,
  },
};

export function TopicIcon({ name }) {
  if (name === 'whatsapp') {
    return <WhatsAppCircleIcon className="w-11 h-11" />;
  }

  const config = TOPIC_ICON_CONFIG[name] || TOPIC_ICON_CONFIG.wifi;
  const { Icon, wrapperClass, iconClass, strokeWidth } = config;

  return (
    <div
      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${wrapperClass}`}
    >
      <Icon className={iconClass} strokeWidth={strokeWidth} />
    </div>
  );
}

export function PhoneThumbnail({ type }) {
  if (type === 'whatsapp') {
    return (
      <div className="w-20 h-20 rounded-xl bg-linear-to-br from-[#F0F4EC] to-[#DCE4D5] overflow-hidden relative shrink-0 flex items-center justify-center border border-[#E2E4DC]">
        <div className="w-12 h-16 bg-[#17281F] rounded-lg rotate-[-10deg] translate-y-1.5 shadow-md flex items-center justify-center border-2 border-[#2A3F33]">
          <div className="w-10 h-13 bg-[#25D366] rounded-md flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white fill-current">
              <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.27h.01c5.51 0 9.98-4.47 9.98-9.98A9.93 9.93 0 0 0 12.03 2Zm5.8 14.15c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'wifi') {
    return (
      <div className="w-20 h-20 rounded-xl bg-linear-to-br from-[#F1ECE2] to-[#DFD7C8] overflow-hidden relative shrink-0 flex items-center justify-center border border-[#E2E4DC]">
        <div className="w-12 h-16 bg-[#1C242B] rounded-lg rotate-[-10deg] translate-y-1.5 shadow-md flex items-center justify-center border-2 border-[#354049]">
          <Wifi className="w-6 h-6 text-[#38BDF8]" strokeWidth={2.5} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-20 h-20 rounded-xl bg-linear-to-br from-[#EDE9E2] to-[#DDD6CA] overflow-hidden relative shrink-0 flex items-center justify-center border border-[#E2E4DC]">
      <div className="w-12 h-16 bg-[#141414] rounded-lg rotate-[-10deg] translate-y-1.5 shadow-md flex items-center justify-center border-2 border-[#333333]">
        <span className="text-[#E50914] font-extrabold text-2xl tracking-tighter">
          N
        </span>
      </div>
    </div>
  );
}
