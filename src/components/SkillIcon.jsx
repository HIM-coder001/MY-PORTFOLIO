import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiTailwindcss,
  SiPrisma,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiPostman,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

export default function SkillIcon({ skill, className = 'h-6 w-6 shrink-0' }) {
  switch (skill) {
    case 'JavaScript':
      return <SiJavascript className={className} color="#F7DF1E" title="JavaScript" />;
    case 'TypeScript':
      return <SiTypescript className={className} color="#3178C6" title="TypeScript" />;
    case 'Node.js':
      return <SiNodedotjs className={className} color="#339933" title="Node.js" />;
    case 'Express':
      return <SiExpress className={className} color="#ffffff" title="Express" />;
    case 'React':
      return <SiReact className={className} color="#61DAFB" title="React" />;
    case 'Tailwind CSS':
      return <SiTailwindcss className={className} color="#06B6D4" title="Tailwind CSS" />;
    case 'Prisma':
      return <SiPrisma className={className} color="#ffffff" title="Prisma" />;
    case 'MySQL':
      return <SiMysql className={className} color="#4479A1" title="MySQL" />;
    case 'MongoDB':
      return <SiMongodb className={className} color="#47A248" title="MongoDB" />;
    case 'PostgreSQL':
      return <SiPostgresql className={className} color="#4169E1" title="PostgreSQL" />;
    case 'Redis':
      return <SiRedis className={className} color="#DC382D" title="Redis" />;
    case 'API Design':
      return <TbApi className={className} color="#8c80ff" title="API Design" />;
    case 'Python':
      return <SiPython className={className} color="#3776AB" title="Python" />;
    case 'Docker':
      return <SiDocker className={className} color="#2496ED" title="Docker" />;
    case 'Postman':
      return <SiPostman className={className} color="#FF6C37" title="Postman" />;
    case 'HTML5':
      return <SiHtml5 className={className} color="#E34F26" title="HTML5" />;
    case 'CSS3':
      return <SiCss className={className} color="#1572B6" title="CSS3" />;
    case 'Git':
      return <SiGit className={className} color="#F05032" title="Git" />;
    case 'GitHub':
      return <SiGithub className={className} color="#ffffff" title="GitHub" />;
    default:
      return (
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/20 text-xs font-bold text-primary"
          aria-hidden="true"
        >
          {skill.slice(0, 2)}
        </span>
      );
  }
}
