import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { evidenceSkills, otherSkillGroups } from '../data/techStack.js';
import { siteConfig } from '../data/siteConfig.js';
import SkillIcon from './SkillIcon.jsx';

const rows = evidenceSkills
  .map((skill) => ({
    skill,
    usedIn: projects.filter((project) => project.stack.includes(skill)),
  }))
  .sort((a, b) => b.usedIn.length - a.usedIn.length);

export default function Skills() {
  return (
    <section id="skills" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="section-label">03 / Skills</p>
          <h2 className="section-title">What I build with</h2>
          <p className="section-subtitle">{siteConfig.skillsIntro}</p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-bg-card">
          <table className="hidden w-full border-collapse md:table">
            <caption className="sr-only">Tools and the projects whose stack uses them</caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="px-6 py-4 text-left font-mono text-[11px] font-medium uppercase tracking-wider text-muted"
                >
                  Skill
                </th>
                {projects.map((project) => (
                  <th
                    key={project.id}
                    scope="col"
                    className="w-[96px] px-2 py-4 text-center align-bottom font-mono text-[11px] font-medium uppercase leading-snug tracking-wider text-muted lg:w-[112px]"
                  >
                    <Link to={`/projects/${project.id}`} className="transition-colors hover:text-white">
                      {project.title}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ skill, usedIn }) => (
                <tr key={skill} className="border-t border-white/10 transition-colors hover:bg-white/[0.03]">
                  <th scope="row" className="px-6 py-3 text-left text-sm font-medium text-white">
                    <span className="inline-flex items-center gap-2.5">
                      <SkillIcon skill={skill} className="h-5 w-5 shrink-0" />
                      {skill}
                    </span>
                  </th>
                  {projects.map((project) => {
                    const uses = usedIn.includes(project);
                    return (
                      <td key={project.id} className="px-2 py-3 text-center align-middle">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${uses ? 'bg-primary-soft' : 'bg-white/10'}`}
                          aria-hidden="true"
                        />
                        <span className="sr-only">{uses ? 'Used' : 'Not used'}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="md:hidden">
            {rows.map(({ skill, usedIn }, index) => (
              <li key={skill} className={index > 0 ? 'border-t border-white/10 px-5 py-3.5' : 'px-5 py-3.5'}>
                <p className="flex items-center gap-2.5 text-sm font-medium text-white">
                  <SkillIcon skill={skill} className="h-5 w-5 shrink-0" />
                  {skill}
                </p>
                <p className="mt-1 pl-[30px] text-xs leading-relaxed text-muted">
                  {usedIn.length === projects.length
                    ? `All ${projects.length} projects`
                    : usedIn.map((project) => project.title).join(', ')}
                </p>
              </li>
            ))}
          </ul>

          {otherSkillGroups.map((group) => (
            <div key={group.title} className="border-t border-white/10 px-5 py-5 sm:px-6 sm:py-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                <h3
                  className={`w-48 shrink-0 font-mono text-xs font-medium uppercase tracking-[0.18em] ${
                    group.quiet ? 'text-muted' : 'text-primary-soft'
                  }`}
                >
                  {group.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted">{group.note}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className={`inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium ${
                      group.quiet ? 'text-white/70' : 'text-white/90'
                    }`}
                  >
                    <SkillIcon skill={skill} className="h-4 w-4 shrink-0" />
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
