import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FaqAccordion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'What age group is this workshop designed for?',
      answer: 'This workshop is carefully designed for children aged 8 to 14 years. No prior programming, math skills, or electronics experience is required! We start from absolute scratch and build concepts incrementally.',
    },
    {
      question: 'Do we need to purchase a physical hardware kit?',
      answer: 'No physical kit purchase is mandatory! We utilize rich web-based simulator tools where children wire and program virtual microcontrollers. For students who want to build the physical robot at home, we provide a recommended shopping list of affordable standard components (totaling approx. ₹800 - ₹1200) and step-by-step assembly guides.',
    },
    {
      question: 'How are the online sessions structured?',
      answer: 'Classes are conducted live on Saturdays and Sundays. Each session includes interactive slides, real-time code-along exercises, and breakout rooms where mentors help solve individual coding bugs or circuit problems.',
    },
    {
      question: 'What happens if we miss a live class?',
      answer: 'Do not worry! Every session is recorded and uploaded to our learning dashboard within 2 hours of the class. Students can watch the playback and submit their queries in the community chat, which is monitored by experts daily.',
    },
    {
      question: 'Will my child receive a certificate?',
      answer: 'Yes! Upon completing the 4 weekly challenges and submitting their final automated robotics project, students receive a verified AI & Robotics Achievement Certificate that can be printed or added to high school profiles.',
    },
    {
      question: 'What are the computer/system requirements?',
      answer: 'All you need is a laptop or desktop computer (Windows, macOS, or ChromeOS) with a functioning webcam, a stable internet connection (for live classes), and the Google Chrome web browser. No complex software installations are needed.',
    }
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="contact" className="py-28 bg-transparent relative overflow-hidden">
      
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Got Questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            Frequently Asked <span className="gradient-text-green-lime">Questions</span>
          </motion.h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`glass-panel rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isOpen ? 'border-white/25 bg-white/[0.015]' : 'border-white/5'
                }`}
              >
                
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-4.5 h-4.5 shrink-0 ${isOpen ? 'text-white' : 'text-zinc-500'} transition-colors`} />
                    <span className="font-semibold text-white tracking-wide hover:text-white transition-colors text-sm sm:text-base">
                      {faq.question}
                    </span>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-white/[0.03] flex items-center justify-center shrink-0 border border-white/10">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-zinc-400" />
                    )}
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/[0.03] font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FaqAccordion;
