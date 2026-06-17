import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, Milestone, GraduationCap } from 'lucide-react';
import { GlowCard } from './GlowCard';

export const WhyChoose: React.FC = () => {
  const cards = [
    {
      title: 'Hands-on Learning',
      description: 'Step away from passive screens. Assemble real sensors, wire motor drivers, and watch code react in physical objects.',
      icon: Wrench,
    },
    {
      title: 'Expert Mentors',
      description: 'Learn directly from systems engineers and passionate researchers who make machine learning simple and intuitive.',
      icon: ShieldCheck,
    },
    {
      title: 'Project Based',
      description: 'Build 4 functional projects including an autonomous navigation drone simulation and a voice recognition tool.',
      icon: Milestone,
    },
    {
      title: 'Certification',
      description: 'Earn a certified credential in AI & Robotics fundamentals, verified for high school profiles.',
      icon: GraduationCap,
    }
  ];

  return (
    <section id="about" className="py-28 bg-transparent relative overflow-hidden">
      
      {/* Background Dots Overlay */}
      <div className="absolute inset-0 dots-overlay opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Why Choose Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white"
          >
            Crafting the Next Generation of <br />
            <span className="gradient-text-green-lime">Tech Innovators</span>
          </motion.h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <GlowCard key={card.title} delay={idx * 0.1}>
                <div className="w-11 h-11 rounded-xl bg-white/[0.03] flex items-center justify-center mb-6 border border-white/10 group-hover:border-white/20 transition-all duration-300">
                  <Icon className="w-5 h-5 text-white stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">{card.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">{card.description}</p>
              </GlowCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
