import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Pause,
  GitBranch,
  ArrowUpRight,
  LayoutDashboard,
  ShoppingBag,
  Bot,
  ShieldCheck,
  Database,
  GraduationCap,
  HeartHandshake,
  Utensils,
  FolderCode,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { projects } from '../data/projects';

const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const categories = [
  'All',
  'Dashboards',
  'Full-Stack / AI',
  'E-Commerce',
  'Auth & APIs',
  'Enterprise Systems',
  'Web Apps',
];

const getProjectVisual = (project) => {
  const titleLower = project.title.toLowerCase();

  if (titleLower.includes('ai-task')) {
    return {
      Icon: Bot,
      badge: 'AI + FastAPI',
      statLabel: 'Priority Engine',
      statValue: 'Real-Time Sync',
      bars: [85, 62, 94],
      gradient: 'from-violet-600/20 via-blue-600/15 to-cyan-400/20',
      iconBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/25',
    };
  }
  if (titleLower.includes('oyatt') || titleLower.includes('e-commerce')) {
    return {
      Icon: ShoppingBag,
      badge: 'Storefront UI',
      statLabel: 'Conversion Flow',
      statValue: 'Quick-View & Filter',
      bars: [78, 90, 70],
      gradient: 'from-amber-500/15 via-blue-600/15 to-cyan-500/20',
      iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/25',
    };
  }
  if (titleLower.includes('auth')) {
    return {
      Icon: ShieldCheck,
      badge: 'Auth & Guards',
      statLabel: 'Route Security',
      statValue: 'JWT & Protected',
      bars: [92, 80, 88],
      gradient: 'from-emerald-500/15 via-blue-600/15 to-cyan-500/20',
      iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
    };
  }
  if (titleLower.includes('api-calling') || titleLower.includes('crud')) {
    return {
      Icon: Database,
      badge: 'REST & CRUD',
      statLabel: 'Data Layer',
      statValue: 'Axios + REST',
      bars: [74, 88, 65],
      gradient: 'from-sky-500/20 via-blue-600/15 to-indigo-500/20',
      iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/25',
    };
  }
  if (titleLower.includes('student')) {
    return {
      Icon: GraduationCap,
      badge: 'Academic UI',
      statLabel: 'Active Users',
      statValue: '500+ Users',
      bars: [88, 76, 95],
      gradient: 'from-blue-600/20 via-indigo-500/15 to-cyan-400/20',
      iconBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/25',
    };
  }
  if (titleLower.includes('zakat')) {
    return {
      Icon: HeartHandshake,
      badge: 'Ledger System',
      statLabel: 'Accuracy',
      statValue: '99.9% Verified',
      bars: [96, 84, 91],
      gradient: 'from-teal-500/20 via-blue-600/15 to-cyan-400/20',
      iconBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-300 border-teal-500/25',
    };
  }
  if (titleLower.includes('food')) {
    return {
      Icon: Utensils,
      badge: 'Mobile Menu',
      statLabel: 'Load Time',
      statValue: '4.2s -> 1.8s',
      bars: [82, 95, 77],
      gradient: 'from-orange-500/15 via-blue-600/15 to-cyan-400/20',
      iconBg: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/25',
    };
  }
  if (project.category === 'Dashboards') {
    return {
      Icon: LayoutDashboard,
      badge: 'Dashboard UI',
      statLabel: 'Workspace',
      statValue: 'Search · Sort · CRUD',
      bars: [90, 72, 86],
      gradient: 'from-blue-600/20 via-indigo-600/15 to-cyan-500/20',
      iconBg: 'bg-blue-500/15 text-blue-600 dark:text-cyan-300 border-blue-500/25',
    };
  }

  return {
    Icon: FolderCode,
    badge: 'Web App',
    statLabel: 'Architecture',
    statValue: 'Responsive UI',
    bars: [80, 85, 75],
    gradient: 'from-indigo-500/20 via-blue-600/15 to-cyan-400/20',
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
  };
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(false);

  const list =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const safeIndex = activeIndex >= list.length ? 0 : activeIndex;
  const current = list[safeIndex];
  const nextProject = list[(safeIndex + 1) % list.length];
  const thirdProject = list[(safeIndex + 2) % list.length];

  const handleCategory = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
    setDirection(1);
  };

  const stepNext = useCallback(() => {
    if (list.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % list.length);
  }, [list.length]);

  const stepPrev = useCallback(() => {
    if (list.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  }, [list.length]);

  useEffect(() => {
    if (!autoPlay || list.length <= 1) return;
    const timer = setInterval(stepNext, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, list.length, stepNext]);

  const visual = current ? getProjectVisual(current) : null;
  const VisualIcon = visual?.Icon || FolderCode;

  return (
    <section id="projects" className="relative py-12 sm:py-16 lg:py-20 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full min-w-0">
        {/* Header & Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6"
        >
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Selected Work
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl">
              Interactive applications, dashboards, and APIs built with modern frontend tools.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 min-w-0">
            {categories.map((cat) => {
              const count =
                cat === 'All'
                  ? projects.length
                  : projects.filter((item) => item.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategory(cat)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-md shadow-blue-600/20'
                      : 'bg-white/85 dark:bg-slate-900/85 text-slate-700 dark:text-slate-300 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/50'
                  }`}
                >
                  {cat} <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-600/10 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 border border-blue-600/20 dark:border-cyan-400/25 shrink-0">
              {String(safeIndex + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:inline truncate">
              Swipe card or use controls to browse
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer"
            >
              {autoPlay ? (
                <Pause className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
              ) : (
                <Play className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
              )}
              <span>{autoPlay ? 'Pause' : 'Auto'}</span>
            </button>

            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous Project"
              className="p-2 sm:p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-800 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next Project"
              className="p-2 sm:p-2.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200/90 dark:border-slate-800 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Stacked Deck Card Slider */}
        {current && visual && (
          <div className="relative pt-2 pb-3 w-full min-w-0 overflow-x-clip">
            {list.length > 2 && thirdProject && (
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-x-10 top-0 h-full rounded-3xl bg-slate-200/50 dark:bg-slate-900/35 border border-slate-300/50 dark:border-slate-800/50 -translate-y-3 scale-[0.94] opacity-35 pointer-events-none"
              />
            )}

            {list.length > 1 && nextProject && (
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-x-5 top-1.5 h-full rounded-3xl bg-white/60 dark:bg-[#090F22]/65 border border-slate-200/80 dark:border-slate-800/80 -translate-y-1.5 scale-[0.97] opacity-65 pointer-events-none"
              />
            )}

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${selectedCategory}-${current.id}`}
                custom={direction}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) stepNext();
                  if (info.offset.x > 60) stepPrev();
                }}
                className="relative z-10 w-full min-w-0 rounded-3xl bg-white/90 dark:bg-[#0B1124]/90 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800/90 shadow-lg p-4 sm:p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center"
              >
                {/* Left Visual Preview */}
                <div className="lg:col-span-5 w-full min-w-0">
                  <div
                    className={`w-full rounded-2xl bg-gradient-to-br${visual.gradient} border border-blue-500/20 dark:border-cyan-400/15 p-4min-h-[210px]sm:min-h-[248px] flex flex-col justify-between overflow-hidden`}
                  >
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-400/80" />
                        <span className="ml-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                          {visual.badge}
                        </span>
                      </div>

                      <span className="shrink-0 inline-flex items-center gap-1 text-[11px] text-slate-700 dark:text-slate-300 font-mono bg-white/80 dark:bg-slate-950/70 px-2 py-0.5 rounded-full">
                        <GitBranch className="w-3 h-3 text-blue-600 dark:text-cyan-400" />
                        {current.updated}
                      </span>
                    </div>

                    <div className="my-3 grid grid-cols-12 gap-2.5 items-center min-w-0">
                      <div className="col-span-4 flex flex-col items-center justify-center rounded-xl bg-white/85 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 p-2.5 sm:p-3 min-w-0">
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center ${visual.iconBg}`}
                        >
                          <VisualIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 text-center truncate w-full">
                          {current.category}
                        </span>
                      </div>

                      <div className="col-span-8 rounded-xl bg-white/85 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 p-2.5 sm:p-3 space-y-2 min-w-0">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400 truncate">
                            <TrendingUp className="w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                            <span className="truncate">{visual.statLabel}</span>
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                          {visual.statValue}
                        </p>
                        <div className="space-y-1.5">
                          {visual.bars.map((widthVal, i) => (
                            <div
                              key={i}
                              className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
                            >
                              <div
                                style={{ width: `${widthVal}%` }}
                                className="h-full rounded-full bg-gradient-to-rfrom-blue-600 to-cyan-400"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-cyan-300 flex items-center gap-1 truncate">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        <span className="truncate">{current.label}</span>
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug break-words[overflow-wrap:anywhere]">
                        {current.title}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Project Details */}
                <div className="lg:col-span-7 w-full min-w-0 flex flex-col justify-between">
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white break-words[overflow-wrap:anywhere]">
                      {current.title}
                    </h3>

                    <p className="mt-2.5 sm:mt-3 text-slate-700 dark:text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                      {current.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                      {current.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold bg-blue-600/10 dark:bg-cyan-400/15 text-blue-700 dark:text-cyan-300 border border-blue-600/20 dark:border-cyan-400/25"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <a
                        href={current.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-sm font-bold transition-colors"
                      >
                        <GithubIcon className="w-4 h-4 shrink-0" />
                        <span>Repository</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </a>

                      {current.live !== '#' && (
                        <a
                          href={current.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold transition-colors"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-4 h-4 shrink-0" />
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:flex items-center gap-2">
                      <button
                        type="button"
                        onClick={stepPrev}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white transition-colors cursor-pointer"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        onClick={stepNext}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs font-bold shadow-sm transition-colors cursor-pointer"
                      >
                        Next Project
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Quick Project Selector Strip */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1.5 w-full min-w-0">
          {list.map((proj, idx) => {
            const { Icon: PillIcon } = getProjectVisual(proj);
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  setDirection(idx > safeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'bg-blue-600 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-md shadow-blue-600/20'
                    : 'bg-white/85 dark:bg-slate-900/85 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800/80 hover:text-blue-600 dark:hover:text-cyan-400'
                }`}
              >
                <PillIcon className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {String(idx + 1).padStart(2, '0')}. {proj.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;