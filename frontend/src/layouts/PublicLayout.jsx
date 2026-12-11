import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Shield, Heart, HelpCircle, Bug, Menu, X } from 'lucide-react';
import FeedbackModal from '../components/common/FeedbackModal';
import BrandMark from '../components/common/BrandMark';

const PublicLayout = () => {
  const location = useLocation();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('support');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const openFeedback = (type) => {
    setFeedbackType(type);
    setFeedbackOpen(true);
  };
  const immersiveAuth = ['/login', '/register', '/client/setup-password'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Top Nav */}
      {!immersiveAuth && <nav className="sticky top-0 z-40 border-b border-[#EAE4E9] bg-[#FBF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <BrandMark className="w-8 h-8 rounded-lg" />
            <span className="font-display text-2xl font-semibold tracking-tight text-[#302A37]">Unfazed</span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/therapists"
              className="px-3 py-2 text-sm font-medium text-[#68616E] transition-colors hover:text-brand-600"
            >
              Find a Therapist
            </Link>
            <Link
              to="/login"
              className="px-3 py-2 text-sm font-medium text-[#68616E] transition-colors hover:text-brand-600"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-700"
            >
              For Therapists
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-1.5 rounded-md text-[#6B6860] hover:bg-brand-50"
            onClick={() => setMobileNavOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile nav drawer */}
        {mobileNavOpen && (
          <div className="flex flex-col gap-3 border-t border-[#EAE4E9] bg-[#FBF9F6] px-4 py-4 md:hidden">
            <Link
              to="/therapists"
              className="text-sm font-semibold text-accent-600 hover:text-accent-700 py-2 border-b border-[#E8E4DC]"
              onClick={() => setMobileNavOpen(false)}
            >
              Find a Therapist
            </Link>
            <Link
              to="/login"
              className="text-sm font-semibold text-[#6B6860] hover:text-brand-500 py-2 border-b border-[#E8E4DC]"
              onClick={() => setMobileNavOpen(false)}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold bg-accent-500 text-white px-4 py-2 rounded-lg hover:bg-accent-600 text-center"
              onClick={() => setMobileNavOpen(false)}
            >
              For Therapists
            </Link>
          </div>
        )}
      </nav>}

      {/* Page Content */}
      <main className="flex-1 page-enter">
        <Outlet />
      </main>

      {/* Footer */}
      {!immersiveAuth && <footer className="bg-white border-t border-[#E8E4DC] py-8 text-xs text-[#9C9890]">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BrandMark className="w-7 h-7 rounded-lg" />
              <span className="font-semibold text-[#202821]">Unfazed — support for clients and practices</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-[#6B6860]">
              <Link to="/privacy" className="hover:text-brand-500 hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-brand-500 hover:underline">
                Terms of Service
              </Link>
              <button
                type="button"
                onClick={() => openFeedback('support')}
                className="hover:text-brand-500 hover:underline inline-flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5 text-brand-400" /> Contact Support
              </button>
              <button
                type="button"
                onClick={() => openFeedback('bug')}
                className="hover:text-rose-600 hover:underline inline-flex items-center gap-1"
              >
                <Bug className="w-3.5 h-3.5 text-rose-500" /> Report a Bug
              </button>
            </div>
          </div>

          <div className="border-t border-[#E8E4DC] pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#9C9890]">
            <p>© {new Date().getFullYear()} Unfazed Health Technologies. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-[#6B6860]">
                <Shield className="w-3.5 h-3.5 text-emerald-500" /> 256-Bit TLS Encrypted
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[#6B6860]">
                <Heart className="w-3.5 h-3.5 text-rose-500" /> For clients and therapists
              </span>
            </div>
          </div>
        </div>
      </footer>}

      <FeedbackModal
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        defaultType={feedbackType}
      />
    </div>
  );
};

export default PublicLayout;
