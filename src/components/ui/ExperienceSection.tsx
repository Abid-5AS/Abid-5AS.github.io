import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-16 sm:py-22 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl pointer-events-auto">
        <div className="mb-7">
          <div className="font-mono text-xs uppercase tracking-widest text-sage-soft">
            01 // Industrial Experience
          </div>
          <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-sand">
            Software Engineering Internship
          </h2>
        </div>

        <div className="space-y-5">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.index}
              className="rounded-3xl glass-panel bg-[#101412]/84 p-6 sm:p-8 backdrop-blur-md"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-300/90">
                    <Briefcase className="h-3.5 w-3.5 text-sage-soft" />
                    <span>
                      {exp.index} · {exp.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-sand">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-sand/85">
                    {exp.organization} ·{' '}
                    <span className="text-stone">{exp.location}</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-stone/85">
                    Team: {exp.supervisor}
                  </p>
                </div>

                <span className="self-start rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs text-emerald-200 whitespace-nowrap">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-stone">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-stone"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
