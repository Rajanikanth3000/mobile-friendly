import React from "react";
import { ArrowUp, Twitter, Github, Linkedin, Globe } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("home");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socials = [
    { icon: <Twitter className="w-5 h-5" />, url: "https://twitter.com", label: "Twitter" },
    { icon: <Github className="w-5 h-5" />, url: "https://github.com", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, url: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Globe className="w-5 h-5" />, url: "https://google.com", label: "Website" },
  ];

  return (
    <footer id="main-footer" className="bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 py-12 px-4 sm:px-6 lg:px-8 transition-theme">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Copyright Column */}
        <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
          <div className="flex items-center space-x-2 text-md font-display font-bold tracking-wider text-zinc-900 dark:text-white">
            <span className="bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-2 py-0.5 rounded text-sm font-extrabold mr-0.5">
              A
            </span>
            <span>AURA</span>
          </div>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 font-sans" id="copyright-text">
            © {currentYear} AURA Design. All rights reserved. Made for high SEO & performance optimization.
          </p>
        </div>

        {/* Social Links Row */}
        <div className="flex items-center space-x-5" id="footer-social-row">
          {socials.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-sm transition-all"
              aria-label={`Visit our ${social.label} profile`}
              id={`social-link-${social.label.toLowerCase()}`}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Scroll back to top Control */}
        <div id="footer-top-btn-wrapper">
          <button
            onClick={handleBackToTop}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-semibold hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white"
            aria-label="Scroll back to top of the page"
            id="back-to-top-btn"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
