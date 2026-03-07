import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone, Check, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const whatsappTestimonials = [
  {
    id: 1,
    name: 'Emmanuel O.',
    avatar: 'EO',
    avatarColor: 'bg-green-500',
    date: '2:34 PM',
    verified: true,
    message: "The apartment was exactly as described! Check-in was seamless and Joy was very responsive. Will definitely book again. 5 stars! ⭐⭐⭐⭐⭐",
    service: 'Short-Term Rental',
    image: '/proof-whatsapp-feedback-1.jpg',
  },
  {
    id: 2,
    name: 'Sarah K.',
    avatar: 'SK',
    avatarColor: 'bg-pink-500',
    date: 'Yesterday',
    verified: true,
    message: "Amazing host! The place was spotless, great location in Lekki, Joy provided excellent recommendations for restaurants. My go-to host in Lagos! 🏠✨",
    service: 'Airbnb Guest',
    image: '/proof-whatsapp-feedback-2.jpg',
  },
  {
    id: 3,
    name: 'David M.',
    avatar: 'DM',
    avatarColor: 'bg-blue-500',
    date: '11:45 AM',
    verified: true,
    message: "Joy handled my shipment from Guangzhou to Lagos perfectly. All documentation was in order, customs clearance was smooth. Saved me so much stress! Highly recommend her import services. 🚢📦",
    service: 'Import Client',
    image: '/proof-whatsapp-import.jpg',
  },
  {
    id: 4,
    name: 'Amaka J.',
    avatar: 'AJ',
    avatarColor: 'bg-purple-500',
    date: 'Yesterday',
    verified: true,
    message: "Best Airbnb host in Lagos! The apartment exceeded expectations, Joy thought of everything - from toiletries to local recommendations. Already booked my next stay! 💯",
    service: 'Airbnb Guest',
    image: '/proof-whatsapp-airbnb.jpg',
  },
  {
    id: 5,
    name: 'Tunde K.',
    avatar: 'TK',
    avatarColor: 'bg-orange-500',
    date: '3:22 PM',
    verified: true,
    message: "My Booking.com reservation was handled professionally. Joy communicated clearly throughout and the check-in process was flawless. The property was exactly as advertised. Will book again! 👍",
    service: 'Booking.com Guest',
    image: '/proof-whatsapp-booking.jpg',
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const chat = chatRef.current;

    if (!section || !title || !chat) return;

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

      // Chat interface animation
      gsap.fromTo(
        chat,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: chat,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % whatsappTestimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + whatsappTestimonials.length) % whatsappTestimonials.length);
  };

  const activeTestimonial = whatsappTestimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-green-400 text-sm font-medium tracking-wider uppercase mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-gradient">Feedback</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real WhatsApp conversations with clients. Authentic feedback from 
            guests, import clients, and business partners.
          </p>
        </div>

        {/* WhatsApp Chat Interface */}
        <div ref={chatRef} className="relative max-w-2xl mx-auto">
          {/* Phone Frame */}
          <div className="relative rounded-[3rem] border-8 border-gray-800 bg-gray-900 overflow-hidden shadow-2xl shadow-black/50">
            {/* Status Bar */}
            <div className="bg-[#1f2c34] px-6 py-2 flex items-center justify-between">
              <span className="text-white text-xs">9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-full bg-white/20" />
                <div className="w-4 h-4 rounded-full bg-white/20" />
              </div>
            </div>

            {/* Chat Header */}
            <div className="bg-[#1f2c34] px-4 py-3 flex items-center gap-3 border-b border-white/5">
              <button onClick={prevTestimonial} className="text-white/60 hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className={`w-10 h-10 rounded-full ${activeTestimonial.avatarColor} flex items-center justify-center`}>
                <span className="text-white font-semibold text-sm">{activeTestimonial.avatar}</span>
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-medium">{activeTestimonial.name}</h3>
                  {activeTestimonial.verified && (
                    <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                </div>
                <p className="text-green-400 text-xs">online</p>
              </div>

              <button onClick={nextTestimonial} className="text-white/60 hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Background */}
            <div 
              className="relative h-[500px] overflow-y-auto p-4"
              style={{
                background: 'linear-gradient(180deg, #0b141a 0%, #0b141a 100%)',
              }}
            >
              {/* WhatsApp Pattern Overlay */}
              <div 
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v100H0z' fill='none'/%3E%3Cpath d='M0 50h100M50 0v100' stroke='%23fff' stroke-width='0.5'/%3E%3C/svg%3E")`,
                }}
              />

              {/* Date */}
              <div className="flex justify-center mb-4">
                <span className="bg-[#1f2c34] text-gray-400 text-xs px-3 py-1 rounded-full">
                  Today
                </span>
              </div>

              {/* Message Bubble */}
              <div className="flex justify-start mb-4">
                <div className="max-w-[85%]">
                  <div 
                    className="relative bg-[#202c33] rounded-lg rounded-tl-none px-4 py-3"
                    style={{
                      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                    }}
                  >
                    {/* Message Tail */}
                    <div 
                      className="absolute -left-2 top-0 w-4 h-4 bg-[#202c33]"
                      style={{
                        clipPath: 'polygon(100% 0, 100% 100%, 0 0)',
                      }}
                    />
                    
                    <p className="text-white text-sm leading-relaxed mb-2">
                      {activeTestimonial.message}
                    </p>

                    {/* Screenshot Preview */}
                    <div 
                      onClick={() => setShowImageModal(activeTestimonial.image)}
                      className="mt-3 rounded-lg overflow-hidden cursor-pointer border border-white/10 hover:border-green-500/50 transition-colors"
                    >
                      <img 
                        src={activeTestimonial.image} 
                        alt="Screenshot"
                        className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-2 bg-[#1f2c34]">
                        <p className="text-xs text-gray-400">Screenshot</p>
                      </div>
                    </div>

                    {/* Time */}
                    <div className="flex justify-end items-center gap-1 mt-1">
                      <span className="text-gray-500 text-xs">{activeTestimonial.date}</span>
                      <div className="flex">
                        <Check className="w-3 h-3 text-blue-400" />
                        <Check className="w-3 h-3 text-blue-400 -ml-1.5" />
                      </div>
                    </div>
                  </div>

                  {/* Service Tag */}
                  <div className="mt-2">
                    <span className="inline-block bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">
                      {activeTestimonial.service}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {whatsappTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeIndex ? 'bg-green-500 w-6' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="bg-[#1f2c34] px-4 py-3 flex items-center gap-3">
              <div className="flex-grow bg-[#2a3942] rounded-full px-4 py-2 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-gray-500" />
                <span className="text-gray-500 text-sm">Type a message</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: '200+', label: '5-Star Reviews' },
            { value: '4.9', label: 'Average Rating' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-gradient mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
          onClick={() => setShowImageModal(null)}
        >
          <button
            onClick={() => setShowImageModal(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <span className="text-white text-2xl">&times;</span>
          </button>
          <img
            src={showImageModal}
            alt="Testimonial Screenshot"
            className="max-w-full max-h-[90vh] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Testimonials;
