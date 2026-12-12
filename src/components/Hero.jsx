import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiInstagram, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaSnapchatGhost } from 'react-icons/fa';
import profilePic  from '../assests/pic.png';
import profilePic2 from '../assests/pic2.png';
import profilePic3 from '../assests/pic3.png';
import { socials } from '../data/socials';

const phrases = ['M.E. CS Student', 'Research Assistant', 'Software Developer', 'Tech Enthusiast'];

const stats = [
  { value: '7.62', label: 'CGPA'         },
  { value: '10+',  label: 'Projects'     },
  { value: '40+',  label: 'Certificates' },
];

const slides = [
  { src: profilePic,  position: 'object-top', label: 'Software Developer'  },
  { src: profilePic2, position: 'object-top', label: 'M.E. CS Student'     },
  { src: profilePic3, position: 'object-top', label: 'Research Assistant'  },
];

const socialIcons = {
  GitHub:    <FiGithub size={17} />,
  LinkedIn:  <FiLinkedin size={17} />,
  Email:     <FiMail size={17} />,
  Instagram: <FiInstagram size={17} />,
  Snapchat:  <FaSnapchatGhost size={17} />,
};

export default function Hero() {
  const [text,    setText]    = useState('');
  const typeRef = useRef({ index: 0, forward: true });

  useEffect(() => {
    let timeout;
    const tick = () => {
      const { index, forward } = typeRef.current;
      const current = phrases[index];
      setText((value) => {
        const next = forward
          ? current.slice(0, value.length + 1)
          : current.slice(0, value.length - 1);
        if (!forward && next.length === 0)
          typeRef.current = { index: (index + 1) % phrases.length, forward: true };
        else if (forward && next.length === current.length)
          typeRef.current = { index, forward: false };
        return next;
      });
      timeout = setTimeout(tick, typeRef.current.forward ? 90 : 40);
    };
    timeout = setTimeout(tick, 90);
    return () => clearTimeout(timeout);
  }, []);

  const [slide,      setSlide]      = useState(0);
  const [modalOpen,  setModalOpen]  = useState(false);
  const [modalSlide, setModalSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 3500);
    return () => clearInterval(id);
  }, []);

  const openModal = useCallback(() => { setModalSlide(slide); setModalOpen(true); }, [slide]);
  const prevModal = useCallback(() => setModalSlide((s) => (s - 1 + slides.length) % slides.length), []);
  const nextModal = useCallback(() => setModalSlide((s) => (s + 1) % slides.length), []);

  return (
    <section id="home" className="relative min-h-screen mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center">

      <div className="grid w-full gap-12 lg:gap-20 lg:grid-cols-2 lg:items-center py-20">

        {/* ── TEXT ── */}
        <div className="order-2 lg:order-1 space-y-7">

          {/* availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.5)]" />
            <span className="text-xs text-emerald-300/90 tracking-wide">Available for opportunities</span>
          </motion.div>

          {/* name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 mb-2">Hello, I'm</p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-slate-100 sm:text-6xl xl:text-7xl">
              Narinder
              <br />
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                Singh
              </span>
            </h1>
          </motion.div>

          {/* typewriter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-slate-400 sm:text-xl h-7"
          >
            <span className="text-slate-200">{text}</span>
            <span className="animate-pulse text-sky-400 ml-0.5">|</span>
          </motion.p>

          {/* bio */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-md text-slate-400 leading-7 text-sm sm:text-base"
          >
            Pursuing M.E. in Computer Science at Chitkara University, working as a Research Assistant, passionate about building clean software and exploring emerging technologies.
          </motion.p>

          {/* stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-8"
          >
            {stats.map((s, i) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl font-bold text-slate-100">{s.value}</span>
                <span className="text-xs uppercase tracking-widest text-slate-500 mt-0.5">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* cta + socials */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/20 transition hover:-translate-y-0.5"
            >
              View Projects <FiArrowRight size={14} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-slate-300 transition hover:border-sky-400/30 hover:text-sky-300"
            >
              About Me
            </a>
          </motion.div>

          {/* social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="flex items-center gap-3 pt-1"
          >
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-sky-400/30 hover:text-sky-300"
                aria-label={s.label}
              >
                {socialIcons[s.label]}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ── IMAGE ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* glow */}
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-sky-400/20 via-fuchsia-500/10 to-cyan-400/15 blur-3xl" />

            {/* photo card */}
            <div
              onClick={openModal}
              className="relative h-[340px] w-[270px] sm:h-[420px] sm:w-[340px] lg:h-[500px] lg:w-[390px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900 shadow-2xl cursor-zoom-in"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={slide}
                  src={slides[slide].src}
                  alt="Narinder Singh"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className={`h-full w-full object-cover ${slides[slide].position}`}
                />
              </AnimatePresence>

              {/* bottom strip */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-5 pb-5 pt-14">
                <p className="text-sm font-semibold text-slate-100">Narinder Singh</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={slide}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="text-xs text-sky-300 mt-0.5"
                  >
                    {slides[slide].label}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* dots */}
              <div className="absolute bottom-4 right-4 flex gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setSlide(i); }}
                    className={`h-1 rounded-full transition-all duration-300 ${i === slide ? 'w-5 bg-sky-400' : 'w-1 bg-white/30'}`}
                  />
                ))}
              </div>
            </div>

            {/* floating cert badge */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mt-4 w-fit rounded-2xl border border-white/10 bg-slate-900/90 px-4 py-2.5 shadow-xl backdrop-blur-xl text-center"
            >
              <p className="text-xs text-slate-500">Certificates</p>
              <p className="text-lg font-bold text-slate-100">40<span className="text-xs text-fuchsia-400">+</span></p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* image modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[90vh] max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={modalSlide}
                  src={slides[modalSlide].src}
                  alt={slides[modalSlide].label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-h-[80vh] object-contain rounded-[2rem] shadow-2xl"
                />
              </AnimatePresence>
              <p className="mt-3 text-center text-xs text-sky-300 tracking-widest uppercase">{slides[modalSlide].label}</p>
              <button onClick={prevModal} className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-200 hover:text-sky-300">
                <FiChevronLeft size={18} />
              </button>
              <button onClick={nextModal} className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-200 hover:text-sky-300">
                <FiChevronRight size={18} />
              </button>
              <button onClick={() => setModalOpen(false)} className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-slate-300 hover:text-sky-300">
                <FiX size={14} />
              </button>
              <div className="mt-3 flex justify-center gap-2">
                {slides.map((_, i) => (
                  <button key={i} onClick={() => setModalSlide(i)} className={`h-1 rounded-full transition-all duration-300 ${i === modalSlide ? 'w-5 bg-sky-400' : 'w-1 bg-white/30'}`} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-white/10 pt-1.5"
        >
          <div className="h-1.5 w-0.5 rounded-full bg-sky-400" />
        </motion.div>
      </motion.div>

    </section>
  );
}
