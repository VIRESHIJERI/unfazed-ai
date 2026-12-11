import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import {
  Calendar, HeartHandshake, Sparkles, ArrowRight
} from 'lucide-react';
import Reveal from '../../components/common/Reveal';

const TherapistDirectoryPreview = () => {
  const [therapists, setTherapists] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTherapists = async () => {
      try {
        const { data } = await api.get('/public/therapists?limit=50&page=1&sort=newest');
        setTherapists(data.therapists || []);
        setTotal(data.pagination?.total || 0);
      } catch (err) {
        console.error('Failed to load public therapist directory:', err);
        setError('Therapist profiles are temporarily unavailable.');
      } finally {
        setLoading(false);
      }
    };

    fetchTherapists();
  }, []);

  return (
    <Reveal as="section" className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-600">Find your person</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1C1C1A] mt-2">Meet therapists on Unfazed</h2>
          <p className="text-sm text-[#6B6860] mt-2 max-w-xl">
            Get to know their approach, focus areas, and session details before you reach out.
          </p>
        </div>
        <Link to="/therapists" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
          Explore the directory <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-[#6B6860]" role="status">Loading therapist profiles...</p>
      ) : error ? (
        <p className="py-8 text-center text-sm text-rose-700" role="status">{error}</p>
      ) : therapists.length ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {therapists.map((therapist) => (
              <article key={therapist._id || therapist.slug} className="bg-white rounded-2xl border border-[#E8E4DC] p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-center gap-3">
                  {therapist.profileImageUrl ? (
                    <img src={therapist.profileImageUrl} alt="" className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-brand-50 text-brand-600 font-bold flex items-center justify-center" aria-hidden="true">
                      {therapist.name?.charAt(0)?.toUpperCase() || 'T'}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-[#1C1C1A] truncate">{therapist.name}</h3>
                    <p className="text-xs text-[#6B6860] truncate">{therapist.title || 'Therapist'}</p>
                  </div>
                </div>
                {therapist.specializations?.length > 0 && (
                  <p className="text-xs text-[#6B6860] mt-3 line-clamp-2">
                    {therapist.specializations.slice(0, 3).join(' / ')}
                  </p>
                )}
                <div className="mt-4 pt-4 border-t border-[#F0EDE6] flex items-center justify-between gap-3">
                  <p className="text-xs text-[#6B6860]">
                    {therapist.hourlyRate ? `From Rs. ${therapist.hourlyRate.toLocaleString('en-IN')} / session` : 'Session details on profile'}
                  </p>
                  <Link to={`/${therapist.slug}`} className="shrink-0 text-xs font-semibold text-brand-600 hover:text-brand-700">
                    View profile <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="text-xs text-[#6B6860] text-center mt-6">
            Showing {therapists.length} of {total} therapist profiles.
          </p>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#D9C9AB] bg-white/70 py-10 text-center">
          <p className="text-sm font-semibold text-[#1C1C1A]">No therapist profiles are published yet.</p>
          <p className="text-xs text-[#6B6860] mt-1">Please check back soon or explore the directory.</p>
          <Link to="/therapists" className="inline-flex mt-3 text-xs font-semibold text-brand-600 hover:underline">
            Browse the therapist directory
          </Link>
        </div>
      )}
    </Reveal>
  );
};

const LandingPage = () => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      <section className="relative isolate flex min-h-[620px] items-center justify-center overflow-hidden bg-[#554B62] sm:min-h-[680px]">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=88"
            alt="A still alpine lake reflecting forested mountains in the soft morning light"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#302A37]/30 via-[#302A37]/30 to-[#302A37]/55" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(48,42,55,0.22)_100%)]" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-5xl px-5 py-24 text-center text-white sm:px-8 sm:py-32">
            <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#F0D8E0]" aria-hidden="true" />
              A softer place to begin
            </p>
            <h1 className="mx-auto mt-7 max-w-4xl font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Your Mental Health Matters.
              <span className="mt-2 block text-[#F1DDE4]">We&apos;re Here for You.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Find care that feels right, or bring a little more ease to the practice you&apos;ve built.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex min-w-40 items-center justify-center gap-2 rounded-full bg-[#F8F5F0] px-7 py-3.5 text-sm font-semibold text-brand-800 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/therapists"
                className="inline-flex min-w-48 items-center justify-center rounded-full border border-white/70 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Explore Therapists
              </Link>
            </div>
            <p className="mt-5 text-xs text-white/75">
              Already part of Unfazed? <Link to="/login" className="font-semibold text-white underline underline-offset-4">Sign in</Link>
            </p>
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8F5F0] to-transparent" aria-hidden="true" />
      </section>

      <Reveal as="section" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-600">Welcome to Unfazed</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#302A37] sm:text-4xl">Wherever you are in the journey, start here.</h2>
        </div>
        <div className="mt-8 grid md:grid-cols-2 gap-5">
          <article className="rounded-3xl bg-white border border-[#E8E4DC] p-6 sm:p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-accent-50 text-accent-700 flex items-center justify-center" aria-hidden="true">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-accent-700">For clients</p>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#1C1C1A]">Find care that feels like a fit.</h3>
            <p className="mt-3 text-sm text-[#6B6860] leading-relaxed">
              Explore therapist profiles, learn about their approach, and choose a time that works for you.
            </p>
            <Link to="/therapists" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-accent-700 hover:text-accent-800">
              Explore therapists <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
          <article className="rounded-3xl bg-[#F3EEF4] border border-[#E8E0EA] p-6 sm:p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center" aria-hidden="true">
              <Calendar className="w-6 h-6" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">For therapists</p>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#1C1C1A]">Make more room for your work.</h3>
            <p className="mt-3 text-sm text-[#6B6860] leading-relaxed">
              Share your practice, manage appointments and clients, and keep session payments organized.
            </p>
            <Link to="/register" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-brand-700 hover:text-brand-800">
              Create your practice profile <ArrowRight className="w-4 h-4" />
            </Link>
          </article>
        </div>
      </Reveal>

      <TherapistDirectoryPreview />

      <Reveal as="section" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 border-y border-[#E5E3DA] py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-700">A practice that feels lighter</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#202821] sm:text-5xl">Less admin around the work that matters.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['01', 'Appointments, in one place', 'Review requests, plan sessions, and keep availability up to date.'],
              ['02', 'Client relationships, considered', 'Manage client details and invitations from a secure therapist workspace.'],
              ['03', 'A clearer view of your practice', 'Bring session activity, payments, and practice trends together.']
            ].map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-[#E8E7DF] bg-white p-5 transition-shadow hover:shadow-md">
                <span className="text-xs font-semibold tracking-widest text-accent-700">{number}</span>
                <h3 className="mt-5 text-base font-semibold text-[#202821]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77766E]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-brand-700 text-white">
          <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-200">A helpful hand, when you need one</p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">Find your way around, without breaking your flow.</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                The Unfazed guide can take you to common areas and explain everyday workflows by voice or text. It never opens clinical notes or client records for you.
              </p>
              <p className="mt-4 text-xs text-white/60">AI-powered answers depend on server configuration. Voice input also depends on browser support and microphone permission.</p>
            </div>
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-32 sm:w-32" aria-hidden="true">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-700 shadow-xl sm:h-20 sm:w-20">
                <Sparkles className="h-7 w-7 sm:h-9 sm:w-9" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="bg-[#F3EEF4] py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-600">A clear next step</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1C1C1A]">Simple to begin, thoughtful at every step.</h2>
          </div>
          <div className="mt-9 grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white p-6 sm:p-7 border border-[#E8E4DC]">
              <h3 className="text-lg font-bold text-[#1C1C1A]">If you are looking for a therapist</h3>
              <ol className="mt-5 space-y-4">
                {[
                  ['01', 'Explore profiles', 'Get a feel for each therapist and their areas of focus.'],
                  ['02', 'Choose what feels right', 'Review the details and availability on their profile.'],
                  ['03', 'Book a session', 'Select a time and take your next step.']
                ].map(([number, title, description]) => (
                  <li key={number} className="flex gap-3">
                    <span className="text-xs font-bold text-accent-600 pt-0.5">{number}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#1C1C1A]">{title}</p>
                      <p className="text-xs text-[#6B6860] mt-0.5">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl bg-brand-600 p-6 sm:p-7 text-white">
              <h3 className="text-lg font-bold">If you are a therapist</h3>
              <ol className="mt-5 space-y-4">
                {[
                  ['01', 'Set up your profile', 'Introduce your practice and the support you offer.'],
                  ['02', 'Set your availability', 'Let clients find appointment times that suit them.'],
                  ['03', 'Manage your practice', 'Keep bookings, client details, and session payments in one place.']
                ].map(([number, title, description]) => (
                  <li key={number} className="flex gap-3">
                    <span className="text-xs font-bold text-[#F4BE9A] pt-0.5">{number}</span>
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="text-xs text-white/70 mt-0.5">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-[2rem] bg-[#E9E4D9] p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Your next chapter</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1C1C1A]">A little support can make a big difference.</h2>
            <p className="mt-2 text-sm text-[#6B6860]">
              Find the path that feels right for you. We will meet you there.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/therapists" className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 hover:bg-accent-600 px-5 py-3 text-sm font-bold text-white transition-colors">
              Find a therapist <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#FAF8F4] px-5 py-3 text-sm font-bold text-brand-700 transition-colors">
              Join as a therapist
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default LandingPage;
