import React from 'react';
import { Cpu, Mail, Phone, MapPin, Github, Linkedin, MessageSquareCode } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#" className="flex items-center gap-2.5 group mb-6">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center shadow-sm group-hover:border-white/20 transition-all duration-300">
                <Cpu className="w-4 h-4 text-white stroke-[1.5]" />
              </div>
              <span className="font-semibold text-lg tracking-wider text-white">
                KID<span className="text-zinc-400 font-light">ROVE</span>
              </span>
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm font-light">
              We merge tactile electronics assembly with modern visual code layers to transform children into active engineering creators.
            </p>
            
            {/* Socials */}
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 hover:text-white flex items-center justify-center transition-all duration-300">
                <MessageSquareCode className="w-4 h-4 text-zinc-400 hover:text-white stroke-[1.5]" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 hover:text-white flex items-center justify-center transition-all duration-300">
                <Linkedin className="w-4 h-4 text-zinc-400 hover:text-white stroke-[1.5]" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 hover:text-white flex items-center justify-center transition-all duration-300">
                <Github className="w-4 h-4 text-zinc-400 hover:text-white stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6">Sitemap</h4>
            <ul className="space-y-3 font-light">
              <li>
                <a href="#workshops" className="text-zinc-400 hover:text-white text-sm transition-colors duration-300">
                  Workshops
                </a>
              </li>
              <li>
                <a href="#courses" className="text-zinc-400 hover:text-white text-sm transition-colors duration-300">
                  Outcomes
                </a>
              </li>
              <li>
                <a href="#about" className="text-zinc-400 hover:text-white text-sm transition-colors duration-300">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#enroll" className="text-zinc-400 hover:text-white text-sm transition-colors duration-300">
                  Register Form
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contacts */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-zinc-400 font-light">
              <li className="flex gap-3 items-start">
                <Mail className="w-4.5 h-4.5 text-zinc-300 shrink-0 mt-0.5 stroke-[1.5]" />
                <span>admissions@kidrove-workshop.com</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="w-4.5 h-4.5 text-zinc-300 shrink-0 mt-0.5 stroke-[1.5]" />
                <span>+91 98765 43210 (Mon-Sat, 9AM - 6PM)</span>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="w-4.5 h-4.5 text-zinc-300 shrink-0 mt-0.5 stroke-[1.5]" />
                <span>Vasant Kunj, Sector B, New Delhi, India - 110070</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-medium">
          <p>© {currentYear} Kidrove AI Summer camp. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
