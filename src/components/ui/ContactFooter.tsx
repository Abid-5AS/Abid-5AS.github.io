import React from 'react';
import { ArrowUp, FileText, Github, Globe, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export const ContactFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 py-20 sm:py-24 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <div className="glass-panel rounded-3xl bg-[#101412]/88 p-6 sm:p-10 backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-sage-soft">
                04 // Contact
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-sand">
                Open to SWE Roles &amp; Client Work
              </h2>
              <p className="mt-2 max-w-xl text-sm text-stone">
                Based in Sirajganj, Bangladesh — open to Dhaka, remote, and
                relocation. Looking for Junior/Associate Software Engineer roles
                (Mobile, Full-Stack, Applied AI) and selected freelance projects
                with ethical, halal-aligned teams—adaptable to any modern stack.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#08110c] hover:bg-emerald-300 transition-colors"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-sand hover:border-white/30 transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={PROFILE.cvUrl}
                download="Md_Abid_Shahriar_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs sm:text-sm text-sand hover:border-white/30 transition-colors"
              >
                <FileText className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10 pt-5 text-xs text-stone">
            <div className="flex items-center gap-2 font-mono">
              <Phone className="h-3.5 w-3.5 text-sage-soft" />
              <span>{PROFILE.phone}</span>
            </div>
            <div className="flex items-center gap-2 font-mono">
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <a
                href={`https://${PROFILE.domain}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-sand transition-colors"
              >
                {PROFILE.domain}
              </a>
            </div>
            <div className="sm:text-right">
              <a
                href="#desk"
                className="inline-flex items-center gap-1 font-mono text-sage-soft hover:text-sand transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-t border-white/[0.07] pt-4 font-mono text-[11px] text-stone/75">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <details className="group sm:text-right">
              <summary className="list-none cursor-pointer text-[11px] text-stone/60 hover:text-stone transition-colors select-none">
                3D Asset Credits (CC-BY 3.0)
              </summary>
              <p className="mt-1.5 max-w-xl text-[10px] leading-relaxed text-stone/60">
                Poly Pizza CC-BY 3.0: Alex Safayan (MacBook, Phone, Keyboard,
                PC) · Poly by Google (Camera, Plant, Mouse) · jeff cobesign
                (Desk) · involuntary tsetse (Lamp) · Zsky (Monitor) · Michael
                Fuchs (Mug)
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
};
