import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Users, Share2, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const aiAgents = [
  {
    icon: MessageSquare,
    title: 'Customer Support Bot',
    description: 'Automated WhatsApp & website chatbot handling 500+ daily customer inquiries with 95% resolution rate.',
    metric: '500+',
    metricLabel: 'queries/day',
    gradient: 'from-cyan-500 to-blue-500',
    borderGradient: 'border-cyan-500/30',
  },
  {
    icon: Users,
    title: 'Lead Generation Agent',
    description: 'AI-powered agent that qualifies leads, schedules calls, and nurtures prospects through automated funnels.',
    metric: '3x',
    metricLabel: 'conversion boost',
    gradient: 'from-purple-500 to-pink-500',
    borderGradient: 'border-purple-500/30',
  },
  {
    icon: Share2,
    title: 'Social Media Automation',
    description: 'Content scheduling, hashtag optimization, and engagement automation across Instagram, Facebook & TikTok.',
    metric: '200%',
    metricLabel: 'growth',
    gradient: 'from-green-500 to-emerald-500',
    borderGradient: 'border-green-500/30',
  },
  {
    icon: BarChart3,
    title: 'Sales Analytics Agent',
    description: 'Real-time sales tracking and reporting agent providing actionable insights for Shopify and e-commerce stores.',
    metric: '5.2x',
    metricLabel: 'ROAS achieved',
    gradient: 'from-orange-500 to-amber-500',
    borderGradient: 'border-orange-500/30',
  },
];

const AIAgents = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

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

      // Cards animation
      const cardElements = cards.querySelectorAll('.ai-card');
      gsap.fromTo(
        cardElements,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Holographic border rotation animation
      cardElements.forEach((card) => {
        const border = card.querySelector('.holographic-border');
        if (border) {
          gsap.to(border, {
            rotation: 360,
            duration: 8,
            repeat: -1,
            ease: 'none',
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai-agents"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
            AI Solutions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI Agents I've <span className="text-gradient">Built</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Custom AI automation solutions that drive real results for businesses. 
            From customer support to sales analytics.
          </p>
        </div>

        {/* AI Cards Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-6"
        >
          {aiAgents.map((agent) => {
            const Icon = agent.icon;

            return (
              <div
                key={agent.title}
                className="ai-card group relative"
              >
                {/* Holographic Border Effect */}
                <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
                  <div
                    className={`holographic-border absolute inset-0 bg-gradient-to-r ${agent.gradient} opacity-50`}
                    style={{
                      background: `conic-gradient(from 0deg, ${agent.gradient.includes('cyan') ? '#06b6d4, #3b82f6' : agent.gradient.includes('purple') ? '#a855f7, #ec4899' : agent.gradient.includes('green') ? '#22c55e, #10b981' : '#f97316, #f59e0b'}, ${agent.gradient.includes('cyan') ? '#06b6d4' : agent.gradient.includes('purple') ? '#a855f7' : agent.gradient.includes('green') ? '#22c55e' : '#f97316'})`,
                    }}
                  />
                </div>

                {/* Card Content */}
                <div className="relative h-full p-8 rounded-2xl bg-[#0d1117] border border-white/5 overflow-hidden">
                  {/* Background Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${agent.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />

                  <div className="relative flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-r ${agent.gradient} flex items-center justify-center`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Metric Badge */}
                      <div className="text-right">
                        <p className={`text-3xl font-bold bg-gradient-to-r ${agent.gradient} bg-clip-text text-transparent`}>
                          {agent.metric}
                        </p>
                        <p className="text-xs text-muted-foreground">{agent.metricLabel}</p>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {agent.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                      {agent.description}
                    </p>

                    {/* Bottom Glow */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${agent.gradient} opacity-50`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AIAgents;
