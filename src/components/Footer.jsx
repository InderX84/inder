import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';
import { FaSnapchatGhost } from 'react-icons/fa';
import { socials } from '../data/socials';

const socialIcons = {
  Email:     <FiMail size={17} />,
  LinkedIn:  <FiLinkedin size={17} />,
  GitHub:    <FiGithub size={17} />,
  Instagram: <FiInstagram size={17} />,
  Snapchat:  <FaSnapchatGhost size={17} />,
};

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="border-t border-white/5 bg-slate-950/80 py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">

        {/* name */}
        <a href="#home" className="text-sm font-semibold tracking-[0.25em] text-sky-300/80 hover:text-sky-300 transition">
          NARINDER SINGH
        </a>

        {/* social icons */}
        <div className="flex items-center gap-5">
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              whileHover={{ y: -3, scale: 1.15 }}
              className="text-slate-500 transition hover:text-sky-300"
              aria-label={s.label}
            >
              {socialIcons[s.label]}
            </motion.a>
          ))}
        </div>

        {/* divider */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* copyright */}
        <p className="text-xs text-slate-600 tracking-wide">
          © {new Date().getFullYear()} · Designed & built by Narinder Singh
        </p>

      </div>
    </motion.footer>
  );
}
