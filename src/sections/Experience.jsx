import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { experiences } from '../data/experience';

const roleDetails = {
  Extravis: {
    badge: 'Current Role',
    accent: 'from-blue-600 to-cyan-500',
    bullets: [
      'Build and maintain responsive user interfaces using React, Next.js, and TypeScript.',
      'Develop reusable components and integrate RESTful APIs into production features.',
      'Collaborate with cross-functional team members through Git workflows, code reviews, and Agile practices.',
    ],
  },
  Gojins: {
    badge: 'Frontend Engineering',
    accent: 'from-indigo-600 to-blue-500',
    bullets: [
      'Architected and deployed responsive web applications with React and Next.js, improving page load times by 40% through code splitting and lazy loading.',
      'Built a student management system with React and Context API, streamlining workflows for 500+ users and reducing data entry time by 35%.',
      'Developed a Zakat automation platform for calculation and distribution tracking, processing donations for 1,000+ users with 99.9% accuracy.',
      'Implemented a Tailwind CSS design system across 20+ application modules, reducing CSS bundle size by 50%, and maintained 95% test coverage via Git workflows and peer reviews.',
    ],
  },
  SparkDigisol: {
    badge: 'UI & Performance',
    accent: 'from-cyan-500 to-blue-600',
    bullets: [
      'Developed a responsive e-commerce website with dynamic product listings and an interactive shopping cart, increasing user engagement by 60%.',
      'Created a mobile-optimized food ordering platform with categorized menus and contact forms, achieving a 100% mobile responsiveness score.',
      'Optimized JavaScript performance, reducing initial load time from 4.2 seconds to 1.8 seconds.',
    ],
  },
};

const Experience = () => {
  const [selectedId, setSelectedId] = useState(experiences[0]?.id ?? 1);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const activeExp =
    experiences.find((item) => item.id === selectedId) || experiences[0];

  const activeExtra = roleDetails[activeExp?.company] || {
    badge: 'Experience',
    accent: 'from-blue-600 to-cyan-500',
    bullets: [activeExp?.description].filter(Boolean),
  };

  return (
    <section id="experience" className="relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              Career Journey
            </span>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Work Experience
            </h2>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Select any role on the timeline or focus panel to inspect key deliverables and performance wins.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Animated Vertical Timeline */}
          <div ref={timelineRef} className="lg:col-span-5 relative pl-7">
            {/* Background Track */}
            <div
              aria-hidden="true"
              className="absolute left-[11px]top-3 bottom-3 w-0.5 bg-slate-200 dark:bg-slate-800 rounded-full"
            />

            {/* Scroll-Animated Progress Line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute left-[11px]top-3 bottom-3 w-0.5bg-gradient-to-b from-blue-600 via-cyan-400 to-blue-500 rounded-full"
            />

            <div className="space-y-4">
              {experiences.map((exp, idx) => {
                const isSelected = exp.id === activeExp.id;
                const extra = roleDetails[exp.company];

                return (
                  <motion.button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ x: 4 }}
                    className={`w-full text-left relative rounded-2xl p-4 sm:p-5 transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-white dark:bg-[#0C142B] border-blue-500 dark:border-cyan-400 shadow-lg shadow-blue-600/10'
                        : 'bg-white/70 dark:bg-[#090F22]/70 border-slate-200/80 dark:border-slate-800/80 hover:border-blue-400/50'
                    }`}
                  >
                    {/* Timeline Node */}
                    <span
                      className={`absolute -left-7 top-6 w-3.5 h-3.5 rounded-full border-2 transition-all ${
                        isSelected
                          ? 'bg-blue-600 dark:bg-cyan-400 border-white dark:border-slate-950 scale-125 ring-4 ring-blue-500/20'
                          : 'bg-white dark:bg-slate-900 border-slate-400 dark:border-slate-600'
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        {extra?.badge || 'Role'}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center justify-between gap-2">
                      <span>{exp.role}</span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected
                            ? 'translate-x-0.5 text-blue-600 dark:text-cyan-400'
                            : 'text-slate-400'
                        }`}
                      />
                    </h3>

                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {exp.company} ·{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        {exp.location}
                      </span>
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Animated Spotlight Role Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeExp && (
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 18, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
                >
                  {/* Top Gradient Accent Bar */}
                  <div
                    className={`h-1.5 w-24 rounded-full bg-gradient-to-r${activeExtra.accent} mb-5`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800/80">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        <Briefcase className="w-3.5 h-3.5" />
                        {activeExp.company}
                      </span>
                      <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        {activeExp.role}
                      </h3>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/10 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 font-semibold border border-blue-600/20 dark:border-cyan-400/25">
                        <Calendar className="w-3.5 h-3.5" />
                        {activeExp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {activeExp.location}
                      </span>
                    </div>
                  </div>

                  {/* Key Contributions & Metrics */}
                  <ul className="mt-5 space-y-3">
                    {activeExtra.bullets.map((point, i) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.06 }}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-blue-600 dark:text-cyan-400" />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tech & Impact Pills */}
                  {activeExp.highlights?.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-2">
                      {activeExp.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;