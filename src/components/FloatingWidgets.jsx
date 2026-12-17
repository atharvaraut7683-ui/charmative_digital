'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

const QUICK_PROMPTS = [
  'What services do you offer?',
  'Show packages & pricing',
  'Reels & SEO results',
  'Website & software dev',
  'How to book a call?',
];

function formatMessageText(text) {
  return String(text || '')
    .split('\n')
    .map((line, idx) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={idx} className="block min-h-[1.1rem]">
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-semibold text-slate-950">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <span key={pIdx}>{part}</span>;
          })}
        </span>
      );
    });
}

export default function FloatingWidgets({ settings }) {
  const s = settings || {};
  const agencyName = s.agencyName || 'Charmative Digital';
  const whatsappNumber = String(s.whatsapp || '919876543210').replace(
    /\D/g,
    ''
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi ${agencyName}! I would like to know more about your services & packages.`
  )}`;

  const INITIAL_MESSAGE = {
    role: 'assistant',
    text: `Hi there! I’m **${agencyName} AI**.\nAsk me anything about our **Social Media & Reels**, **SEO**, **Websites & Software**, **Packages**, or **Results**!`,
    links: [
      { label: 'View Services', href: '/services' },
      { label: 'See Packages', href: '/packages' },
    ],
  };

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, chatOpen, loading]);

  async function sendMessage(textToSend) {
    const trimmed = String(textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to respond right now.');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
          links: data.links || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Sorry, I couldn’t fetch that right now. You can reach us directly on **WhatsApp** or via our **Contact** page!`,
          links: [{ label: 'Contact Us', href: '/contact' }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* AI Chat Window */}
      {chatOpen && (
        <div className="flex h-[500px] max-h-[78vh] w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15 sm:w-[390px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-950 px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1">
                <img
                  src="/logo.png"
                  alt={agencyName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold leading-tight">
                  <span>Charmative AI</span>
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <p className="text-[11px] text-slate-400">
                  Services, Pricing, SEO & Tech Help
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                title="Reset chat"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                title="Close chat"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto bg-[#FAFAFA] p-4"
          >
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      isUser
                        ? 'rounded-br-sm bg-slate-900 text-white'
                        : 'rounded-bl-sm border border-slate-200 bg-white text-slate-700 shadow-2xs'
                    }`}
                  >
                    {isUser ? msg.text : formatMessageText(msg.text)}

                    {!isUser && msg.links?.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2">
                        {msg.links.map((lk, lIdx) =>
                          lk.external ? (
                            <a
                              key={lIdx}
                              href={lk.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100"
                            >
                              {lk.label} <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : (
                            <Link
                              key={lIdx}
                              href={lk.href}
                              onClick={() => setChatOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100"
                            >
                              {lk.label} <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-600" />
                <span>Thinking...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, prices, SEO, Reels..."
              className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send chat message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white transition-colors hover:bg-indigo-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Buttons Stack */}
      <div className="flex items-center gap-2.5">
        {/* WhatsApp Floating Button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
        >
          <MessageCircle className="h-6 w-6 fill-white/15" />
        </a>

        {/* AI Chatbot Floating Button */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open Charmative AI Chatbot"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-600"
        >
          {chatOpen ? (
            <>
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">Close</span>
            </>
          ) : (
            <>
              <span className="relative flex h-5 w-5 items-center justify-center">
                <Bot className="h-5 w-5" />
                <Sparkles className="absolute -top-1 -right-1 h-2.5 w-2.5 text-indigo-300" />
              </span>
              <span>AI Assistant</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
