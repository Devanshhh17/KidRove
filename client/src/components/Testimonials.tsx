import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { GlowCard } from './GlowCard';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Priya Sharma',
      relation: 'Parent of Riya (Age 10)',
      review: 'My daughter constructed an obstacle-avoiding robot in week 4! The instructors were extremely patient and explained complex programming variables using simple puzzles. Riya looks forward to coding now.',
      rating: 5,
      initials: 'PS',
    },
    {
      name: 'Rajesh Patel',
      relation: 'Parent of Aarav (Age 12)',
      review: 'Aarav spent all his time playing games. This workshop channeled that interest into creation. He designed his own smart sensor loop! The curriculum is practical and highly engaging.',
      rating: 5,
      initials: 'RP',
    },
    {
      name: 'Sangeetha Nair',
      relation: 'Parent of Kabir (Age 11)',
      review: 'Amazing value for money. The combo of live Zoom sessions, hardware kits support, and the certificate is excellent. The Kidrove-style interactive platform kept Kabir glued and motivated.',
      rating: 5,
      initials: 'SN',
    }
  ];

  return (
    <section className="py-28 bg-transparent relative overflow-hidden">
      
      {/* Background Dots Overlay */}
      <div className="absolute inset-0 dots-overlay opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            What Parents <span className="gradient-text-green-lime">Are Saying</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <GlowCard key={rev.name} delay={idx * 0.1} className="flex flex-col justify-between h-full">
              <div>
                
                {/* Star rating & quote */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-1 text-white">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-white stroke-none" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/5 stroke-[1]" />
                </div>

                {/* Review Text */}
                <p className="text-zinc-300 text-sm leading-relaxed mb-8 italic font-light">
                  "{rev.review}"
                </p>

              </div>

              {/* Profile card footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs border bg-white/[0.04] text-white border-white/10">
                  {rev.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xs tracking-wide">{rev.name}</h4>
                  <p className="text-[10px] text-zinc-500 font-semibold">{rev.relation}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
