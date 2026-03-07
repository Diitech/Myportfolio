import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Bot,
  ShoppingBag,
  TrendingUp,
  Search,
  Globe,
  BarChart3,
  Building2,
  Hotel,
  Plane,
  Calculator,
  Database,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    icon: Code2,
    title: 'Web Development',
    skills: ['React.js', 'HTML/CSS/JS', 'API Integration', 'Debugging', 'Responsive Design'],
    color: 'from-blue-500 to-cyan-400',
    glowColor: 'shadow-blue-500/30',
  },
  {
    icon: Bot,
    title: 'AI & Automation',
    skills: ['Business AI Automation', 'AI Agent Building', 'Process Optimization', 'Chatbots & Workflows'],
    color: 'from-purple-500 to-pink-400',
    glowColor: 'shadow-purple-500/30',
  },
  {
    icon: ShoppingBag,
    title: 'Shopify & E-commerce',
    skills: ['Shopify Store Setup', 'Product Listing', 'Sales Funnels', 'everyeye.shop'],
    color: 'from-green-500 to-emerald-400',
    glowColor: 'shadow-green-500/30',
  },
  {
    icon: Building2,
    title: 'Property Management',
    skills: ['Short-Term Rentals', 'Property Listing', 'Guest Relations', 'Revenue Optimization'],
    color: 'from-amber-500 to-orange-400',
    glowColor: 'shadow-amber-500/30',
  },
  {
    icon: Hotel,
    title: 'Booking.com & Airbnb',
    skills: ['Host Management', 'Listing Optimization', 'Review Management', 'Superhost Status'],
    color: 'from-rose-500 to-red-400',
    glowColor: 'shadow-rose-500/30',
  },
  {
    icon: Plane,
    title: 'Import & Export',
    skills: ['Customs Documentation', 'Supplier Sourcing', 'Shipping Logistics', 'Trade Compliance'],
    color: 'from-indigo-500 to-violet-400',
    glowColor: 'shadow-indigo-500/30',
  },
  {
    icon: Calculator,
    title: 'QuickBooks & Accounting',
    skills: ['Transaction Management', 'Financial Reporting', 'Expense Tracking', 'Tax Preparation'],
    color: 'from-teal-500 to-cyan-400',
    glowColor: 'shadow-teal-500/30',
  },
  {
    icon: Database,
    title: 'Database Management',
    skills: ['Property Database', 'Guest Records', 'Booking Systems', 'Data Analytics'],
    color: 'from-yellow-500 to-amber-400',
    glowColor: 'shadow-yellow-500/30',
  },
  {
    icon: TrendingUp,
    title: 'Social Media & Growth',
    skills: ['Social Media Management', 'Content Strategy', 'Audience Growth', 'Paid Ads'],
    color: 'from-orange-500 to-amber-400',
    glowColor: 'shadow-orange-500/30',
  },
  {
    icon: Search,
    title: 'SEO & Sales',
    skills: ['SEO Optimization', 'Sales Strategy', 'Lead Generation', 'Conversion Optimization'],
    color: 'from-red-500 to-rose-400',
    glowColor: 'shadow-red-500/30',
  },
  {
    icon: Globe,
    title: 'Global Trade',
    skills: ['International Trade', 'Supplier Management', 'Shipping Coordination', 'Compliance'],
    color: 'from-cyan-500 to-blue-400',
    glowColor: 'shadow-cyan-500/30',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    skills: ['Campaign Analytics', 'ROAS Optimization', 'Data-Driven Decisions', 'Growth Metrics'],
    color: 'from-emerald-500 to-green-400',
    glowColor: 'shadow-emerald-500/30',
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
      const cardElements = cards.querySelectorAll('.skill-card');
      gsap.fromTo(
        cardElements,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: {
            each: 0.08,
            from: 'random',
          },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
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
      id="skills"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
            Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of technical and business skills to help your brand 
            thrive in the digital landscape and hospitality industry.
          </p>
        </div>

        {/* Skills Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={category.title}
                className="skill-card relative group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`relative h-full p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 ${
                    isHovered ? `shadow-lg ${category.glowColor} scale-[1.02]` : ''
                  }`}
                >
                  {/* Gradient Border on Hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <ul className="space-y-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color}`}
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Glow */}
                  <div
                    className={`absolute -inset-px rounded-2xl bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 -z-10`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
