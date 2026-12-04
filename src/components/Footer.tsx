import React from 'react';
import Link from 'next/link';
import { profileData } from '@/data/profile';
import { Terminal, Github, Linkedin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="section-cv bg-brand-bg border-t border-brand-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-brand-border/60">
          {/* Brand Info */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-brand-surface border border-brand-teal/30 flex items-center justify-center text-brand-teal group-hover:border-brand-teal transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="font-heading font-bold text-base text-brand-text group-hover:text-brand-teal transition-colors">
                {profileData.name}
              </div>
              <div className="text-xs font-mono text-brand-muted">
                {profileData.heroTitle} • Nairobi, Kenya
              </div>
            </div>
          </Link>

          {/* Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-brand-muted">
            <Link href="/#about" className="hover:text-brand-teal transition-colors">About</Link>
            <Link href="/#skills" className="hover:text-brand-teal transition-colors">Skills</Link>
            <Link href="/#projects" className="hover:text-brand-teal transition-colors">Projects</Link>
            <Link href="/#services" className="hover:text-brand-teal transition-colors">Services</Link>
            <Link href="/#contact" className="hover:text-brand-teal transition-colors">Contact</Link>
          </nav>

          {/* Back to top */}
          <a
            href="#"
            className="flex items-center gap-2 text-xs font-mono text-brand-muted hover:text-brand-teal p-2 rounded-xl bg-brand-surface border border-brand-border transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <div>
            © {new Date().getFullYear()} Callistus Ngeywa. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-teal transition-colors flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-teal transition-colors flex items-center gap-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profileData.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-violet transition-colors font-bold"
            >
              Behance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
