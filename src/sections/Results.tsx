import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: TrendingUp,
    value: 5.2,
    suffix: 'x',
    label: 'Average ROAS',
    description: 'Return on ad spend across campaigns',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Users,
    value: 4622,
    suffix: '+',
    label: 'Audience Reached',
    description: 'Targeted reach through paid advertising',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: DollarSign,
    value: 12,
    suffix: 'K+',
    label: 'Ad Spend Managed',
    description: 'Client budgets managed successfully',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Target,
    value: 3678,
    suffix: '',
    label: 'Conversions Driven',
    description: 'Sales and leads generated',
    color: 'from-orange-500 to-amber-500',
  },
];

const caseStudies = [
  {
    client: 'EcoGear Outdoors',
    date: 'Nov 2025',
    category: 'Outdoor Gear & Apparel',
    result: 'Generated 3,678 conversions with $12,480 ad spend at $3.39 per conversion, achieving 5.2x ROAS.',
  },
  {
    client: 'Local Education Brand',
    date: 'Dec 2025',
    category: 'EdTech',
    result: '69 messaging conversations started, 5,708 views, 4,622 reach with just ₦6,347 spent over 4 days.',
  },
  {
    client: 'E-commerce Shopify Client',
    date: 'Jan 2026',
    category: 'Fashion & Lifestyle',
    result: 'Set up complete Shopify store on everyeye.shop, optimized SEO, and drove first 200 organic sales.',
  },
  {
    client: 'Coaching Academy',
    date: 'Feb 2026',
    category: 'Online Education',
    result: 'Built full learning platform, increased student enrollment by 150% through targeted social media campaigns.',
  },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const counter = counterRef.current;
    if (!counter || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            const duration = 2000;
            const startTime = performance.now();
            const startValue = 0;
            const endValue = value;

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);

              // Easing function (easeOutExpo)
              const easeOutExpo = 1 - Math.pow(2, -10 * progress);
              const currentValue = startValue + (endValue - startValue) * easeOutExpo;

              setCount(currentValue);

              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(counter);

    return () => observer.disconnect();
  }, [value]);

  const displayValue = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={counterRef}>
      {displayValue}
      {suffix}
    </span>
  );
};

const Results = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const casesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const statsEl = statsRef.current;
    const casesEl = casesRef.current;

    if (!section || !title || !statsEl || !casesEl) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats cards animation
      const statCards = statsEl.querySelectorAll('.stat-card');
      gsap.fromTo(
        statCards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsEl,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Case studies animation
      const caseCards = casesEl.querySelectorAll('.case-card');
      gsap.fromTo(
        caseCards,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: casesEl,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
            Impact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-gradient">Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real numbers from real campaigns. Every metric represents a business 
            that achieved growth through strategic digital solutions.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="stat-card group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-white/10 transition-all duration-300"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Value */}
                <p className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>

                {/* Label */}
                <p className="text-white font-medium mb-1">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.description}</p>

                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />
              </div>
            );
          })}
        </div>

        {/* Case Studies */}
        <div ref={casesRef}>
          <h3 className="text-2xl font-bold text-white mb-6">Case Studies</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {caseStudies.map((study) => (
              <div
                key={study.client}
                className="case-card p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-white font-semibold">{study.client}</h4>
                    <p className="text-sm text-muted-foreground">{study.category}</p>
                  </div>
                  <span className="text-xs text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
                    {study.date}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{study.result}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
