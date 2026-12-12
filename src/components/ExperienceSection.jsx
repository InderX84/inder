import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import { experiences } from '../data/experience';

export default function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen mx-auto max-w-4xl px-4 sm:px-6 py-20 lg:px-8 flex flex-col justify-center">
      <SectionTitle subtitle="Experience" title="Work & Research" />

      <div className="relative mt-10">
        {/* vertical line */}
        <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-400/60 via-sky-500/40 to-transparent" />

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-16"
            >
              {/* dot */}
              <div className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border ${exp.border} bg-slate-900 text-xl shadow-md z-10`}>
                {exp.icon}
              </div>

              <div className={`glass-card rounded-2xl border ${exp.border} ${exp.bg} p-5 sm:p-6`}>
                {/* header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-100">{exp.role}</h3>
                    <p className={`text-sm font-medium mt-0.5 ${exp.color}`}>{exp.company}</p>
                  </div>
                  <span className={`flex-shrink-0 rounded-xl border ${exp.border} px-3 py-1 text-xs font-semibold ${exp.color}`}>
                    {exp.type}
                  </span>
                </div>

                {/* meta */}
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <FiCalendar size={12} className="text-sky-400" /> {exp.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiMapPin size={12} className="text-sky-400" /> {exp.location}
                  </span>
                </div>

                {/* bullets */}
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {exp.description.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
