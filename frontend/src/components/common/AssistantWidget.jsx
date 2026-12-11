import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bot, CircleAlert, Mic, MicOff, Send, Sparkles, Square, Volume2, VolumeX, Waves, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

const getAppRoute = (message, role) => {
  const text = message.toLowerCase();
  if (/\b(clinical notes?|session notes?|diagnos(?:is|es)|patient records?|client records?)\b/.test(text)) {
    return { reply: 'I can’t access clinical notes or private client records. I can guide you to general areas of the app, but please open sensitive information directly in the authenticated workspace.' };
  }

  if (/\b(appointment|appointments|calendar|booking|bookings|schedule|session)\b/.test(text)) {
    return {
      path: role === 'CLIENT' ? '/client/bookings' : '/dashboard/calendar',
      title: role === 'CLIENT' ? 'your bookings' : 'Calendar & Bookings',
      reply: role === 'CLIENT'
        ? 'I’ve opened your bookings. You can review upcoming and past sessions there.'
        : 'I’ve opened Calendar & Bookings. You can review requests, create a session, and manage availability there.'
    };
  }

  if (/\b(client|clients|crm)\b/.test(text)) {
    if (role !== 'THERAPIST') return { reply: 'Client management is only available in a therapist workspace. I can help you find your own bookings or profile instead.' };
    return { path: '/dashboard/clients', title: 'Clients', reply: 'I’ve opened Clients, where you can manage your practice contacts and invitations.' };
  }

  if (/\b(analytic|analytics|revenue|growth)\b/.test(text)) {
    if (role !== 'THERAPIST') return { reply: 'Practice analytics are available to therapists. I can help with your bookings, payments, chat, or profile.' };
    return { path: '/dashboard/analytics', title: 'Practice Analytics', reply: 'I’ve opened Practice Analytics. Your dashboard shows practice-level trends and totals.' };
  }

  if (/\b(payment|payments|invoice|billing)\b/.test(text)) {
    return {
      path: role === 'CLIENT' ? '/client/payments' : '/dashboard/payments',
      title: 'Payments',
      reply: 'I’ve opened Payments so you can review payment history and invoices.'
    };
  }

  if (/\b(chat|message|messages)\b/.test(text)) {
    return {
      path: role === 'CLIENT' ? '/client/chat' : '/dashboard/chat',
      title: 'Chat',
      reply: 'I’ve opened Chat, where you can continue your existing conversations.'
    };
  }

  if (/\b(profile|account|settings|availability)\b/.test(text)) {
    if (/\bavailability\b/.test(text) && role === 'THERAPIST') {
      return { path: '/dashboard/calendar', title: 'Calendar & Bookings', reply: 'I’ve opened Calendar & Bookings. Choose the availability tab to update your hours.' };
    }
    return {
      path: role === 'CLIENT' ? '/client/profile' : '/dashboard/profile',
      title: 'Profile',
      reply: 'I’ve opened your profile. You can review and update the details available to your account there.'
    };
  }

  if (/\b(subscription|plan|upgrade)\b/.test(text) && role === 'THERAPIST') {
    return { path: '/dashboard/subscription', title: 'Subscription & Plans', reply: 'I’ve opened Subscription & Plans, where you can review your current plan and options.' };
  }

  return null;
};

const SpeechRecognitionApi = typeof window !== 'undefined'
  ? window.SpeechRecognition || window.webkitSpeechRecognition
  : null;

