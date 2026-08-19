import React from 'react';
import { Compass, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#e5e7eb] dark:border-[#30363d] bg-[#f8f9fa] dark:bg-[#0d1117] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#3525cd] flex items-center justify-center text-white shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-bold text-[18px] text-[#191c1d] dark:text-white tracking-[-0.01em]">
                InterviewPilot
              </span>
            </div>
            <p className="text-[14px] text-[#464555] dark:text-[#8b949e] max-w-sm leading-relaxed">
              Professional interview practice platform for software engineers, product managers, and technology candidates.
            </p>
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#464555] dark:text-[#8b949e]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>All Systems Operational</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#464555] dark:text-[#8b949e]">
              <li><a href="#features" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Mock Interviews</a></li>
              <li><a href="#features" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">STAR Framework Analysis</a></li>
              <li><a href="#features" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Resume ATS Matcher</a></li>
              <li><a href="#pricing" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Plans & Pricing</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#464555] dark:text-[#8b949e]">
              <li><a href="#faq" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">System Design Practice</a></li>
              <li><a href="#faq" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Behavioral Interview Questions</a></li>
              <li><a href="#faq" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Company Prep Guides</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-[12px] font-bold text-[#191c1d] dark:text-white uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#464555] dark:text-[#8b949e]">
              <li><a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors">Security Overview</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#e5e7eb] dark:border-[#30363d] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#596374] dark:text-[#8b949e]">
          <p>© {new Date().getFullYear()} InterviewPilot, Inc. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors p-1" aria-label="GitHub"><Github className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors p-1" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#3525cd] dark:hover:text-[#c3c0ff] transition-colors p-1" aria-label="LinkedIn"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

