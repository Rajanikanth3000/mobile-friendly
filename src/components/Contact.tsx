import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";

export default function Contact() {
  // Form State
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the dark mode toggle work?",
      answer: "The toggle updates a React theme state that updates the document classes, switching Tailwind color scales instantly. It also caches your choice in your browser's Local Storage, meaning your theme preference is saved and loaded automatically on subsequent visits.",
    },
    {
      question: "How is high performance achieved?",
      answer: "We ensure top Lighthouse scores by keeping dependencies lightweight, compiling server-side operations efficiently, relying exclusively on SVG vectors for visual icons, and styling components with raw Tailwind utility classes without bloated secondary frameworks.",
    },
    {
      question: "Can I implement a real database with this?",
      answer: "Absolutely! For durable multi-device data storage or user authentication, we can seamlessly provision a Firebase Firestore backend. The current setup is purely localized to ensure blistering load speeds.",
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message content is required";
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate submission loading delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 transition-theme">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold tracking-widest text-zinc-500 dark:text-zinc-400 uppercase block mb-3">
            02 / GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-zinc-900 dark:text-white mb-6">
            Let's start a conversation.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
            Have questions about performance metrics, clean design standards, or single page architectures? Submit a message below.
          </p>
        </div>

        {/* Flex Split Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left Column: Interactive Contact Form */}
          <div className="w-full lg:w-3/5 p-6 sm:p-10 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 shadow-sm" id="contact-form-card">
            <h3 className="text-xl font-display font-semibold text-zinc-900 dark:text-white mb-8">
              Send a Message
            </h3>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                  id="actual-contact-form"
                >
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name-input" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-transparent font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-zinc-200 dark:border-zinc-800 focus:ring-zinc-900/20 dark:focus:ring-white/20"
                      }`}
                      placeholder="Jane Doe"
                      disabled={isSubmitting}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email-input" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email-input"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-transparent font-sans text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-zinc-200 dark:border-zinc-800 focus:ring-zinc-900/20 dark:focus:ring-white/20"
                      }`}
                      placeholder="jane@example.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="space-y-2">
                    <label htmlFor="message-input" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      Message
                    </label>
                    <textarea
                      id="message-input"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-transparent font-sans text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.message
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-zinc-200 dark:border-zinc-800 focus:ring-zinc-900/20 dark:focus:ring-white/20"
                      }`}
                      placeholder="Tell us about your project or vision..."
                      disabled={isSubmitting}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900 dark:focus:ring-offset-zinc-950 dark:focus:ring-white disabled:opacity-50"
                    id="submit-form-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-zinc-400 border-t-white dark:border-zinc-500 dark:border-t-zinc-900 rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                  id="contact-success-state"
                >
                  <div className="inline-flex p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full text-emerald-600 dark:text-emerald-400 mb-2">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h4 className="text-2xl font-display font-semibold text-zinc-900 dark:text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 font-sans max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. We have received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2.5 text-xs font-semibold rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-colors focus:outline-none"
                    id="reset-form-btn"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact info cards */}
          <div className="w-full lg:w-2/5 space-y-6" id="contact-info-column">
            <h3 className="text-xl font-display font-semibold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-3">
              Office Contacts
            </h3>

            {/* Email card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 flex gap-4" id="info-card-email">
              <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl h-fit text-zinc-900 dark:text-white shadow-inner">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
                  Email
                </p>
                <a href="mailto:support@auradesign.com" className="text-sm font-semibold text-zinc-900 dark:text-white hover:underline block">
                  support@auradesign.com
                </a>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Send inquiries at any time.
                </p>
              </div>
            </div>

            {/* Phone card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 flex gap-4" id="info-card-phone">
              <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl h-fit text-zinc-900 dark:text-white shadow-inner">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
                  Phone
                </p>
                <a href="tel:+155501928" className="text-sm font-semibold text-zinc-900 dark:text-white hover:underline block">
                  +1 (555) 019-2834
                </a>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Mon-Fri, 9am - 5pm EST.
                </p>
              </div>
            </div>

            {/* Location card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 flex gap-4" id="info-card-location">
              <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl h-fit text-zinc-900 dark:text-white shadow-inner">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
                  Location
                </p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                  San Francisco, CA
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  100 Pine St, Suite 1250
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* FAQs Section */}
        <div className="max-w-4xl mx-auto border-t border-zinc-200 dark:border-zinc-800 pt-20" id="faqs-accordion-container">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-sans mt-2">
              Have doubts? Find instant answers to our most popular questions.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isFaqOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm"
                  id={`faq-panel-${idx}`}
                >
                  <button
                    onClick={() => setOpenFaq(isFaqOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                    aria-expanded={isFaqOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-btn-${idx}`}
                  >
                    <span className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white font-sans pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-zinc-400 transition-transform duration-300 shrink-0 ${
                        isFaqOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isFaqOpen && (
                      <motion.div
                        id={`faq-answer-${idx}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-zinc-100 dark:border-zinc-800/50">
                          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans pt-4">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