const AssistantWidget = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello. I can help you find your way around Unfazed and explain common workflows.' }
  ]);
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [aiConfigured, setAiConfigured] = useState(null);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef(null);

  useEffect(() => {
    if (transcriptRef.current) transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => () => {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
  }, []);

  const speak = (text) => {
    if (muted || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const addAssistantMessage = (text) => {
    setMessages((current) => [...current, { role: 'assistant', text }]);
    speak(text);
  };

  const submitMessage = async (value = input) => {
    const question = value.trim();
    if (!question || processing) return;
    setInput('');
    setSpeechError('');
    setMessages((current) => [...current, { role: 'user', text: question }]);

    const appRoute = getAppRoute(question, user?.role);
    if (appRoute?.path && !user) {
      addAssistantMessage('Sign in to access your workspace. I can guide you to public therapist profiles and booking information without an account.');
      return;
    }
    if (appRoute) {
      if (appRoute.path && appRoute.path !== location.pathname) navigate(appRoute.path);
      addAssistantMessage(appRoute.reply);
      return;
    }

    if (!user) {
      addAssistantMessage('Sign in to use contextual practice guidance. You can still browse therapist profiles and public booking information without signing in.');
      return;
    }

    setProcessing(true);
    try {
      const { data } = await api.post('/assistant/respond', { message: question });
      setAiConfigured(true);
      addAssistantMessage(data.reply);
    } catch (error) {
      const isUnconfigured = error.response?.status === 503 && error.response?.data?.configured === false;
      if (isUnconfigured) {
        setAiConfigured(false);
        addAssistantMessage('AI guidance is not configured on this server yet. Navigation help remains available; an administrator must configure OPENAI_API_KEY on the backend to enable AI answers.');
      } else {
        addAssistantMessage(error.response?.data?.message || 'I couldn’t reach the assistant service. Please try again in a moment.');
      }
    } finally {
      setProcessing(false);
    }
  };

  const startListening = () => {
    setSpeechError('');
    if (!SpeechRecognitionApi) {
      setSpeechError('Voice input is not supported in this browser. You can still type your question.');
      return;
    }

    const recognition = new SpeechRecognitionApi();
    recognitionRef.current = recognition;
    recognition.lang = navigator.language || 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInput(transcript);
        submitMessage(transcript);
      }
    };
    recognition.onerror = (event) => {
      const messagesByError = {
        'not-allowed': 'Microphone access was blocked. Allow microphone access in your browser settings to use voice input.',
        'service-not-allowed': 'Your browser does not allow speech recognition for this site.',
        'no-speech': 'No speech was detected. Try again or type your question.'
      };
      setSpeechError(messagesByError[event.error] || 'Voice input stopped unexpectedly. Please try again.');
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    try {
      recognition.start();
    } catch {
      setListening(false);
      setSpeechError('Voice input could not start. Please try again or type your question.');
    }
  };

  const stopAssistant = () => {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
    setListening(false);
    setSpeaking(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      {open && (
        <section
          className="mb-3 flex w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#E5E3DA] bg-white shadow-[0_24px_70px_rgba(32,40,33,0.2)]"
          aria-label="Unfazed assistant"
        >
          <header className="flex items-center justify-between bg-brand-700 px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                <Sparkles className="h-5 w-5 text-accent-200" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold">Unfazed guide</h2>
                <p className="text-[11px] text-white/70">Product help, at your pace</p>
              </div>
            </div>
            <button type="button" onClick={() => { stopAssistant(); setOpen(false); }} className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white" aria-label="Close assistant">
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="border-b border-[#EAE8E1] bg-[#F7F5F0] px-4 py-2.5 text-[11px] leading-relaxed text-[#686D64]">
            General app guidance only. It can’t access clinical notes or client records. Please don’t share personal health information.
          </div>

          <div ref={transcriptRef} className="flex max-h-72 min-h-44 flex-col gap-3 overflow-y-auto p-4" role="log" aria-live="polite" aria-label="Assistant conversation">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === 'user' ? 'self-end rounded-br-md bg-brand-600 text-white' : 'self-start rounded-bl-md bg-[#F2F1EC] text-[#28342B]'}`}>
                {message.text}
              </div>
            ))}
            {processing && <p className="self-start text-xs text-[#77766E]" role="status">Thinking…</p>}
          </div>

          {aiConfigured === false && (
            <div className="flex items-start gap-2 border-t border-amber-100 bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-900" role="status">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              AI answers require server configuration. Navigation help is still available.
            </div>
          )}

          {(speechError || (!SpeechRecognitionApi && open)) && (
            <p className="px-4 pb-2 text-xs text-rose-700" role="status">{speechError || 'Voice input is not supported in this browser. You can type instead.'}</p>
          )}

          <form
            className="flex items-center gap-2 border-t border-[#EAE8E1] p-3"
            onSubmit={(event) => { event.preventDefault(); submitMessage(); }}
          >
            <button
              type="button"
              onClick={listening ? stopAssistant : startListening}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${listening ? 'bg-rose-100 text-rose-700' : 'bg-[#F2F1EC] text-brand-700 hover:bg-brand-100'}`}
              aria-label={listening ? 'Stop listening' : 'Start voice input'}
              aria-pressed={listening}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#202821] outline-none placeholder:text-[#92948C] focus:ring-0"
              placeholder="Ask about using Unfazed"
              aria-label="Message the assistant"
              maxLength={1000}
            />
            <button
              type="submit"
              disabled={!input.trim() || processing}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <footer className="flex items-center justify-between border-t border-[#F0EFEA] px-4 py-2">
            <div className="flex items-center gap-2 text-[11px] text-[#77766E]" aria-live="polite">
              {(listening || speaking) && <span className="assistant-wave flex h-4 items-center gap-0.5" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <span key={i} className="h-3 w-0.5 origin-center rounded-full bg-accent-600" />)}</span>}
              <span>{listening ? 'Listening…' : processing ? 'Processing…' : speaking ? 'Speaking…' : aiConfigured === false ? 'AI not configured' : 'Ready'}</span>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => { setMuted((value) => !value); if (!muted) window.speechSynthesis?.cancel(); }} className="rounded-lg p-2 text-[#77766E] hover:bg-[#F2F1EC]" aria-label={muted ? 'Unmute spoken responses' : 'Mute spoken responses'} aria-pressed={muted}>
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button type="button" onClick={stopAssistant} className="rounded-lg p-2 text-[#77766E] hover:bg-[#F2F1EC]" aria-label="Stop voice assistant">
                <Square className="h-3.5 w-3.5" />
              </button>
            </div>
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-[0_8px_24px_rgba(36,77,60,0.32)] transition-transform hover:scale-105 hover:bg-brand-700 focus-visible:outline-offset-4"
        aria-label={open ? 'Close Unfazed guide' : 'Open Unfazed guide'}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : listening ? <Waves className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default AssistantWidget;
