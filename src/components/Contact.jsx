import { useState } from 'react';
import {
  Mail,
  Phone,
  Copy,
  Check,
  Linkedin,
  Github,
  MessageCircle,
  Send,
  MapPin,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const composedSubject = subject.trim() || 'Opportunity for Full Stack Developer Role';
  const composedBody = `Hi Aman,\n\n${message.trim() || 'I came across your portfolio and would like to connect.'}\n\nBest regards,\n${senderName.trim() || 'Recruiter / Hiring Manager'}`;
  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;
  const whatsappHref = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hi Aman, ${message.trim() || 'I came across your portfolio and would like to connect.'}`
  )}`;

  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Left Column: Direct Details & Copy Cards */}
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Contact
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-50">
                Get in Touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Available for Full-Stack, Python (Django / FastAPI), and React roles. Copy my
                contact details below or send a quick message directly.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <MapPin className="h-4 w-4" />
                {PERSONAL_INFO.location}
              </div>

              {/* Copy-to-Clipboard Cards */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-stone-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-slate-500 dark:text-zinc-400" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                        Email
                      </p>
                      <p className="truncate font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-zinc-100">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-stone-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-slate-500 dark:text-zinc-400" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                        Phone / WhatsApp
                      </p>
                      <p className="truncate font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-zinc-100">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Column: Dynamic Quick Message Composer */}
            <div className="rounded-xl border border-slate-200 bg-stone-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                Quick Message
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Compose a note and send it via your email client or WhatsApp.
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Subject / Role
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Full Stack Python Developer Interview"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a brief note..."
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send via Email
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
