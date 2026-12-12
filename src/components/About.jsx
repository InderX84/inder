import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCode, FiCpu, FiLayers, FiUsers, FiMapPin, FiBookOpen,
  FiAward, FiX, FiDownload, FiFileText, FiBook, FiZap,
  FiBriefcase, FiCalendar,
} from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import resume from '../assests/Narinder_Singh.pdf';

const quickStats = [
  { value: '7.62', label: 'CGPA' },
  { value: '10+',  label: 'Projects' },
  { value: '40+',  label: 'Certificates' },
  { value: '4',    label: 'Research Works' },
];

const highlights = [
  { icon: FiCode,   label: 'Frontend Dev',  desc: 'React, HTML, CSS, JS'     },
  { icon: FiCpu,    label: 'Programming',   desc: 'C++, Java, Python, C'      },
  { icon: FiLayers, label: 'Tools',         desc: 'Git, GitHub, SQL, MongoDB' },
  { icon: FiUsers,  label: 'Soft Skills',   desc: 'Problem Solving, Teamwork' },
];

const education = [
  {
    icon: FiAward,
    degree: 'M.E. — Computer Science',
    school: 'Chitkara University',
    year: '2nd Sem • Research Assistant',
    grade: '2026–Now',
    color: 'text-cyan-400',
    border: 'border-cyan-400/40',
    bg: 'bg-cyan-400/10',
  },
  {
    icon: FiBookOpen,
    degree: 'B.E. — CSE',
    school: 'Chitkara University',
    year: '2022 – 2026',
    grade: 'CGPA 7.62',
    color: 'text-sky-400',
    border: 'border-sky-400/40',
    bg: 'bg-sky-400/10',
  },
  {
    icon: FiAward,
    degree: '+2 Non-Medical',
    school: 'GSSS Mohinder Ganj',
    year: 'School of Eminence',
    grade: '77%',
    color: 'text-fuchsia-400',
    border: 'border-fuchsia-400/40',
    bg: 'bg-fuchsia-400/10',
  },
  {
    icon: FiMapPin,
    degree: '10th',
    school: 'Govt. High School Upalheri',
    year: '2019 – 2020',
    grade: '90%',
    color: 'text-emerald-400',
    border: 'border-emerald-400/40',
    bg: 'bg-emerald-400/10',
  },
];

const research = [
  { icon: FiFileText, value: '2', label: 'Conference Papers', desc: 'In publication process', color: 'text-sky-400',     bg: 'bg-sky-400/10',     border: 'border-sky-400/20'     },
  { icon: FiBook,     value: '1', label: 'Book Chapter',      desc: 'Under review',           color: 'text-fuchsia-400', bg: 'bg-fuchsia-400/10', border: 'border-fuchsia-400/20' },
  { icon: FiZap,      value: '1', label: 'Patent Filed',      desc: 'In process',             color: 'text-amber-400',   bg: 'bg-amber-400/10',   border: 'border-amber-400/20'   },
];

