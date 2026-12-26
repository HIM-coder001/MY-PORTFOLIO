import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import ProjectShowcase from '../components/ProjectShowcase.jsx';
import Skills from '../components/Skills.jsx';
import HowIWork from '../components/HowIWork.jsx';
import ContactFooter from '../components/ContactFooter.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

export default function HomePage() {
  usePageMeta(
    'Joseph Maina | Full-Stack Software Developer',
    'Joseph Maina — full-stack software developer in Eldoret, Kenya, building web apps with React, Node.js, APIs, and practical product features.'
  );

  return (
    <>
      <main id="main-content" tabIndex={-1} className="w-full max-w-[1200px] px-5 pt-24">
        <Hero />
        <About />
        <ProjectShowcase />
        <Skills />
        <HowIWork />
      </main>
      <ContactFooter />
    </>
  );
}