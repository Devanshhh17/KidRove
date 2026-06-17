import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Monitor, Tag, UserCheck, CheckCircle } from 'lucide-react';

export const WorkshopDetails: React.FC = () => {
  const details = [
    {
      label: 'Age Group',
      value: '8–14 Years',
      desc: 'Curious young minds',
      icon: UserCheck,
    },
    {
      label: 'Duration',
      value: '4 Weeks',
      desc: 'Weekend live bootcamps',
      icon: Clock,
    },
    {
      label: 'Learning Mode',
      value: 'Online Live',
      desc: 'Interactive video rooms',
      icon: Monitor,
    },
    {
      label: 'Workshop Fee',
      value: '₹2,999',
      desc: 'All-inclusive single pricing',
      icon: Tag,
    },
    {
      label: 'Start Date',
      value: '15 July 2026',
      desc: 'Seats close July 12',
      icon: Calendar,
    },
  ];

  const packageIncludes = [
    'Live Instructor-led classes and group guides',
    'Virtual hardware simulator accounts and coding labs',
    'Guided step-by-step schematics manuals',
    'Verifiable Achievement Certificate upon completion',
    'Post-workshop project assistance (1 month)',
  ];

  return (
    <section id="workshops" className="py-28 bg-transparent relative overflow-hidden">
      
      {/* Background radial sheens */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute top-1/3 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Workshop Overview
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            Program <span className="gradient-text-green-lime">Details & Perks</span>
          </motion.h2>
        </div>

        {/* Large Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-2xl p-8 md:p-12 border border-white/10 relative overflow-hidden"
        >
          {/* Top light highlight line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col: Detail Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {details.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div 
                    key={detail.label}
                    className="flex gap-4 p-5 rounded-xl bg-white/[0.015] border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center shrink-0 border border-white/5">
                      <Icon className="w-4.5 h-4.5 text-zinc-300 stroke-[1.5]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-500 font-bold tracking-wider uppercase">{detail.label}</p>
                      <h4 className="text-lg font-bold text-white mt-0.5">{detail.value}</h4>
                      <p className="text-xs text-zinc-500 mt-1 font-light">{detail.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Col: Inclusion Package */}
            <div className="lg:col-span-5 p-8 rounded-2xl bg-black border border-white/10 relative">
              <h3 className="text-md font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                What is Included
              </h3>

              <ul className="space-y-4">
                {packageIncludes.map((item, idx) => (
                  <motion.li
                    initial={{ opacity: 0, x: -5 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    key={idx}
                    className="flex gap-3 text-xs md:text-sm text-zinc-400 items-start font-light"
                  >
                    <CheckCircle className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
              
              <div className="mt-8">
                <a
                  href="#enroll"
                  className="block w-full py-2.5 text-center rounded-full bg-zinc-900 border border-white/10 text-white font-medium text-xs hover:bg-zinc-800 transition-all duration-300"
                >
                  Reserve Your Seat
                </a>
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
