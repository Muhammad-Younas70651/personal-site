import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Atom,
  Layers,
  FileCode2,
  Braces,
  Globe,
  Wind,
  Sparkles,
  Box,
  Palette,
  Smartphone,
  Server,
  Terminal,
  Database,
  GitBranch,
  Rocket,
  Code2,
} from 'lucide-react';
import { skillCategories } from '../data/skills';

const BrandMark = ({ type, className = 'w-5 h-5' }) => {
  switch (type) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 15.5V8.5l7.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5v5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ts':
      return (
        <span className={`${className} inline-flex items-center justify-center rounded font-mono text-[11px] font-black tracking-tighter`}>
          TS
        </span>
      );
    case 'js':
      return (
        <span className={`${className} inline-flex items-center justify-center rounded font-mono text-[11px] font-black tracking-tighter`}>
          JS
        </span>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.38 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.62 7.16 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.38 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.62 13.16 9.5 12 7 12z" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M12 3c-3.5 0-3.5 1.6-3.5 3.2V8h7v1H6.5C4.5 9 3 10.4 3 13s1.5 4 3.5 4H8v-2.2c0-1.6 1.4-2.8 3-2.8h4c1.4 0 2.5-1.1 2.5-2.5V6.2C18.5 4.4 16 3 12 3z" />
          <circle cx="9.8" cy="5.8" r="0.9" fill="currentColor" stroke="none" />
          <path d="M12 21c3.5 0 3.5-1.6 3.5-3.2V16h-7v-1h9.5c2 0 3.5-1.4 3.5-4s-1.5-4-3.5-4H16v2.2c0 1.6-1.4 2.8-3 2.8H9c-1.4 0-2.5 1.1-2.5 2.5v3.3C6.5 19.6 9 21 12 21z" />
          <circle cx="14.2" cy="18.2" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
};

const formatProperSkillName = (name) => {
  const map = {
    'javascript (es6+)': 'JavaScript',
    'html5 & semantic web': 'HTML5',
    'motion / framer motion': 'Framer Motion',
    'three.js / r3f': 'Three.js',
    'css3 & animations': 'CSS3',
    'responsive ui design': 'Responsive Design',
    'rest apis & axios': 'Axios & REST APIs',
    'python & fastapi': 'Python & FastAPI',
    'git & github': 'Git & GitHub',
    'vite & vercel deployment': 'Vite & Vercel',
  };

  const lower = name.trim().toLowerCase();
  if (map[lower]) return map[lower];

  return name
    .split(/(\s+|\/|&)/)
    .map((part) => {
      const clean = part.trim().toLowerCase();
      if (clean === 'react.js') return 'React.js';
      if (clean === 'next.js') return 'Next.js';
      if (clean === 'typescript') return 'TypeScript';
      if (clean === 'javascript') return 'JavaScript';
      if (clean === 'html5') return 'HTML5';
      if (clean === 'css3') return 'CSS3';
      if (clean === 'ui') return 'UI';
      if (clean === 'api' || clean === 'apis') return clean.toUpperCase();
      if (clean === 'r3f') return 'R3F';
      if (clean === 'postgresql') return 'PostgreSQL';
      if (clean === 'fastapi') return 'FastAPI';
      if (clean === 'github') return 'GitHub';
      if (part.length > 0 && !['/', '&'].includes(clean) && !/^\s+$/.test(part)) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      }
      return part;
    })
    .join('');
};

const getSkillMeta = (skillName, categoryTitle) => {
  const key = skillName.toLowerCase();

  if (key.includes('react')) {
    return {
      customType: 'react',
      Icon: Atom,
      badgeClass: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 border-cyan-500/25',
      barClass: 'from-cyan-500 to-blue-500',
      group: categoryTitle,
    };
  }
  if (key.includes('next')) {
    return {
      customType: 'nextjs',
      Icon: Layers,
      badgeClass: 'bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white border-slate-400/30',
      barClass: 'from-blue-600 to-indigo-500',
      group: categoryTitle,
    };
  }
  if (key.includes('typescript')) {
    return {
      customType: 'ts',
      Icon: FileCode2,
      badgeClass: 'bg-blue-600/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
      barClass: 'from-blue-600 to-sky-400',
      group: categoryTitle,
    };
  }
  if (key.includes('javascript')) {
    return {
      customType: 'js',
      Icon: Braces,
      badgeClass: 'bg-amber-400/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
      barClass: 'from-amber-500 to-yellow-400',
      group: categoryTitle,
    };
  }
  if (key.includes('html')) {
    return {
      customType: null,
      Icon: Globe,
      badgeClass: 'bg-orange-500/12 text-orange-600 dark:text-orange-300 border-orange-500/25',
      barClass: 'from-orange-500 to-amber-400',
      group: categoryTitle,
    };
  }
  if (key.includes('tailwind')) {
    return {
      customType: 'tailwind',
      Icon: Wind,
      badgeClass: 'bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/25',
      barClass: 'from-sky-500 to-cyan-400',
      group: categoryTitle,
    };
  }
  if (key.includes('motion') || key.includes('framer')) {
    return {
      customType: null,
      Icon: Sparkles,
      badgeClass: 'bg-violet-500/12 text-violet-600 dark:text-violet-300 border-violet-500/25',
      barClass: 'from-violet-600 to-blue-500',
      group: categoryTitle,
    };
  }
  if (key.includes('three') || key.includes('r3f')) {
    return {
      customType: null,
      Icon: Box,
      badgeClass: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
      barClass: 'from-indigo-500 to-cyan-400',
      group: categoryTitle,
    };
  }
  if (key.includes('css')) {
    return {
      customType: null,
      Icon: Palette,
      badgeClass: 'bg-blue-500/12 text-blue-600 dark:text-blue-300 border-blue-500/25',
      barClass: 'from-blue-500 to-cyan-400',
      group: categoryTitle,
    };
  }
  if (key.includes('responsive')) {
    return {
      customType: null,
      Icon: Smartphone,
      badgeClass: 'bg-teal-500/12 text-teal-600 dark:text-teal-300 border-teal-500/25',
      barClass: 'from-teal-500 to-blue-500',
      group: categoryTitle,
    };
  }
  if (key.includes('api') || key.includes('axios')) {
    return {
      customType: null,
      Icon: Server,
      badgeClass: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
      barClass: 'from-emerald-500 to-cyan-500',
      group: categoryTitle,
    };
  }
  if (key.includes('python')) {
    return {
      customType: 'python',
      Icon: Terminal,
      badgeClass: 'bg-yellow-500/12 text-yellow-700 dark:text-yellow-300 border-yellow-500/25',
      barClass: 'from-blue-600 to-yellow-400',
      group: categoryTitle,
    };
  }
  if (key.includes('postgres') || key.includes('sql')) {
    return {
      customType: null,
      Icon: Database,
      badgeClass: 'bg-indigo-600/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
      barClass: 'from-indigo-600 to-blue-400',
      group: categoryTitle,
    };
  }
  if (key.includes('git')) {
    return {
      customType: null,
      Icon: GitBranch,
      badgeClass: 'bg-rose-500/12 text-rose-600 dark:text-rose-300 border-rose-500/25',
      barClass: 'from-rose-500 to-orange-400',
      group: categoryTitle,
    };
  }
  if (key.includes('vite') || key.includes('vercel')) {
    return {
      customType: null,
      Icon: Rocket,
      badgeClass: 'bg-purple-500/12 text-purple-600 dark:text-purple-300 border-purple-500/25',
      barClass: 'from-purple-500 to-blue-500',
      group: categoryTitle,
    };
  }

  return {
    customType: null,
    Icon: Code2,
    badgeClass: 'bg-blue-500/12 text-blue-600 dark:text-cyan-300 border-blue-500/25',
    barClass: 'from-blue-600 to-cyan-400',
    group: categoryTitle,
  };
};

