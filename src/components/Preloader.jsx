import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const letters = ['N', 'A', 'R', 'I', 'N', 'D', 'E', 'R'];
const roles   = ['M.E. CS Student', 'Research Assistant', 'Software Developer'];

const RADIUS      = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Preloader({ onDone }) {
  const [phase,    setPhase]    = useState('enter');
  const [progress, setProgress] = useState(0);
  const [roleIdx,  setRoleIdx]  = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1.8;
      });
    }, 36);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 750);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 2300);
    const t2 = setTimeout(() => onDone(),         2900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  const strokeDashoffset = CIRCUMFERENCE - (Math.min(progress, 100) / 100) * CIRCUMFERENCE;

  return (
    <AnimatePresence>
      {phase === 'enter' && (
        <motion.div
          key="preloader"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950 overflow-hidden"
        >
          {/* ambient orbs */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/8 blur-[160px] pointer-events-none"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -left-20 top-1/4 h-[350px] w-[350px] rounded-full bg-fuchsia-500/8 blur-[120px] pointer-events-none"
            animate={{ x: [0, 40, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -right-20 bottom-1/4 h-[300px] w-[300px] rounded-full bg-cyan-500/8 blur-[100px] pointer-events-none"
            animate={{ x: [0, -30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />

          {/* main card */}
          <div className="relative flex flex-col items-center gap-8">

            {/* circular progress ring */}
            <div className="relative flex items-center justify-center">
              <svg width="140" height="140" className="-rotate-90">
                {/* track */}
                <circle
                  cx="70" cy="70" r={RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="2"
                />
                {/* progress */}
                <motion.circle
                  cx="70" cy="70" r={RADIUS}
                  fill="none"
                  stroke="url(#progressGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.1s linear' }}
                />
                <defs>
                  <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#38bdf8" />
                    <stop offset="50%"  stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#67e8f9" />
                  </linearGradient>
                </defs>
              </svg>

              {/* percentage inside ring */}
              <div className="absolute flex flex-col items-center">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold tabular-nums text-slate-100"
                >
                  {Math.floor(Math.min(progress, 100))}
                  <span className="text-sm text-slate-400">%</span>
                </motion.span>
              </div>
            </div>

            {/* name */}
            <div className="flex items-center gap-0.5 sm:gap-1">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(4px)', transition: { duration: 0.2, delay: i * 0.025 } }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="text-4xl sm:text-6xl font-bold tracking-[0.15em] select-none"
                >
                  <span className={
                    i === 0
                      ? 'bg-gradient-to-br from-sky-300 via-cyan-300 to-fuchsia-400 bg-clip-text text-transparent'
                      : 'text-slate-100'
                  }>
                    {letter}
                  </span>
                </motion.span>
              ))}
            </div>

            {/* role cycling */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
              <div className="h-4 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIdx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs uppercase tracking-[0.35em] text-sky-400/70 text-center whitespace-nowrap"
                  >
                    {roles[roleIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* corner brackets */}
          {[
            'top-6 left-6',
            'top-6 right-6 rotate-90',
            'bottom-6 left-6 -rotate-90',
            'bottom-6 right-6 rotate-180',
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`absolute ${pos} w-6 h-6 pointer-events-none`}
            >
              <div className="absolute top-0 left-0 h-px w-full bg-sky-400/30" />
              <div className="absolute top-0 left-0 w-px h-full bg-sky-400/30" />
            </motion.div>
          ))}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