function ResumeModal({ onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <p className="font-medium text-slate-100">Narinder Singh — Resume</p>
            <div className="flex items-center gap-3">
              <a href={resume} download className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 hover:text-sky-300">
                <FiDownload size={14} /> Download
              </a>
              <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 hover:text-sky-300">
                <FiX />
              </button>
            </div>
          </div>
          <div style={{ height: 'calc(100vh - 160px)' }}>
            <iframe src={`${resume}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`} title="Resume" className="w-full h-full border-0" />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function About() {
  const [showResume, setShowResume] = useState(false);

  return (
    <section id="about" className="min-h-screen mx-auto max-w-7xl px-4 sm:px-6 py-20 lg:px-8 flex flex-col justify-center">
      <SectionTitle subtitle="About" title="Who I Am" />

      {/* ── TOP ROW: bio card + quick stats ── */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr,auto]">

        {/* bio card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl border-white/10 p-6 flex flex-col justify-between gap-6"
        >
          <div>
            {/* status pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)]" />
              <span className="text-xs text-emerald-300 tracking-wide">Open to opportunities</span>
            </div>
            <p className="text-lg leading-8 text-slate-300">
              I'm pursuing{' '}
              <span className="text-sky-300 font-semibold">M.E. in Computer Science</span> at Chitkara University
              and working as a <span className="text-cyan-300 font-semibold">Research Assistant</span>.
              Passionate about full-stack development, machine learning, and building real-world projects
              that solve meaningful problems.
            </p>
            {/* role tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['M.E. CS Student', 'Research Assistant', 'Full-Stack Dev', 'Open Source'].map((tag) => (
                <span key={tag} className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* cta row */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowResume(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/20 transition hover:-translate-y-0.5"
            >
              <FiDownload size={14} /> View Resume
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"
            >
              Get in Touch
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-5 py-2.5 text-sm text-cyan-300 transition hover:border-cyan-400/40"
            >
              <FiBriefcase size={14} /> Experience
            </a>
          </div>
        </motion.div>

        {/* quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:w-40"
        >
          {quickStats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, type: 'spring', stiffness: 180 }}
              whileHover={{ scale: 1.05 }}
              className="glass-card rounded-2xl border-white/10 p-4 text-center"
            >
              <p className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">{value}</p>
              <p className="mt-1 text-xs text-slate-500 uppercase tracking-widest">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── BOTTOM GRID: skills | education | research ── */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">

        {/* col 1 — skills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl border-white/10 p-5"
        >
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Skills Snapshot</p>
          <div className="space-y-2.5">
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-3 py-2.5 transition"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                  <Icon size={15} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-100">{label}</p>
                  <p className="text-xs text-slate-500">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* col 2 — education */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-2xl border-white/10 p-5"
        >
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Education</p>
          <div className="relative space-y-2.5 pl-8">
            <div className="absolute left-2.5 top-1 h-[calc(100%-0.5rem)] w-px bg-gradient-to-b from-sky-400/60 via-fuchsia-500/40 to-transparent" />
            {education.map(({ icon: Icon, degree, school, year, grade, color, border, bg }, i) => (
              <motion.div
                key={degree}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className={`relative rounded-xl border ${border} ${bg} px-3 py-2.5`}
              >
                <div className={`absolute -left-[1.35rem] top-3 flex h-5 w-5 items-center justify-center rounded-full border ${border} bg-slate-950`}>
                  <Icon size={10} className={color} />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-100 leading-snug">{degree}</p>
                    <p className="text-xs text-slate-400 truncate">{school}</p>
                    {year && <p className="text-xs text-slate-500">{year}</p>}
                  </div>
                  <span className={`flex-shrink-0 rounded-lg border ${border} px-1.5 py-0.5 text-xs font-bold ${color} whitespace-nowrap`}>
                    {grade}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* col 3 — research */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl border-white/10 p-5 flex flex-col gap-2.5"
        >
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-1.5">Research Output</p>

          {research.map(({ icon: Icon, value, label, desc, color, bg, border }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              whileHover={{ x: 4 }}
              className={`flex items-center gap-3 rounded-xl border ${border} ${bg} px-3 py-3 transition`}
            >
              <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${bg} ${color}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-100">{label}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
              <span className={`text-xl font-bold ${color}`}>{value}</span>
            </motion.div>
          ))}

          {/* active role card */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.28 }}
            className="mt-1 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-sky-400/5 p-3"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)]" />
              <p className="text-xs font-semibold text-cyan-300 uppercase tracking-widest">Active Role</p>
            </div>
            <div className="flex items-center gap-2">
              <FiBriefcase size={13} className="text-slate-400 flex-shrink-0" />
              <p className="text-sm text-slate-200 font-medium">Research Assistant</p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <FiCalendar size={13} className="text-slate-400 flex-shrink-0" />
              <p className="text-xs text-slate-400">Chitkara University · Jul 2026 – Present</p>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
    </section>
  );
}
