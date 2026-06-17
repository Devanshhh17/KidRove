import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Laptop, Rocket } from 'lucide-react';

export const Timeline: React.FC = () => {
  const steps = [
    {
      week: 'Week 1',
      title: 'Introduction to AI',
      desc: 'Understand the core concepts of artificial intelligence. Play with neural network visualizers and train custom machine learning models using image and speech recognitions.',
      details: ['AI vs. Humans overview', 'Introduction to Machine Learning', 'Image & voice classification models'],
      icon: Cpu,
    },
    {
      week: 'Week 2',
      title: 'Programming Fundamentals',
      desc: 'Learn logic flow and code creation. We teach students variables, condition branches, looping, and functions using drag-and-drop block interfaces plus basic code blocks.',
      details: ['Variables & Data logic', 'Conditional loops (If-Else)', 'Visual block programming interface'],
      icon: Terminal,
    },
    {
      week: 'Week 3',
      title: 'Robotics Projects',
      desc: 'Get hands-on with robotics microcontrollers! Learn to read sensor data, control actuator speed, assemble circuits, and write scripts that react to the physical environment.',
      details: ['Microcontrollers & Breadboards', 'Ultrasonic sensors & Motor control', 'Assembling chassis structures'],
      icon: Laptop,
    },
    {
      week: 'Week 4',
      title: 'Final AI Project',
      desc: 'Assemble the final project! Students integrate their Week 2 code with Week 3 robotics hardware to build a smart obstacle-avoidance robot that makes custom pathing decisions.',
      details: ['Sensor-code integration', 'Testing, debugging & refining parameters', 'Grand project demonstrations'],
      icon: Rocket,
    },
  ];

  return (
    <section className="py-28 bg-transparent relative overflow-hidden">
      
      {/* Background radial sheath */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-3xl z-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Curriculum
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            A Journey of <span className="gradient-text-green-lime">4 Weeks</span>
          </motion.h2>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          
          {/* Vertical silver line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-white/20 via-white/10 to-transparent -translate-x-1/2 pointer-events-none" />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;
              
              return (
                <div key={step.week} className="flex flex-col md:flex-row items-stretch relative">
                  
                  {/* Left panel */}
                  <div className={`w-full md:w-1/2 flex justify-start md:justify-end px-8 relative ${
                    isEven ? 'md:order-1' : 'md:order-3 md:invisible h-0 md:h-auto overflow-hidden'
                  }`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="glass-panel p-6 rounded-2xl border border-white/10 w-full text-left"
                      >
                        <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-widest bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
                          {step.week}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-5 mb-3">{step.title}</h3>
                        <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-4 font-light">{step.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.details.map((detail, dIdx) => (
                            <span key={dIdx} className="text-[10px] bg-white/[0.02] text-zinc-400 px-2 py-0.5 rounded border border-white/5 font-light">
                              {detail}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Center Node dot */}
                  <div className="absolute left-4 md:left-1/2 top-4 -translate-x-1/2 z-20 flex items-center justify-center md:order-2">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-9 h-9 rounded-full bg-zinc-950 border border-white/20 flex items-center justify-center cursor-pointer shadow-sm hover:border-white/55 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-white stroke-[1.5]" />
                    </motion.div>
                  </div>

                  {/* Right panel */}
                  <div className={`w-full md:w-1/2 flex justify-start px-8 relative ${
                    !isEven ? 'md:order-3' : 'md:order-1 md:invisible h-0 md:h-auto overflow-hidden'
                  }`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="glass-panel p-6 rounded-2xl border border-white/10 w-full text-left"
                      >
                        <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-widest bg-white/[0.04] px-3 py-1 rounded-full border border-white/10">
                          {step.week}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-5 mb-3">{step.title}</h3>
                        <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-4 font-light">{step.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.details.map((detail, dIdx) => (
                            <span key={dIdx} className="text-[10px] bg-white/[0.02] text-zinc-400 px-2 py-0.5 rounded border border-white/5 font-light">
                              {detail}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Timeline;
