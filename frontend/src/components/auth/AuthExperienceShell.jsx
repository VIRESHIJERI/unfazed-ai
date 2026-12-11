import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from '../common/BrandMark';

const experiences = {
  client: {
    label: 'A calmer space for you',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=85',
    imageAlt: 'A still alpine lake framed by forested mountains in soft daylight',
    note: 'Your next step can be a small one. Your client portal is opened through an invitation from your therapist.'
  },
  therapist: {
    label: 'For the work that matters',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=85',
    imageAlt: 'A welcoming, sunlit interior with natural textures and comfortable seating',
    note: 'A thoughtful home for the details of practice, so you can keep your attention on care.'
  }
};

const AuthExperienceShell = ({ audience = 'therapist', title, description, children }) => {
  const experience = experiences[audience] || experiences.therapist;

  return (
    <section className="auth-shell relative isolate flex min-h-screen items-center overflow-hidden bg-brand-900 px-4 py-8 sm:px-6 sm:py-10">
      <img
        key={audience}
        src={experience.image}
        alt={experience.imageAlt}
        fetchPriority="high"
        className="auth-background-motion absolute inset-0 h-full w-full object-cover"
      />
      <div className="auth-image-overlay absolute inset-0" aria-hidden="true" />
      <div className="auth-light auth-light-one absolute -left-20 top-0 h-72 w-72 rounded-full" aria-hidden="true" />
      <div className="auth-light auth-light-two absolute -bottom-24 right-0 h-80 w-80 rounded-full" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 py-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,0.85fr)] lg:gap-16 lg:py-8">
        <section className="auth-copy max-w-2xl text-white">
          <Link to="/" className="inline-flex items-center gap-3 rounded-full pr-4 text-white transition-opacity hover:opacity-85" aria-label="Unfazed home">
            <BrandMark className="h-11 w-11 rounded-2xl" dark />
            <span className="font-display text-3xl font-semibold tracking-tight">Unfazed</span>
          </Link>
          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F0D8E0] sm:mt-14">
            {experience.label}
          </p>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
            {description}
          </p>
          <p className="mt-7 hidden max-w-md border-l border-white/45 pl-4 text-sm leading-relaxed text-white/75 lg:block">
            {experience.note}
          </p>
        </section>

        <div className="auth-form-enter mx-auto w-full max-w-[540px]">
          <div className="auth-panel rounded-[1.75rem] border border-white/70 bg-[#FCFAF7]/95 p-5 shadow-[0_28px_90px_rgba(35,28,43,0.28)] backdrop-blur-xl sm:p-8 lg:p-9">
            {children}
          </div>
          <p className="mt-4 text-center text-[11px] text-white/75">
            A little more space for care.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AuthExperienceShell;
