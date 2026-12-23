import React from 'react';
import { scroller } from 'react-scroll';
import ProfileData from '../data/profile';
import ContactData from '../data/contact';
import Navlinks from '../data/navlinks';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (target: string) => {
    const el = document.getElementById(target);
    if (window.__lenis && el) {
      window.__lenis.scrollTo(el, { offset: -95, duration: 1.05 });
    } else {
      scroller.scrollTo(target, { smooth: true, duration: 700, offset: -95 });
    }
  };

  return (
    <footer className="bg-[#020B18]/85 text-white border-t border-white/15 pt-16 pb-10">
      <div className="wrap">
        {/* Top Multi-Column Editorial Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/15 text-left">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white m-0">
              {ProfileData.name}
            </h2>
            <p className="text-sm text-sky-200 leading-relaxed max-w-xs">
              Software &amp; Systems Engineer &amp; Freelance Developer. Building scalable web apps, real-time dashboards &amp; smart embedded systems.
            </p>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-200 mb-4">
              Explore
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[...Navlinks.primary, ...Navlinks.secondary].map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => scrollTo(item.link)}
                  className="text-left text-white/90 hover:text-sky-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </nav>

          {/* Direct Contact & Credentials */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-200 mb-4">
              Connect
            </p>
            <a
              href={`mailto:${ContactData.email}`}
              className="block text-sm text-white hover:text-sky-300 hover:underline underline-offset-4 break-all"
            >
              {ContactData.email}
            </a>
            <a
              href={`tel:${ContactData.phone.replace(/\s+/g, '')}`}
              className="block text-sm text-sky-200 hover:text-white transition-colors"
            >
              {ContactData.phone}
            </a>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-sky-200">
              {ContactData.links.map((l) => (
                <a
                  key={l.name}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {l.name}
                </a>
              ))}
              <a
                href={ProfileData.cv}
                download="Arjun_GS_CV.pdf"
                className="hover:text-white hover:underline underline-offset-4"
              >
                CV PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200">
          <p className="m-0">
            &copy; {currentYear} {ProfileData.name}. All rights reserved.
          </p>
          <p className="m-0 font-mono">{ContactData.address}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
