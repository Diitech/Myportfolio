import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import AIAgents from './sections/AIAgents';
import ProofGallery from './sections/ProofGallery';
import Results from './sections/Results';
import Testimonials from './sections/Testimonials';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize smooth scroll behavior
    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger after all components mount
      ScrollTrigger.refresh();
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <Navigation />
      
      <main className="relative">
        <Hero />
        <Intro />
        <Skills />
        <Projects />
        <AIAgents />
        <ProofGallery />
        <Results />
        <Testimonials />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;
