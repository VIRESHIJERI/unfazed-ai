import React from 'react';

const BrandMark = ({ className = 'w-9 h-9', dark = false }) => (
  <div
    className={`${className} rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-sm shrink-0`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 32 32" className="w-[70%] h-[70%]" fill="none">
      <path d="M16 25V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 15C10.8 15 8.5 12.5 8.5 8.5c4.4 0 7.5 2.2 7.5 6.5Z" stroke="#C9D6C5" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M16 19c5.2 0 7.5-2.5 7.5-6.5-4.4 0-7.5 2.2-7.5 6.5Z" stroke={dark ? '#FFFFFF' : '#E5EDE2'} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M11 25h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </div>
);

export default BrandMark;
