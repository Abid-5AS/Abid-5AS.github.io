import React from 'react';
import { GraduationCap, Languages } from 'lucide-react';
import {
  CAPABILITIES,
  EDUCATION,
  LANGUAGES,
  PROFILE,
} from '../../data/portfolio';

export const ProfileExperienceSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl pointer-events-auto space-y-10">
        {/* Top Row: Dark-Studio Portrait + About */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-3xl glass-panel bg-[#101412]/84 p-5 sm:p-6 backdrop-blur-md flex flex-col justify-between gap-4">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1210] aspect-[4/5]">
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <div className="px-1">
              <div className="text-base font-semibold text-sand">
                {PROFILE.name}
              </div>
              <div className="mt-0.5 font-mono text-xs text-sage-soft">
                {PROFILE.role}
              </div>
              <div className="mt-1 font-mono text-[11px] text-stone">
                {PROFILE.location}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl glass-panel bg-[#101412]/84 p-6 sm:p-8 backdrop-blur-md flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-sage-soft">
                03 // About
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-sand">
                About
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-stone">
                {PROFILE.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {[
                'Full-Time SWE (Dhaka / Remote)',
                'Selected Client Work',
                'Ethical / Halal Teams',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[11px] text-emerald-200/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Restrained 4-Column Capabilities Grid */}
        <div className="rounded-3xl glass-panel bg-[#101412]/84 p-6 sm:p-7 backdrop-blur-md">
          <div className="font-mono text-xs uppercase tracking-widest text-sage-soft mb-5">
            Capabilities &amp; Tech Stack
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="rounded-2xl border border-white/[0.08] bg-black/20 p-4"
              >
                <div className="font-mono text-[11px] text-amber-300/90">
                  {cap.index}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-sand">
                  {cap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {cap.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education (IUT) + Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-3xl glass-panel bg-[#101412]/84 p-6 sm:p-7 backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sage-soft mb-4">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <div className="divide-y divide-white/[0.07]">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                >
                  <div>
                    <div className="text-sm font-semibold text-sand">
                      {edu.degree}
                    </div>
                    <div className="text-xs text-stone">
                      {edu.institution}
                      {edu.note ? ` · ${edu.note}` : ''}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-sage-soft whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl glass-panel bg-[#101412]/84 p-6 sm:p-7 backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sage-soft mb-4">
                <Languages className="h-4 w-4" />
                <span>Languages</span>
              </div>
              <div className="space-y-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/20 px-3.5 py-2.5"
                  >
                    <span className="text-sm font-medium text-sand">
                      {lang.name}
                    </span>
                    <span className="font-mono text-xs text-stone">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
