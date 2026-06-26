import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Eye, Compass, Heart } from "lucide-react";

export default function About() {
  const [activeTab, setActiveTab] = useState(0);

  const stats = [
    { label: "Lighthouse Performance Score", value: "100%" },
    { label: "Mobile Optimization", value: "100%" },
    { label: "Accessibility Contrast Ratio", value: "AA/AAA" },
  ];

  const pillars = [
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Optimized Performance",
      tagline: "Speed is our core tenet",
      description: "We optimize all files, minimize client-side scripts, and design layout elements using lightweight CSS. This ensures instant load times, better user retention, and improved SEO indexing.",
    },
    {
      icon: <Compass className="w-5 h-5" />,
      title: "Modern Craftsmanship",
      tagline: "Intentionality in every pixel",
      description: "We pair distinct serif/display and sans-serif typography, establish clean spacing, and avoid low-quality AI decorations. Every line and pixel serves a deliberate visual purpose.",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: "Radical Accessibility",
      tagline: "Design open to everyone",
      description: "With high-contrast text ratios, optimized accessibility attributes, full keyboard control, and instant responsive resizing, our platform ensures a world-class experience for all users.",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 transition-theme">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold tracking-widest text-zinc-500 dark:text-zinc-400 uppercase block mb-3">
            01 / WHO WE ARE
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-zinc-900 dark:text-white mb-6">
            We build lightning-fast web architectures.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
            Our goal is to demonstrate how a beautifully designed single-page application can achieve flawless responsive speeds and maximum user satisfaction without the weight of unnecessary assets.
          </p>
        </div>

        {/* Content Flex Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Stats & Description */}
          <div className="w-full lg:w-1/2 space-y-8">
            <h3 className="text-xl font-display font-semibold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-3">
              Performance Indicators
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
              Google Lighthouse is the gold standard for measuring real-world loading speeds, mobile responsiveness, accessibility, and search engine friendliness. We target the absolute ceiling of these metrics to give you a competitive advantage.
            </p>

            {/* Visual Stats Indicators */}
            <div className="space-y-6" id="about-stats-container">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-2" id={`stat-bar-group-${idx}`}>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-zinc-700 dark:text-zinc-300">{stat.label}</span>
                    <span className="text-zinc-900 dark:text-white font-mono font-bold bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-md">
                      {stat.value}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: idx === 2 ? "95%" : "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-zinc-900 dark:bg-white rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Pillars Board */}
          <div className="w-full lg:w-1/2 p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50 shadow-inner">
            <h3 className="text-lg font-display font-semibold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
              <Heart className="w-5 h-5 text-zinc-900 dark:text-white" />
              Our Core Pillars
            </h3>

            {/* Tabs Row */}
            <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-2 overflow-x-auto pb-px mb-6" id="pillars-tab-row">
              {pillars.map((pillar, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-2 py-3 px-4 font-sans text-xs font-semibold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap focus:outline-none ${
                    activeTab === idx
                      ? "border-zinc-900 dark:border-white text-zinc-900 dark:text-white"
                      : "border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  }`}
                  aria-label={`Show ${pillar.title} details`}
                  id={`pillar-tab-btn-${idx}`}
                >
                  {pillar.icon}
                  {pillar.title.split(" ")[1]}
                </button>
              ))}
            </div>

            {/* Selected Tab Content Container */}
            <div className="min-h-[180px] flex flex-col justify-between" id="pillar-content-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-display font-semibold text-zinc-900 dark:text-white mb-1">
                    {pillars[activeTab].title}
                  </h4>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 font-mono uppercase mb-4 tracking-widest">
                    {pillars[activeTab].tagline}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {pillars[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
