import React from "react";
import { motion } from "motion/react";
import { Zap, Shield, Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Optimized Speed",
      description: "Fast loading times with zero bloat. Engineered to achieve top Lighthouse performance scores.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-purple-500" />,
      title: "Premium Craft",
      description: "Deliberate design choices using rich negative space, precise margins, and modern layouts.",
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Inclusive Access",
      description: "A built-in custom dark mode, semantic markup, and WCAG-compliant color contrasts.",
    },
  ];

  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center py-20 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-950 transition-theme">
      <div className="max-w-7xl mx-auto w-full flex flex-col justify-center">
        
        {/* Intro Frame / Top Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 uppercase tracking-widest border border-zinc-300/30 dark:border-zinc-700/30">
            <Sparkles className="w-3.5 h-3.5 text-zinc-900 dark:text-white" />
            Designed For Excellence
          </span>
        </motion.div>

        {/* Hero Typography & CTA Block */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-6"
            id="hero-title"
          >
            Distinctive Design. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-400 dark:from-white dark:via-zinc-300 dark:to-zinc-500">
              Pristine Performance.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-xl text-zinc-600 dark:text-zinc-400 font-sans font-light max-w-2xl mx-auto mb-10 leading-relaxed"
            id="hero-tagline"
          >
            A high-performance responsive single-page web environment crafted using modern flexbox, smooth interactions, and inclusive accessibility controls.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24"
            id="hero-ctas"
          >
            <button
              onClick={(e) => handleCtaClick(e, "about")}
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-offset-zinc-950 dark:focus:ring-white"
              aria-label="Explore more about us"
              id="cta-explore-btn"
            >
              Learn More
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={(e) => handleCtaClick(e, "contact")}
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-offset-zinc-950 dark:focus:ring-white"
              aria-label="Contact us"
              id="cta-contact-btn"
            >
              Get in Touch
            </button>
          </motion.div>

          {/* Highlights Bento Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
            id="hero-bento-grid"
          >
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                id={`feature-card-${idx}`}
              >
                <div>
                  <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl w-fit mb-6 shadow-inner">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-display font-semibold text-zinc-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
