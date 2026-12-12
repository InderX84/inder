import { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FiSend, FiCheck, FiAlertCircle, FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { FaSnapchatGhost } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import { socials } from '../data/socials';

const SERVICE_ID  = 'service_r8k50ky';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

const socialIcons = {
  Email: <FiMail size={16} />,
  LinkedIn: <FiLinkedin size={16} />,
  GitHub: <FiGithub size={16} />,
  Instagram: <FiInstagram size={16} />,
  Snapchat: <FaSnapchatGhost size={16} />,
};

const displayHref = (href) => href.replace('mailto:', '');

export default function ContactSection() {
  const formRef = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    emailjs.init(PUBLIC_KEY);
  }, []);

  useEffect(() => {
    if (status === 'success') {
      const t = setTimeout(() => setStatus('idle'), 4000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current);
      setStatus('success');
      formRef.current.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="min-h-screen mx-auto max-w-7xl px-4 sm:px-6 py-20 lg:px-8 flex flex-col justify-center">
      <SectionTitle subtitle="Contact" title="Let's build something together" />

      <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr] w-full">

        {/* left — info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl sm:rounded-[2rem] border-white/10 p-4 sm:p-6 lg:p-8 flex flex-col w-full min-w-0"
        >
          <h3 className="text-xl font-semibold text-slate-100">Get in touch</h3>
          <p className="mt-3 text-slate-400 leading-relaxed">
            Available for internships, entry-level roles, and collaborative projects.
            Let's connect and build something great together.
          </p>

          <div className="mt-8 space-y-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-300 transition hover:border-sky-400/40 hover:text-sky-300 group"
              >
                <span className="text-sky-400 group-hover:scale-110 transition-transform">
                  {socialIcons[s.label]}
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-slate-500">{s.label}</p>
                  <p className="text-sm truncate">{displayHref(s.href)}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* right — form */}
        <motion.form
          ref={formRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl sm:rounded-[2rem] border-white/10 p-4 sm:p-6 lg:p-8 w-full min-w-0"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input
                name="from_name"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/60 placeholder:text-slate-600"
                placeholder="Your full name"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input
                name="reply_to"
                type="email"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/60 placeholder:text-slate-600"
                placeholder="you@example.com"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Subject</span>
              <input
                name="subject"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/60 placeholder:text-slate-600"
                placeholder="What's this about?"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400/60 placeholder:text-slate-600 resize-none"
                placeholder="Tell me about your next idea."
              />
            </label>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
              >
                <FiCheck /> Message sent! I'll get back to you soon.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
              >
                <FiAlertCircle /> Something went wrong. Please try again.
              </motion.div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/20 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Sending…
                </>
              ) : (
                <>
                  <FiSend size={15} /> Send Message
                </>
              )}
            </button>
          </div>
        </motion.form>

      </div>
    </section>
  );
}
