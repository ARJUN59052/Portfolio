import React from 'react';
import { Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#031022]/85 border-t border-white/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm font-medium text-white">
          &copy; 2026 Arjun GS. Built with React &amp; TypeScript.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg text-slate-100 hover:text-sky-300 hover:bg-white/10 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg text-slate-100 hover:text-sky-300 hover:bg-white/10 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="p-2 rounded-lg text-slate-100 hover:text-sky-300 hover:bg-white/10 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
