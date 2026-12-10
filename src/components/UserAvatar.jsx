import React from 'react';
import avatarMaleImg from '../assets/avatar-male.jpg';
import avatarFemaleImg from '../assets/avatar-female.jpg';

export function getUserAvatarSrc(gender) {
  const g = (gender || '').toLowerCase();
  if (g.includes('female') || g.includes('mahila')) return avatarFemaleImg;
  if (g.includes('male') || g.includes('purush')) return avatarMaleImg;
  return null;
}

export default function UserAvatar({ user, className = 'w-10 h-10', textClassName = 'text-sm sm:text-base' }) {
  const avatarSrc = getUserAvatarSrc(user?.gender);
  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U';

  if (avatarSrc) {
    return (
      <span
        className={`${className} rounded-full overflow-hidden inline-flex items-center justify-center bg-[#143D29] shrink-0`}
      >
        <img
          src={avatarSrc}
          alt={user?.name ? `${user.name} profile` : 'User profile'}
          className="w-full h-full object-cover object-center scale-[1.06]"
        />
      </span>
    );
  }

  return (
    <span
      className={`${className} rounded-full bg-[#143D29] text-white font-bold ${textClassName} inline-flex items-center justify-center shrink-0`}
    >
      {initial}
    </span>
  );
}
