import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ZoomIn, Building2, MessageSquare, Calculator, Plane, Hotel } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const proofCategories = [
  {
    id: 'property',
    title: 'Property Management',
    icon: Building2,
    description: 'Database & booking management systems',
    images: [
      { src: '/proof-property-dashboard.jpg', caption: 'Property Management Dashboard - 12+ Active Listings' },
      { src: '/proof-checkin.jpg', caption: 'Digital Check-in System with QR Code' },
      { src: '/proof-checkout.jpg', caption: 'Automated Check-out Confirmation' },
    ],
  },
  {
    id: 'platforms',
    title: 'Booking Platforms',
    icon: Hotel,
    description: 'Airbnb & Booking.com host performance',
    images: [
      { src: '/proof-bookingcom.jpg', caption: 'Booking.com Host Dashboard - 4.8 Rating, 127 Reviews' },
      { src: '/proof-airbnb.jpg', caption: 'Airbnb Superhost Dashboard - 4.9 Rating, ₦2.4M Monthly' },
    ],
  },
  {
    id: 'accounting',
    title: 'Financial Management',
    icon: Calculator,
    description: 'QuickBooks transaction history & reporting',
    images: [
      { src: '/proof-quickbooks.jpg', caption: 'QuickBooks - Rental Income Tracking & Expense Management' },
    ],
  },
  {
    id: 'import',
    title: 'Import & Export',
    icon: Plane,
    description: 'Customs documentation & shipping logistics',
    images: [
      { src: '/proof-import-export.jpg', caption: 'Shipping Manifest & Customs Declaration - Container CONT-7892341' },
    ],
  },
  {
    id: 'feedback',
    title: 'Client Feedback',
    icon: MessageSquare,
    description: 'Real WhatsApp testimonials from clients',
    images: [
      { src: '/proof-whatsapp-feedback-1.jpg', caption: 'Guest Review - Emmanuel O.' },
      { src: '/proof-whatsapp-feedback-2.jpg', caption: 'Airbnb Guest Review - Sarah K.' },
      { src: '/proof-whatsapp-import.jpg', caption: 'Import Client Review - David M.' },
      { src: '/proof-whatsapp-airbnb.jpg', caption: 'Airbnb Guest Review - Amaka J.' },
      { src: '/proof-whatsapp-booking.jpg', caption: 'Booking.com Guest Review - Tunde K.' },
    ],
  },
];

const ProofGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState('property');

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const categories = categoriesRef.current;

    if (!section || !title || !categories) return;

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

      // Categories animation
      const categoryCards = categories.querySelectorAll('.category-card');
      gsap.fromTo(
        categoryCards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: categories,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const activeCatData = proofCategories.find((c) => c.id === activeCategory);

  return (
    <section
      ref={sectionRef}
      id="proof"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
            Proof & Documentation
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Authentic <span className="text-gradient">Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real screenshots, real dashboards, real client feedback. 
            Every piece of evidence shows the quality of work delivered.
          </p>
        </div>

        {/* Category Tabs */}
        <div ref={categoriesRef} className="flex flex-wrap justify-center gap-3 mb-12">
          {proofCategories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`category-card flex items-center gap-2 px-5 py-3 rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'bg-blue-500/20 border-blue-500/50 text-white'
                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Content */}
        {activeCatData && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <activeCatData.icon className="w-6 h-6 text-blue-400" />
              <div>
                <h3 className="text-xl font-semibold text-white">{activeCatData.title}</h3>
                <p className="text-sm text-muted-foreground">{activeCatData.description}</p>
              </div>
            </div>

            <div className={`grid gap-6 ${
              activeCatData.images.length === 1
                ? 'grid-cols-1 max-w-4xl mx-auto'
                : activeCatData.images.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}>
              {activeCatData.images.map((image, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-white text-sm">{image.caption}</p>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <ZoomIn className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Caption always visible on mobile */}
                  <div className="md:hidden p-3 border-t border-white/5">
                    <p className="text-muted-foreground text-xs">{image.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '12+', label: 'Properties Managed' },
            { value: '4.9', label: 'Average Rating' },
            { value: '200+', label: 'Guest Reviews' },
            { value: '50+', label: 'Containers Cleared' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl border border-white/5 bg-white/[0.02]"
            >
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-xl"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.caption}
              className="w-full rounded-2xl border border-white/10"
            />
            <p className="text-center text-white mt-4">{selectedImage.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProofGallery;
