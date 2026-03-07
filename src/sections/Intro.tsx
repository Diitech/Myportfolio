import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Building2, Plane, Calculator, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const line = lineRef.current;

    if (!section || !content || !image) return;

    const ctx = gsap.context(() => {
      // Content reveal animation
      gsap.fromTo(
        content.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image reveal animation
      gsap.fromTo(
        image,
        { x: -80, opacity: 0, scale: 0.9 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // SVG line draw animation
      if (line) {
        const length = line.getTotalLength();
        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div ref={imageRef} className="relative">
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-blue-500/20 rounded-3xl" />
              <div className="absolute -inset-8 border border-cyan-500/10 rounded-3xl" />

              {/* Image */}
              <div className="relative h-full rounded-2xl overflow-hidden">
                <img
                  src="/joy-portrait-new.png"
                  alt="Joy Lucky"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge - Superhost */}
              <div className="absolute -bottom-6 -right-6 glass-card p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-500 to-red-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Airbnb</p>
                    <p className="text-white font-medium">Superhost</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge - Properties */}
              <div className="absolute -top-6 -left-6 glass-card p-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Properties</p>
                    <p className="text-white font-medium">12+ Managed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SVG Connector Line */}
            <svg
              className="absolute top-1/2 -right-16 w-32 h-32 hidden lg:block"
              viewBox="0 0 100 100"
              fill="none"
            >
              <path
                ref={lineRef}
                d="M0 50 Q 50 50, 100 20"
                stroke="url(#gradient)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="space-y-8">
            <div>
              <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
                About Me
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Building Digital
                <span className="text-gradient block">Excellence</span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I help businesses grow smarter using cutting-edge web development, AI automation, 
              property management, and international trade solutions. As an Airbnb Superhost with 
              12+ properties and a certified QuickBooks ProAdvisor, I bring a unique blend of 
              technical expertise and hospitality management experience.
            </p>

            {/* Specializations */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Building2 className="w-5 h-5 text-rose-400" />
                <span className="text-sm text-white">Property Management</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Plane className="w-5 h-5 text-indigo-400" />
                <span className="text-sm text-white">Import/Export</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Calculator className="w-5 h-5 text-teal-400" />
                <span className="text-sm text-white">QuickBooks Pro</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-white">AI Automation</span>
              </div>
            </div>

            {/* Contact Info Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:joyoke06@gmail.com"
                className="flex items-center gap-3 p-4 glass-card hover:bg-white/10 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm text-white">joyoke06@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+2347085390372"
                className="flex items-center gap-3 p-4 glass-card hover:bg-white/10 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
                  <Phone className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm text-white">+234 708 539 0372</p>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 glass-card">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm text-white">Lagos, Nigeria</p>
                </div>
              </div>

              <a
                href="https://everyeye.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 glass-card hover:bg-white/10 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
                  <ExternalLink className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Store</p>
                  <p className="text-sm text-white">everyeye.shop</p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/joy-l-33583322a"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-blue-500/20 transition-colors group"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-blue-400 transition-colors" />
              </a>
              <a
                href="mailto:joyoke06@gmail.com"
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-cyan-500/20 transition-colors group"
              >
                <Mail className="w-5 h-5 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;
