import { siteConfig } from '../data/siteConfig.js';
import { skillGroups } from '../data/techStack.js';
import SkillIcon from './SkillIcon.jsx';

export default function Skills() {
  return (
    <section id="skills" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="section-label">03 / Skills</p>
          <h2 className="section-title">What I build with</h2>
          <p className="section-subtitle">{siteConfig.skillsIntro}</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-border bg-bg-card p-5 sm:p-6">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary-soft">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{group.note}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-white/90"
                  >
                    <SkillIcon skill={skill} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
