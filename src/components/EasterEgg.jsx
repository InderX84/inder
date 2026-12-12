import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
const SECRET = ['1','9','0','8'];
const emojis = ['🚀','⭐','💻','🎉','🔥','✨','🎯','💡','🏆','😎'];
const hearts = ['💕','💖','💗','💓','💞','❤️','💝','🌸','🌷','✨'];

function randomBetween(a, b) { return a + Math.random() * (b - a); }

function triggerEgg(setParticles, setActive, setIsLove, isLove) {
  setIsLove(isLove);
  setActive(true);
  setParticles(
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      emoji: isLove ? hearts[Math.floor(Math.random() * hearts.length)] : emojis[Math.floor(Math.random() * emojis.length)],
      x: randomBetween(5, 95),
      size: randomBetween(1.2, 2.4),
      delay: randomBetween(0, 0.8),
      duration: randomBetween(2, 3.5),
    }))
  );
  setTimeout(() => setActive(false), 4500);
}

export default function EasterEgg() {
  const [keys,      setKeys]      = useState([]);
  const [active,    setActive]    = useState(false);
  const [isLove,    setIsLove]    = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      setKeys((prev) => {
        const next = [...prev, e.key].slice(-Math.max(KONAMI.length, SECRET.length));
        if (next.slice(-SECRET.length).join(',') === SECRET.join(','))
          triggerEgg(setParticles, setActive, setIsLove, true);
        if (next.slice(-KONAMI.length).join(',') === KONAMI.join(','))
          triggerEgg(setParticles, setActive, setIsLove, false);
        return next;
      });
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    const handler = () => triggerEgg(setParticles, setActive, setIsLove, true);
    window.addEventListener('narinder-doubletap', handler);
    return () => window.removeEventListener('narinder-doubletap', handler);
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9996] bg-slate-950/60 backdrop-blur-sm pointer-events-none"
          />

          {/* card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="fixed inset-0 z-[9998] flex items-center justify-center pointer-events-none px-4"
          >
            {isLove ? (
              /* ── LOVE CARD ── */
              <div className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-fuchsia-400/20 bg-slate-900/95 shadow-2xl backdrop-blur-2xl">

                {/* top glow */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-fuchsia-500/30 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-10 right-0 h-32 w-32 rounded-full bg-pink-500/20 blur-2xl pointer-events-none" />

                {/* header gradient bar */}
                <div className="h-1 w-full bg-gradient-to-r from-fuchsia-400 via-pink-400 to-rose-400" />

                <div className="px-8 py-8 flex flex-col items-center text-center gap-4">

                  {/* ring emoji with pulse */}
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-5xl"
                  >
                    💍
                  </motion.div>

                  {/* names */}
                  <div>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs uppercase tracking-[0.3em] text-fuchsia-400/70 mb-2"
                    >
                      A little secret
                    </motion.p>
                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl font-bold bg-gradient-to-r from-fuchsia-300 via-pink-300 to-rose-300 bg-clip-text text-transparent"
                    >
                      Inderi
                    </motion.h2>

                    {/* heart divider */}
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ delay: 0.45, duration: 0.5 }}
                      className="flex items-center justify-center gap-2 my-2"
                    >
                      <div className="h-px w-10 bg-gradient-to-r from-transparent to-fuchsia-400/50" />
                      <span className="text-pink-400 text-sm">♥</span>
                      <div className="h-px w-10 bg-gradient-to-l from-transparent to-fuchsia-400/50" />
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-2xl font-bold bg-gradient-to-r from-pink-300 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent"
                    >
                      Komali
                    </motion.h2>
                  </div>

                  {/* quote */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.65 }}
                    className="text-sm text-slate-400 italic leading-relaxed"
                  >
                    "Some things are written before they begin."
                  </motion.p>

                  {/* floating hearts row */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75 }}
                    className="flex gap-2 text-lg"
                  >
                    {['🌸','💕','🌷','💖','🌸'].map((e, i) => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
                      >
                        {e}
                      </motion.span>
                    ))}
                  </motion.div>

                </div>

                {/* bottom gradient bar */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-fuchsia-400/30 to-transparent" />
              </div>

            ) : (
              /* ── KONAMI CARD ── */
              <div className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-sky-400/20 bg-slate-900/95 shadow-2xl backdrop-blur-2xl">
                <div className="h-1 w-full bg-gradient-to-r from-sky-400 via-cyan-400 to-fuchsia-400" />
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-sky-500/20 blur-3xl pointer-events-none" />

                <div className="px-8 py-8 flex flex-col items-center text-center gap-3">
                  <motion.p
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-5xl"
                  >
                    🎉
                  </motion.p>
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-400/70">Easter Egg Unlocked</p>
                  <p className="text-2xl font-bold text-slate-100">You found it!</p>
                  <p className="text-sm text-slate-400">↑↑↓↓←→←→BA — Konami Classic</p>
                  <div className="mt-2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <p className="text-xs text-slate-500">
                    Try typing <span className="text-fuchsia-400 font-mono">1908</span> for another secret 🤫
                  </p>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />
              </div>
            )}
          </motion.div>

          {/* particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, y: '100vh', x: `${p.x}vw` }}
              animate={{ opacity: 0, y: '-15vh' }}
              transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
              className="fixed bottom-0 z-[9997] pointer-events-none"
              style={{ left: 0, fontSize: `${p.size}rem` }}
            >
              {p.emoji}
            </motion.div>
          ))}
        </>
      )}
    </AnimatePresence>
  );
}
