import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Award, Building2, Plane } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const workExperience = [
  {
    title: 'Property Manager & Host',
    company: 'Short-Term Rentals Lagos',
    period: 'Jan 2023 – Present',
    description: 'Managing 12+ properties on Booking.com and Airbnb. Achieved Superhost status with 4.9 rating. Handle guest relations, check-ins/outs, and revenue optimization.',
    type: 'work',
    icon: Building2,
    color: 'from-rose-500 to-red-500',
  },
  {
    title: 'Import & Export Consultant',
    company: 'Self-Employed',
    period: 'Mar 2022 – Present',
    description: 'Handled customs documentation, supplier sourcing from China, shipping logistics. Successfully cleared 50+ containers with 100% compliance rate.',
    type: 'work',
    icon: Plane,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Head Coach',
    company: 'Dmultichoice',
    period: 'Sep 2025 – Present',
    description: 'Leading coaching programs in web development, crypto trading, and international trade.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Administrative Services Assistant',
    company: 'The Flowealth Group',
    period: 'Jun 2025 – Present',
    description: 'Managing website content, property listings on Booking.com, and client communications.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Document Controller',
    company: 'Flowealth Academy',
    period: 'Jul 2024 – Dec 2025',
    description: 'Organized company documents, maintained filing systems, and ensured compliance.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Senior Procurement Engineer',
    company: 'Lovly Enterprises',
    period: 'Oct 2019 – Aug 2025',
    description: 'Sourced vendors, negotiated contracts, and managed procurement operations.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'CCTV Installation Technician',
    company: 'G-Technology Inc',
    period: 'Oct 2018 – Jan 2023',
    description: 'Installed and configured surveillance systems for commercial and residential clients.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Data Entry Specialist',
    company: 'Nigeria Gas Company',
    period: 'May 2020 – Oct 2021',
    description: 'Entered and verified large volumes of data with over 98% accuracy.',
    type: 'work',
    icon: Briefcase,
    color: 'from-blue-500 to-cyan-500',
  },
];

const education = [
  {
    title: 'Higher National Diploma, Computer Science',
    institution: 'Federal Polytechnic Auchi',
    period: '2022 – 2024',
    type: 'education',
  },
  {
    title: 'Ordinary National Diploma, Computer Science',
    institution: 'Auchi Polytechnic',
    period: '2017 – 2019',
    type: 'education',
  },
  {
    title: 'Senior Secondary Certificate, Science',
    institution: 'Okene Mixed Secondary School',
    period: '2010 – 2016',
    type: 'education',
  },
];

const certifications = [
  'Certificate in Export Management',
  'Certified Web Professional - Web Developer (CWP)',
  'National Youth Service Corps (NYSC)',
  'QuickBooks Certified ProAdvisor',
  'Airbnb Superhost',
  'Booking.com Preferred Partner',
];

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const timeline = timelineRef.current;
    const educationEl = educationRef.current;

    if (!section || !title || !timeline || !educationEl) return;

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

      // Timeline line animation
      const timelineLine = timeline.querySelector('.timeline-line');
      if (timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Timeline items animation
      const timelineItems = timeline.querySelectorAll('.timeline-item');
      timelineItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Education animation
      const eduItems = educationEl.querySelectorAll('.edu-item');
      gsap.fromTo(
        eduItems,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: educationEl,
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
      id="experience"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
            Background
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience & <span className="text-gradient">Education</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Work Experience Timeline */}
          <div ref={timelineRef}>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-blue-400" />
              </div>
              Work Experience
            </h3>

            <div className="relative">
              {/* Timeline Line */}
              <div className="timeline-line absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-purple-500 origin-top" />

              {/* Timeline Items */}
              <div className="space-y-6">
                {workExperience.map((job, index) => (
                    <div
                      key={`${job.company}-${index}`}
                      className="timeline-item relative pl-12"
                    >
                      {/* Timeline Dot */}
                      <div className={`absolute left-2 top-2 w-5 h-5 rounded-full bg-background border-2 flex items-center justify-center ${job.color ? `border-${job.color.split('-')[1]}-500` : 'border-blue-500'}`}>
                        <div className={`w-2 h-2 rounded-full ${job.color ? `bg-${job.color.split('-')[1]}-500` : 'bg-blue-500'}`} />
                      </div>

                      {/* Content Card */}
                      <div className="p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-colors">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
                            {job.period}
                          </span>
                          {job.title.includes('Property') && (
                            <span className="text-xs text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                              Superhost
                            </span>
                          )}
                          {job.title.includes('Import') && (
                            <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                              50+ Containers
                            </span>
                          )}
                        </div>
                        <h4 className="text-white font-semibold mb-1">{job.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{job.company}</p>
                        <p className="text-sm text-muted-foreground">{job.description}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div ref={educationRef}>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-purple-400" />
              </div>
              Education
            </h3>

            <div className="space-y-6 mb-12">
              {education.map((edu, index) => (
                <div
                  key={`${edu.institution}-${index}`}
                  className="edu-item p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                  <h4 className="text-white font-semibold mb-1">{edu.title}</h4>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-400" />
              </div>
              Certifications
            </h3>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="edu-item flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-white/[0.02]"
                >
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-muted-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
