import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { educationTimeline } from '../data/education';

export default function EducationTimeline() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="education" className="min-h-screen mx-auto max-w-5xl px-4 sm:px-6 py-20 lg:px-8 flex flex-col justify-center">
      <SectionTitle subtitle="Education" title="Academic Timeline" />

      <div className="relative mt-10">

        {/* center vertical line — desktop only */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-sky-400/60 via-fuchsia-500/40 to-transparent md:block" />

        {/* mobile left line */}
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-sky-400/60 via-fuchsia-500/40 to-transparent md:hidden" />

        <div className="space-y-10">
          {educationTimeline.map((item, index) => {
            const isLeft = index % 2 === 0;
            const isExpanded = expanded === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="relative flex items-start"
              >
                {/* ── MOBILE layout: icon dot left, card right ── */}
                <div className="flex md:hidden items-start w-full gap-4 pl-12">
                  {/* mobile dot */}
                  <div className="absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-lg z-10 shadow-md">
                    {item.icon}
                  </div>
                  <Card item={item} isExpanded={isExpanded} onToggle={() => setExpanded(isExpanded ? null : item.id)} />
                </div>

                {/* ── DESKTOP layout: alternating ── */}
                <div className="hidden md:flex w-full items-start gap-0">

                  {/* left slot */}
                  <div className="w-[calc(50%-24px)] flex justify-end pr-6">
                    {isLeft && (
                      <div className="w-full max-w-sm">
                        <Card item={item} isExpanded={isExpanded} onToggle={() => setExpanded(isExpanded ? null : item.id)} align="right" />
                      </div>
                    )}
                  </div>

                  {/* center dot */}
                  <div className="flex-shrink-0 w-12 flex justify-center pt-4 z-10">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full border border-white/10 bg-slate-900 text-lg shadow-md">
                      {item.icon}
                    </div>
                  </div>

                  {/* right slot */}
                  <div className="w-[calc(50%-24px)] flex justify-start pl-6">
                    {!isLeft && (
                      <div className="w-full max-w-sm">
                        <Card item={item} isExpanded={isExpanded} onToggle={() => setExpanded(isExpanded ? null : item.id)} align="left" />
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Card({ item, isExpanded, onToggle, align = 'left' }) {
  return (
    <div className={`glass-card rounded-2xl border-white/10 p-5 w-full ${align === 'right' ? 'text-right' : 'text-left'}`}>
      <div className={`flex items-center gap-2 mb-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        <span className="text-xs uppercase tracking-[0.2em] text-sky-400/80">{item.year}</span>
      </div>

      <h3 className="text-base sm:text-lg font-semibold text-slate-100 leading-snug">{item.institution}</h3>
      <p className="mt-0.5 text-sm text-slate-400">{item.title}</p>

      <div className={`mt-2 flex flex-wrap gap-1.5 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        {item.details.map((d) => (
          <span key={d} className="rounded-xl bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-300 border border-sky-400/20">
            {d}
          </span>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.ul
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 space-y-2 overflow-hidden border-t border-white/10 pt-4 text-left"
          >
            {item.more.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-400" />
                {point}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        onClick={onToggle}
        className={`mt-3 text-xs text-slate-400 transition hover:text-sky-300 ${align === 'right' ? 'w-full text-right' : ''}`}
      >
        {isExpanded ? 'Show less ↑' : 'View more ↓'}
      </button>
    </div>
  );
}