const Skills = () => {
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoSlide, setAutoSlide] = useState(false);
  const [perPage, setPerPage] = useState(6);

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth < 640) {
        setPerPage(2);
      } else if (window.innerWidth < 1024) {
        setPerPage(4);
      } else {
        setPerPage(6);
      }
    };
    updatePerPage();
    window.addEventListener('resize', updatePerPage);
    return () => window.removeEventListener('resize', updatePerPage);
  }, []);

  const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((skill) => ({
      ...skill,
      properName: formatProperSkillName(skill.name),
      meta: getSkillMeta(skill.name, cat.title),
    }))
  );

  const filteredSkills =
    selectedGroup === 'All'
      ? allSkills
      : allSkills.filter((s) => s.meta.group === selectedGroup);

  const totalSlides = Math.max(1, Math.ceil(filteredSkills.length / perPage));
  const safeSlide = slideIndex >= totalSlides ? 0 : slideIndex;

  const currentSkills = filteredSkills.slice(
    safeSlide * perPage,
    safeSlide * perPage + perPage
  );

  const handleGroupChange = (group) => {
    setSelectedGroup(group);
    setSlideIndex(0);
    setDirection(1);
  };

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!autoSlide || totalSlides <= 1) return;
    const timer = setInterval(handleNext, 4000);
    return () => clearInterval(timer);
  }, [autoSlide, totalSlides, handleNext]);

  const tabs = ['All', ...skillCategories.map((c) => c.title)];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header & Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Tech Stack
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Skills & Tools
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl">
              Slide through my core technologies with dedicated logos and proficiency indicators.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleGroupChange(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedGroup === tab
                    ? 'bg-gradient-to-rfrom-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25'
                    : 'bg-white/75 dark:bg-slate-900/75 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Slider Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-blue-600 dark:text-cyan-300 border border-blue-500/20">
              Page {safeSlide + 1} / {totalSlides}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing {currentSkills.length} of {filteredSkills.length} skills
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAutoSlide((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold glass-card text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-all cursor-pointer"
            >
              {autoSlide ? (
                <Pause className="w-3.5 h-3.5 text-cyan-400" />
              ) : (
                <Play className="w-3.5 h-3.5 text-blue-500" />
              )}
              <span>{autoSlide ? 'Pause' : 'Auto Slide'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Skills"
              className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Skills"
              className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Animated Slider Viewport */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${selectedGroup}-${perPage}-${safeSlide}`}
              custom={direction}
              initial={{ opacity: 0, x: direction * 65 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -65 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) handleNext();
                if (info.offset.x > 60) handlePrev();
              }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 cursor-grab active:cursor-grabbing"
            >
              {currentSkills.map((skill, idx) => {
                const { customType, Icon, badgeClass, barClass, group } = skill.meta;

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group rounded-2xl p-5 bg-white/75 dark:bg-slate-950/55 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 shrink-0 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${badgeClass}`}
                        >
                          {customType ? (
                            <BrandMark type={customType} className="w-6 h-6" />
                          ) : (
                            <Icon className="w-5 h-5" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-bold text-base text-slate-900 dark:text-white truncate">
                            {skill.properName}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {group}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 shrink-0">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        key={`bar-${skill.name}-${safeSlide}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.75, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r${barClass}`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setDirection(idx > safeSlide ? 1 : -1);
                setSlideIndex(idx);
              }}
              aria-label={`Go to skills slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === safeSlide
                  ? 'w-8 bg-gradient-to-rfrom-blue-600 to-cyan-500'
                  : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-blue-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;