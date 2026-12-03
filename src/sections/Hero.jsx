import { motion } from 'motion/react';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import ThreeScene from '../three/ThreeScene';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-24 sm:pt-28 pb-12 overflow-hidden"
    >
      <ThreeScene />

      <div className="absolute top-1/4 -left-24 w-64 sm:w-72 h-64 sm:h-72 bg-blue-600/15 rounded-full blur-[110px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-64 sm:w-72 h-64 sm:h-72 bg-cyan-500/15 rounded-full blur-[110px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Right Column on Desktop, Top on Mobile: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 order-first lg:order-last flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80"
            >
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tfrom-blue-600 via-cyan-400 to-blue-500 opacity-50 blur-xl" />
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-white/25 dark:border-cyan-400/30 shadow-2xl bg-slate-900">
                <img
                  src="/images/profile.jpg"
                  alt="Muhammad Younas - Frontend Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Left Column: Summary & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-600/10 dark:bg-cyan-400/15 border border-blue-600/25 dark:border-cyan-400/30 text-blue-700 dark:text-cyan-300 text-xs font-semibold tracking-wide uppercase mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              <span>Frontend Developer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="block sm:inline text-blue-600 dark:text-cyan-400">
                Muhammad Younas
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Frontend developer with 1.5+ years of experience building responsive, high-performance
              web applications, dashboards, and storefronts using React.js, Next.js, TypeScript, and
              Tailwind CSS, with practical REST API and Python FastAPI experience.
            </motion.p>

            {/* Responsive Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-sm font-bold shadow-md shadow-blue-600/20 dark:shadow-cyan-500/20 transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-white dark:text-slate-950" />
              </a>

              <a
                href="/resume.pdf"
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Responsive Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 gap-3 sm:gap-6 max-w-md mx-auto lg:mx-0"
            >
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  1.5+
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  14
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                  Projects Built
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  100%
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400">
                  Responsive UI
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;