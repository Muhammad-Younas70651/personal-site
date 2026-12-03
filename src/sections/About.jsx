import { motion } from 'motion/react';
import {
  Layers,
  Zap,
  Cpu,
  Globe,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const pillars = [
  {
    icon: Layers,
    title: 'Scalable UI Architecture',
    desc: 'Modular React, Next.js, and TypeScript components designed for clean state flow and long-term maintainability.',
    badge: 'Architecture',
    accent: 'bg-blue-600/10 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 border-blue-600/20 dark:border-cyan-400/25',
  },
  {
    icon: Zap,
    title: 'Performance & Speed',
    desc: 'Code splitting, lazy loading, and clean rendering practices that cut load times and keep interactions responsive.',
    badge: 'Performance',
    accent: 'bg-cyan-500/10 dark:bg-cyan-400/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/20 dark:border-cyan-400/25',
  },
  {
    icon: Cpu,
    title: 'API & Backend Fluency',
    desc: 'Practical RESTful API integration alongside hands-on experience with Python, FastAPI, SQLAlchemy, and PostgreSQL.',
    badge: 'Full-Stack',
    accent: 'bg-indigo-600/10 dark:bg-blue-400/15 text-indigo-700 dark:text-blue-300 border-indigo-600/20 dark:border-blue-400/25',
  },
  {
    icon: Globe,
    title: 'Responsive Craft',
    desc: 'Consistent design systems and mobile-first layouts built with Tailwind CSS across dashboards, SaaS, and storefronts.',
    badge: 'Design System',
    accent: 'bg-sky-500/10 dark:bg-sky-400/15 text-sky-700 dark:text-sky-300 border-sky-500/20 dark:border-sky-400/25',
  },
];

const quickHighlights = [
  'React.js, Next.js, TypeScript & Tailwind CSS',
  'REST APIs, Axios & TanStack Query integration',
  'Git workflows, Agile teamwork & clean UI polish',
];

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute -left-24 top-1/3 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            About Me
          </span>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Building fast, reliable web interfaces from idea to production
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-7 items-center">
          {/* Left Column: Professional Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8"
          >
            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              I am a Frontend Developer with 1.5+ years of experience building responsive web
              applications, management dashboards, and e-commerce experiences using React.js,
              Next.js, TypeScript, and Tailwind CSS.
            </p>

            <p className="mt-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              My work focuses on turning product requirements into intuitive, maintainable user
              interfaces with strong performance, structured state management, and smooth API
              integration, backed by working knowledge of Python and FastAPI.
            </p>

            <ul className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2.5">
              {quickHighlights.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Animated Capability Grid */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className="group glass-card rounded-2xl p-5 sm:p-6 transition-colors hover:border-blue-500/50 dark:hover:border-cyan-400/40"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${pillar.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;