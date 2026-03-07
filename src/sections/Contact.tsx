import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Linkedin, ExternalLink, Send, ArrowUpRight, Sparkles, Bot, Zap, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;

    if (!section || !content || !form) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 50, opacity: 0 },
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

      gsap.fromTo(
        form,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Insert into Supabase database - removed unused 'data' variable
      const { error: supabaseError } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
        ]);

      if (supabaseError) {
        throw supabaseError;
      }

      // Success
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      // Reset submitted state after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);

    } catch (err) {
      console.error('Error saving message:', err);
      setError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Content */}
          <div ref={contentRef}>
            <p className="text-blue-400 text-sm font-medium tracking-wider uppercase mb-4">
              Get in Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ready to grow your business with automation, web development, property management, 
              or global trade? Let's discuss how I can help you achieve your goals.
            </p>

            {/* Automation Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                <Bot className="w-6 h-6 text-purple-400 mb-2" />
                <p className="text-white text-sm font-medium">AI Response</p>
                <p className="text-muted-foreground text-xs">Under 5 minutes</p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                <Zap className="w-6 h-6 text-blue-400 mb-2" />
                <p className="text-white text-sm font-medium">Quick Setup</p>
                <p className="text-muted-foreground text-xs">24-48 hours</p>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20">
                <Sparkles className="w-6 h-6 text-green-400 mb-2" />
                <p className="text-white text-sm font-medium">Quality Work</p>
                <p className="text-muted-foreground text-xs">100% Satisfaction</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              <a
                href="mailto:joyoke06@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-blue-600/30 transition-all">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-grow">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-white">joyoke06@gmail.com</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>

              <a
                href="tel:+2347085390372"
                className="group flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-cyan-600/30 transition-all">
                  <Phone className="w-5 h-5 text-cyan-400" />
                </div>
                <div className="flex-grow">
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="text-white">+234 708 539 0372</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-white">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/joy-l-33583322a"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-blue-400 transition-colors" />
              </a>
              <a
                href="https://x.com/techjoyboss"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-gray-500/30 hover:bg-gray-500/10 transition-all duration-300"
                aria-label="X (Twitter)"
              >
                <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-gray-400 transition-colors" />
              </a>
              <a
                href="https://www.facebook.com/deliamultichoice"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-blue-600/30 hover:bg-blue-600/10 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-blue-600 transition-colors" />
              </a>
              <a
                href="https://everyeye.shop"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:border-pink-500/30 hover:bg-pink-500/10 transition-all duration-300"
                aria-label="Website"
              >
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-pink-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden"
          >
            {/* Glow Effect */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />

            <div className="relative">
              <h3 className="text-xl font-semibold text-white mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                I'll get back to you within 24 hours
              </p>

              {/* Error Message */}
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500 focus:ring-blue-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={4}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-blue-500 focus:ring-blue-500/20 resize-none transition-all"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className={`w-full py-6 rounded-xl font-medium transition-all duration-500 ${
                    submitted
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg hover:shadow-blue-500/25'
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : submitted ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Message Sent Successfully!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message
                      <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <span className="text-xl font-bold text-white">
                Joy<span className="text-blue-500">.</span>
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              © 2026 Joy Lucky. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              {['Skills', 'Projects', 'Proof', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-white transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-blue-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;