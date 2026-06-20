import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Heart, 
  Flame, 
  ShieldAlert, 
  Sparkles, 
  Activity, 
  Star, 
  Calendar, 
  Clock, 
  MapPin, 
  Mail, 
  Phone, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  User, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ArrowLeft, 
  MessageCircle,
  HelpCircle
} from 'lucide-react';

import { 
  TRAINERS, 
  PLANS, 
  FACILITIES, 
  GALLERY_ITEMS, 
  BLOG_POSTS, 
  TESTIMONIALS,
  COMPANION_ASSETS
} from './data';

import BmiCalculator from './components/BmiCalculator';
import TransformationSlider from './components/TransformationSlider';
import FaqAccordion from './components/FaqAccordion';

export default function App() {
  // Navigation & Scroll
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Gallery Filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Single Blog Reader
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  // Form Booking trial
  const [trialForm, setTrialForm] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Muscle Gain',
    time: 'Morning Slot (5 AM - 8 AM)'
  });
  const [trialSubmitted, setTrialSubmitted] = useState(false);

  // Contact general form
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Newsletter form
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSubscribed, setNewsSubscribed] = useState(false);

  // Scroll monitoring
  useEffect(() => {
    const handleScroll = () => {
      // Sticky header state
      setScrolled(window.scrollY > 50);

      // Scroll progress indicator
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalScroll ? (window.scrollY / totalScroll) * 100 : 0;
      setScrollProgress(progress);

      // Active section calculation
      const sections = ['home', 'about', 'facilities', 'membership', 'trainers', 'gallery', 'bmi', 'blog', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsMenuOpen(false);
    setSelectedBlogId(null);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTrialSubmitted(true);
    setTimeout(() => {
      setTrialSubmitted(false);
      setTrialForm({ name: '', phone: '', email: '', goal: 'Muscle Gain', time: 'Morning Slot (5 AM - 8 AM)' });
    }, 4000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsSubscribed(true);
    setTimeout(() => {
      setNewsSubscribed(false);
      setNewsEmail('');
    }, 3000);
  };

  // Get dynamic lucide icon from iconName string
  const getFacilityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-6 h-6 text-gold-400" />;
      case 'Dumbbell': return <Dumbbell className="w-6 h-6 text-gold-400" />;
      case 'Flame': return <Flame className="w-6 h-6 text-gold-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-gold-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-gold-400" />;
      default: return <Activity className="w-6 h-6 text-gold-400" />;
    }
  };

  const filteredGallery = selectedCategory === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const selectedBlog = BLOG_POSTS.find(post => post.id === selectedBlogId);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans relative selection:bg-gold-500 selection:text-black">
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-700 z-[100] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Interactive Widget */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919876543210?text=Hi%20Fitness%20Studio%21%20I%20am%20interested%20in%20obtaining%20information%20about%20your%20membership%20plans."
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 group"
          title="Inquiry on WhatsApp"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 448 512" 
            className="w-5.5 h-5.5 fill-white group-hover:rotate-12 transition-transform duration-300"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
        </a>

        {/* Instantly Call Button */}
        <a 
          href="tel:+919876543210"
          className="w-12 h-12 rounded-full bg-zinc-800 hover:bg-gold-600 flex items-center justify-center text-white hover:text-stone-950 border border-stone-700 hover:border-gold-400 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:scale-110 active:scale-95 transition-all duration-300"
          title="Call Now"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* Back To Top */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 rounded-full bg-stone-900 border border-stone-850 hover:border-gold-500 flex items-center justify-center text-stone-400 hover:text-gold-400 cursor-pointer hidden md:flex hover:scale-105 active:scale-95 transition-all duration-300"
          title="Back to Top"
        >
          ▲
        </button>
      </div>

      {/* STICKY HEADER */}
      <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-stone-800/60 py-4 shadow-xl' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollTo('home')}>
            <span className="w-10 h-10 rounded-xl bg-gold-gradient text-stone-950 font-display font-black flex items-center justify-center shadow-[0_0_15px_rgba(193,143,47,0.3)]">
              FS
            </span>
            <div>
              <span className="font-display font-extrabold tracking-tight text-white block leading-none">FITNESS</span>
              <span className="text-[10px] uppercase font-mono tracking-[4px] text-gold-500 block">Studio</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'facilities', label: 'Facilities' },
              { id: 'membership', label: 'Membership' },
              { id: 'trainers', label: 'Trainers' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'bmi', label: 'BMI' },
              { id: 'blog', label: 'Blog' },
              { id: 'contact', label: 'Contact' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => handleScrollTo(section.id)}
                className={`hover:text-gold-400 relative py-1 transition-all duration-300 cursor-pointer ${
                  activeSection === section.id ? 'text-gold-400 font-bold' : 'text-stone-400'
                }`}
              >
                {section.label}
                {activeSection === section.id && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-gold-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Header Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleScrollTo('trial')}
              className="px-5 py-2 rounded-xl bg-gold-gradient text-stone-950 text-xs font-bold font-display uppercase tracking-wider hover:shadow-[0_4px_15px_rgba(193,143,47,0.35)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              Book Trial
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-stone-300 hover:text-white"
              aria-label="Open navigation menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full inset-x-0 bg-stone-950 border-b border-stone-900 shadow-2xl py-6 px-4 animate-fadeIn">
            <nav className="flex flex-col gap-4 text-xs font-mono tracking-widest uppercase text-center">
              {[
                { id: 'about', label: 'About Us' },
                { id: 'facilities', label: 'Our Facilities' },
                { id: 'membership', label: 'Membership Plans' },
                { id: 'trainers', label: 'Fitness Counselors' },
                { id: 'gallery', label: 'Interior Gallery' },
                { id: 'bmi', label: 'BMI Analysis' },
                { id: 'blog', label: 'Health Journal' },
                { id: 'contact', label: 'Locate & Contact' }
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleScrollTo(section.id)}
                  className="py-2.5 text-stone-300 hover:text-gold-400 border-b border-stone-900 hover:border-gold-500/20 last:border-0 transition-all duration-300"
                >
                  {section.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  handleScrollTo('trial');
                }}
                className="mt-4 w-full py-3 rounded-xl bg-gold-gradient text-stone-950 text-xs font-bold font-display uppercase tracking-wider"
              >
                Get 1-Day Trial
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* 1. HERO BANNER */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
      >
        {/* Background Image with Dark Gradient overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={COMPANION_ASSETS.heroBg} 
            alt="Premium Athletic workout background" 
            className="w-full h-full object-cover scale-105 select-none opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center flex flex-col items-center">
          
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-950/80 border border-gold-500/20 mb-8 animate-fadeIn">
            <span className="flex text-yellow-400 text-xs">★★★★★</span>
            <span className="text-[10px] font-mono text-stone-300 font-semibold uppercase tracking-widest hover:text-gold-400 transition-colors">
              ⭐ 4.9 Rating (44+ Google reviews)
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-white mb-6 leading-tight max-w-5xl uppercase font-light">
            Transform Your <span className="text-outline italic tracking-wide font-medium">Body</span>,<br />
            Transform Your <span className="text-gradient font-bold tracking-wider">Life</span>
          </h1>

          {/* Subheading */}
          <p className="text-xs sm:text-sm md:text-md text-stone-300 max-w-2xl px-4 font-normal leading-relaxed mb-10 font-sans">
            Experience the finest state-of-the-art training atmosphere at Gola Gokarannath's ultimate premier fitness landmark. Equipped with certified coaches, K11 biomechanics, and targeted nutrition tracking.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4">
            <button 
              onClick={() => handleScrollTo('membership')}
              className="py-4 px-8 rounded-xl bg-gold-gradient text-stone-950 font-display font-bold uppercase tracking-wider text-xs shadow-[0_4px_25px_rgba(193,143,47,0.3)] hover:shadow-[0_4px_30px_rgba(193,143,47,0.5)] transition-all duration-300 cursor-pointer"
            >
              Join Gym Membership
            </button>
            <button 
              onClick={() => handleScrollTo('trial')}
              className="py-4 px-8 rounded-xl border border-stone-700/80 hover:border-gold-500 bg-stone-950/40 text-stone-200 hover:text-gold-400 font-display font-medium uppercase tracking-wider text-xs backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              Book Free Trial
            </button>
          </div>

          {/* Scrolling Down Arrow Indicator */}
          <div className="absolute bottom-8 cursor-pointer animate-bounce text-stone-500 hover:text-gold-400" onClick={() => handleScrollTo('about')}>
            <span className="text-[10px] font-mono uppercase tracking-[2px] block mb-2 opacity-60">Explore Studio</span>
            <span className="block text-center text-lg">↓</span>
          </div>
        </div>
      </section>

      {/* METRIC RIBBON */}
      <div className="border-y border-stone-900 bg-stone-950/50 py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <span className="font-display text-3xl md:text-4xl font-extrabold text-gold-400 block mb-1">1000+</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">Active Members Transformations</span>
          </div>
          <div className="text-center">
            <span className="font-display text-3xl md:text-4xl font-extrabold text-gold-400 block mb-1">⭐ 4.9</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">Verified Web Reviews</span>
          </div>
          <div className="text-center">
            <span className="font-display text-3xl md:text-4xl font-extrabold text-gold-400 block mb-1">8+ Group</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">Certified Elite Instructors</span>
          </div>
          <div className="text-center">
            <span className="font-display text-3xl md:text-4xl font-extrabold text-gold-400 block mb-1">10+ Years</span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500">Fitness Legacy Experience</span>
          </div>
        </div>
      </div>

      {/* 2. ABOUT US */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 md:px-8 relative z-10 scroll-mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Visual Grid Column */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-gold-600 to-amber-900 opacity-20 blur-xl group-hover:opacity-30 transition-all duration-500"></div>
            <div className="relative rounded-2xl border border-stone-850 overflow-hidden shadow-2xl">
              <img 
                src={COMPANION_ASSETS.aboutBg} 
                alt="Personal training session inside Fitness Studio" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#0a0a0a]/20"></div>
            </div>
            
            {/* Ambient Sticker Card */}
            <div className="absolute -bottom-6 -right-4 bg-stone-900 border border-gold-300/20 p-5 rounded-xl shadow-2xl hidden md:block">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/30 text-gold-400 flex items-center justify-center font-bold text-lg">
                  🏋
                </span>
                <div>
                  <span className="text-[10px] font-mono text-stone-500 uppercase block">State-of-the-Art</span>
                  <span className="text-xs font-bold text-white">Jerai & Being Strong Machines</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text/Mission Column */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2 font-bold block">
              Luxury Standard Gym
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-white mb-6 uppercase tracking-wide">
              ABOUT FITNESS STUDIO
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-6">
              Located in the premium district of Trilok Giri, Gola Gokarannath, Fitness Studio has established itself as the absolute benchmark for functional muscle development, structural powerlifting, and weight re-balancing. We don't believe in generic treadmills routines.
            </p>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-8">
              We provide meticulously structured workout tracks, separate secure slot programs for ladies supervised by female athletic experts, and robust body analysis calculations to keep you executing and performing at your peak capability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 border border-stone-900 bg-stone-950/30 rounded-xl">
                <span className="font-semibold text-white tracking-wide text-xs block mb-1">Our Mission</span>
                <span className="text-[11px] text-stone-500 leading-relaxed block">
                  Instilling structural posture, strength conditioning, and authentic dietary lifestyles in members.
                </span>
              </div>
              <div className="p-4 border border-stone-900 bg-stone-950/30 rounded-xl">
                <span className="font-semibold text-white tracking-wide text-xs block mb-1">Our Vision</span>
                <span className="text-[11px] text-stone-500 leading-relaxed block">
                  Creating a healthy, injury-free society with medically sound progressive muscle templates.
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {[
                'Certified Master Coaches (K11, CrossFit, Gold\'s Gym certified)',
                'Dedicated High-temp therapeutic Steam Bath & Recovery area',
                'Advanced Biomechanical and Injury-Safe Compound Equipment',
                'Custom nutrition and macronutrient charts mapped specifically for goals'
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3 text-xs text-stone-300">
                  <span className="w-5 h-5 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center font-bold text-[10px]">
                    ✔
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FACILITIES */}
      <section id="facilities" className="py-24 border-t border-stone-950 bg-stone-950/30 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
              World Class Amenities
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-white uppercase tracking-wide">
              REVOLUTIONARY FACILITIES
            </h2>
            <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
              Every detail has been customized for performance. From our spacious biomechanic floor lay to our recovery chambers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITIES.map((fac) => (
              <div 
                key={fac.id}
                className="group border border-stone-900/80 bg-stone-900/35 rounded-2xl overflow-hidden hover:border-gold-500/30 shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden select-none">
                  <img 
                    src={fac.image} 
                    alt={fac.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex gap-2.5 items-center">
                    <div className="p-2.5 rounded-xl bg-stone-950/90 border border-gold-300/15">
                      {getFacilityIcon(fac.iconName)}
                    </div>
                    <h3 className="font-display text-md font-bold text-white uppercase tracking-tight">
                      {fac.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[11px] text-stone-400 leading-relaxed mb-6">
                    {fac.description}
                  </p>
                  
                  <div className="space-y-2 border-t border-stone-850 pt-4">
                    {fac.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[10px] text-stone-500 font-medium font-mono">
                        <span className="text-gold-500 font-bold">▪</span>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WORKOUT PROGRAMS */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
            Targeted Athletics
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-white uppercase tracking-wide">
            WORKOUT PROGRAMMING
          </h2>
          <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
            No matter your baseline fitness score, our targeted programming models will safely and effectively guide you to transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { tag: "WEIGHT LOSS", title: "Visceral Fat Shredding", coach: "Pooja Saxena", text: "Structured caloric deficit menus, heart-healthy high altitude incline cardio regimes, and high repetition tone metrics." },
            { tag: "STRENGTH TRAINING", title: "Compound Progressive Load", coach: "Vikram Rathore", text: "Pure physical hypertrophy compound movements (Squats, Bench, Deadlift) focusing on mechanical tension loading." },
            { tag: "CROSSFIT ATHLETICS", title: "Agility & Power Circuits", coach: "Rahul Verma", text: "Explosive energy systems including boxing drills, agility tire jumps, speed kettlebell rings, and dynamic rest periods." },
            { tag: "YOGA & MINDFULNESS", title: "Elastic Recovery & Stretch", coach: "Ananya Mishra", text: "Joint posture rehabilitation, spinal alignment, deep lung breathing control, and muscular stress reduction." },
            { tag: "ZUMBA CARDIO", title: "High-octane Caloric Dance", coach: "Pooja Saxena", text: "Rhythmic cardiovascular workouts designed particularly to amplify endorphin cycles and burn storage fats." },
            { tag: "WOMEN SPECIALIST", title: "Hormone-Safe Conditioning", coach: "Pooja Saxena", text: "Morning and evening customized secure female sessions preserving pelvic integrity and increasing relative strength." }
          ].map((prog, index) => (
            <div key={index} className="p-6 rounded-2xl bg-stone-900/40 border border-stone-850/80 hover:border-gold-500/20 transition-all duration-300">
              <span className="text-[9px] font-mono font-bold uppercase py-1 px-2.5 rounded bg-gold-400/10 text-gold-400 mb-4 inline-block">
                {prog.tag}
              </span>
              <h3 className="font-display text-md font-bold text-white mb-2 uppercase">{prog.title}</h3>
              <p className="text-xs text-stone-300 leading-relaxed mb-4">{prog.text}</p>
              <div className="text-[10px] text-stone-500 font-mono flex items-center gap-1">
                <span>Supervisor: </span>
                <span className="text-stone-400 font-bold">{prog.coach}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. MEMBERSHIP PLANS */}
      <section id="membership" className="py-24 border-t border-stone-950 bg-stone-950/20 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
              Transparent Pricing
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-medium text-white uppercase tracking-wide">
              STUDIO MEMBERSHIPS
            </h2>
            <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
              No registration fees. No hidden taxes. Choose a membership that supports your longevity program.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-6 md:p-8 transition-all duration-300 border ${
                  plan.popular 
                    ? 'border-gold-400 bg-stone-900/70 shadow-[0_10px_30px_rgba(193,143,47,0.1)] scale-105 z-10' 
                    : 'border-stone-850 bg-stone-900/30'
                }`}
              >
                <div>
                  {plan.popular && plan.badge && (
                    <span className="text-[9px] font-mono font-bold uppercase bg-gold-600 px-3 py-1 text-white rounded-full tracking-widest block w-fit mb-4">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 my-4">
                    <span className="text-3xl font-extrabold font-display text-white">{plan.price}</span>
                    <span className="text-xs font-mono text-stone-500">/{plan.period}</span>
                  </div>
                  <p className="text-[11px] text-stone-400 italic mb-6">
                    {plan.description}
                  </p>

                  <div className="space-y-3.5 border-t border-stone-800/80 pt-6">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-stone-300">
                        <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleScrollTo('trial')}
                  className={`mt-8 w-full py-3.5 rounded-xl text-center text-xs font-bold font-display uppercase tracking-wider transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gold-gradient text-stone-950 hover:shadow-[0_4px_15px_rgba(193,143,47,0.4)]'
                      : 'border border-stone-700 text-stone-200 hover:border-gold-500 hover:text-gold-400 bg-stone-950/20'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOOK FREE TRIAL CTA & FORM */}
      <section id="trial" className="py-24 max-w-7xl mx-auto px-4 md:px-8 scroll-mt-12">
        <div className="relative rounded-2xl border border-stone-850 overflow-hidden bg-stone-950">
          
          {/* Backdrop Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src={COMPANION_ASSETS.trialBg} 
              alt="Gym interior during workout session" 
              className="w-full h-full object-cover scale-100 opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#0a0a0a]/80" />
          </div>

          <div className="relative z-10 p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* CTA copy column */}
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2 font-bold block">
                No Commitments Required
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mb-6 uppercase">
                BOOK A 1-DAY<br />FREE ALL-ACCESS
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-8">
                Tour Gola Gokarannath's ultimate premier gym studio. Enter your details to activate your guest pass code instantly! Bring comfortable workout wear and clean indoor shoes on your scheduled date.
              </p>

              <div className="flex gap-4 items-center">
                <span className="text-[10px] font-mono text-stone-500 uppercase">What's Included:</span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">✔ 1 Assessment</span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">✔ Full Cardio Zone Access</span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider">✔ Steam Session</span>
              </div>
            </div>

            {/* Form Column */}
            <div className="bg-stone-900 border border-stone-800 p-6 md:p-8 rounded-xl shadow-2xl relative">
              <h3 className="font-display text-xl font-bold text-white mb-6 uppercase">Guest Registry</h3>
              
              {trialSubmitted ? (
                <div className="py-12 text-center text-gold-400">
                  <span className="text-4xl block mb-3">✓</span>
                  <span className="font-display font-bold text-lg block text-white uppercase tracking-tight">Booking Accepted!</span>
                  <p className="text-xs text-stone-500 mt-2 max-w-sm mx-auto">
                    We have reserved your temporary guest slot. A Fitness Studio representative will reach out on your mobile number (+91 {trialForm.phone}) shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleTrialSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[9px] uppercase font-mono text-stone-500 mb-1">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={trialForm.name}
                      onChange={(e) => setTrialForm({ ...trialForm, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-stone-950 border border-stone-850 px-4 py-3 rounded-lg text-xs focus:border-gold-500 outline-none text-white focus:ring-1 focus:ring-gold-500/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-mono text-stone-500 mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        value={trialForm.phone}
                        onChange={(e) => setTrialForm({ ...trialForm, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-stone-950 border border-stone-850 px-4 py-3 rounded-lg text-xs focus:border-gold-500 outline-none text-white focus:ring-1 focus:ring-gold-500/20"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-mono text-stone-500 mb-1">Email (Optional)</label>
                      <input 
                        type="email" 
                        value={trialForm.email}
                        onChange={(e) => setTrialForm({ ...trialForm, email: e.target.value })}
                        placeholder="e.g. ramesh@gmail.com"
                        className="w-full bg-stone-950 border border-stone-850 px-4 py-3 rounded-lg text-xs focus:border-gold-500 outline-none text-white focus:ring-1 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] uppercase font-mono text-stone-500 mb-1">Goal Preference</label>
                      <select 
                        value={trialForm.goal}
                        onChange={(e) => setTrialForm({ ...trialForm, goal: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-850 px-4 py-3 rounded-lg text-xs focus:border-gold-500 outline-none text-white"
                      >
                        <option>Muscle Gain</option>
                        <option>Fat Loss</option>
                        <option>Powerlifting</option>
                        <option>Zumba & General Cardio</option>
                        <option>Yoga & Posture</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-mono text-stone-500 mb-1">Preferred Timing</label>
                      <select 
                        value={trialForm.time}
                        onChange={(e) => setTrialForm({ ...trialForm, time: e.target.value })}
                        className="w-full bg-stone-950 border border-stone-850 px-4 py-3 rounded-lg text-xs focus:border-gold-500 outline-none text-white"
                      >
                        <option>Morning Slot (5 AM - 8 AM)</option>
                        <option>Female General Batch (10 AM - 12:30 PM)</option>
                        <option>Afternoon Quiet Hour (1 PM - 3 PM)</option>
                        <option>Evening Rush (5 PM - 8 PM)</option>
                        <option>Late Training Night (8 PM - 10 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full mt-4 py-3.5 rounded-xl bg-gold-gradient text-stone-950 font-display font-medium text-xs uppercase tracking-wider hover:opacity-90 transition-all duration-300"
                  >
                    Confirm Guest Pass Code
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. EXPERT TRAINING COACHES */}
      <section id="trainers" className="py-24 max-w-7xl mx-auto px-4 md:px-8 scroll-mt-12">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
            Expert Athletic Counselors
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase">
            CERTIFIED ELITE TRAINERS
          </h2>
          <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
            Execute formulas verified by biology and research. Meet the coaches dedicated to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer) => (
            <div 
              key={trainer.id}
              className="group border border-stone-900 bg-stone-950/40 rounded-2xl overflow-hidden hover:border-gold-500/20 shadow-xl transition-all duration-300"
            >
              {/* Photo Area */}
              <div className="relative aspect-[3/4] overflow-hidden select-none">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                
                <div className="absolute top-3 left-3 flex gap-1.5 items-center bg-stone-900/90 backdrop-blur-sm shadow border border-white/10 px-2.5 py-1 rounded text-[10px] font-mono text-yellow-400">
                  <span>★</span>
                  <span>{trainer.rating} Rating</span>
                </div>

                <div className="absolute bottom-4 inset-x-4">
                  <span className="text-[10px] font-mono uppercase text-gold-400 font-bold block mb-1">
                    {trainer.role}
                  </span>
                  <h3 className="font-display text-md font-bold text-white uppercase tracking-tight">
                    {trainer.name}
                  </h3>
                </div>
              </div>

              {/* Data specs description */}
              <div className="p-5">
                <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 mb-4 pb-2 border-b border-stone-850">
                  <span>EXP: {trainer.experience}</span>
                  <span>4 SOCIAL CHANNELS</span>
                </div>

                <div className="space-y-1.5 mb-6">
                  {trainer.specialization.map((spec, idx) => (
                    <div key={idx} className="flex gap-2 items-center text-[11px] text-stone-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 inline-block shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2.5 border-t border-stone-850 pt-4 justify-between items-center">
                  <div className="flex gap-2">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-stone-950 border border-stone-850 hover:border-gold-500 hover:text-gold-400 text-stone-400 transition-colors">
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-stone-950 border border-stone-850 hover:border-gold-500 hover:text-gold-400 text-stone-400 transition-colors">
                      <Facebook className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <span className="text-[9px] font-mono text-stone-500 uppercase truncate max-w-[120px]">
                    K11 Master Trainer
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. INTERACTIVE FILTERABLE GALLERY */}
      <section id="gallery" className="py-24 border-t border-stone-950 bg-stone-950/20 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
              Luxury Architecture
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase">
              STUDIO INTERIOR & MEMBERS
            </h2>
            <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
              Browse actual layouts of our strength floors, heavy free dumbbells, cardio tracks, and separate safe lockers.
            </p>
          </div>

          {/* Filter Categories Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'interior', label: 'Gym Interior' },
              { id: 'weights', label: 'Strength Zone' },
              { id: 'cardio', label: 'Cardio Core' },
              { id: 'crossfit', label: 'CrossFit Arena' },
              { id: 'members', label: 'Active Members' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-4 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${
                  selectedCategory === cat.id
                    ? 'bg-gold-500/10 border-gold-500 text-gold-400 font-bold'
                    : 'bg-stone-900/40 border-stone-800 text-stone-400 hover:border-stone-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGallery.map((item) => (
              <div 
                key={item.id}
                onClick={() => setLightboxImage(item.image)}
                className="group relative cursor-pointer aspect-[4/3] rounded-xl overflow-hidden border border-stone-850 shadow-lg select-none"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gold-400">
                    {item.category}
                  </span>
                  <h4 className="font-display text-sm font-bold text-white uppercase tracking-tight mt-0.5">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX POPUP COMPONET */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-[70] flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-stone-800">
            <button className="absolute top-4 right-4 p-2 bg-stone-950/80 rounded-full text-white hover:text-gold-400 border border-white/10">
              ✖
            </button>
            <img 
              src={lightboxImage} 
              alt="Gym interactive dynamic layout view" 
              className="w-full h-auto max-h-[80vh] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* 9. TRANSFORMATION RESULTS SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
            Proven Biometric Change
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase">
            MEMBER TRANSFORMATIONS
          </h2>
          <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
            Slide the interactive slider to audit before/after visceral stomach fat and lean posture reconstructions.
          </p>
        </div>

        <TransformationSlider />
      </section>

      {/* 10. GOOGLE REVIEWS SECTION & TESTIMONIALS */}
      <section className="py-24 border-t border-stone-950 bg-stone-950/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 pb-8 border-b border-stone-900">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
                Local Reputation Trust
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase leading-none">
                VERIFIED GOOGLE REVIEWS
              </h2>
            </div>
            {/* Organic Rating sticker */}
            <div className="p-5 border border-stone-850 bg-stone-900 rounded-2xl flex items-center gap-4 text-left">
              <span className="font-display text-4xl font-extrabold text-gold-400">4.9</span>
              <div>
                <div className="flex text-yellow-400 text-sm">★★★★★</div>
                <span className="text-[10px] font-mono text-stone-500 uppercase block tracking-wider mt-1">44+ VERIFIED CLIENTS</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="p-6 bg-stone-900/40 border border-stone-850/80 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex text-yellow-400 text-xs mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed italic mb-6">
                    "{test.text}"
                  </p>
                </div>

                <div className="border-t border-stone-850 pt-4 flex justify-between items-center text-[10px] font-mono">
                  <div>
                    <span className="text-white block font-bold uppercase">{test.name}</span>
                    <span className="text-stone-500 block">{test.role}</span>
                  </div>
                  <span className="text-gold-500 font-semibold uppercase">✓ Verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. BMI ANALYZER AREA */}
      <section id="bmi" className="py-24 max-w-7xl mx-auto px-4 md:px-8 scroll-mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
              Evaluate Physiology
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-6 uppercase">
              WHY BODY MASS INDEX (BMI) MATTERS?
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-6">
              Body Mass Index is a clinical screening metric indicating skeletal adipose fat balance. Identifying your exact BMI allows our coaches to design macro calories, load intensities, and posture parameters that safe-keep your cardiovascular health.
            </p>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed mb-8">
              Adjust the interactive selectors to map your current stature, read targeted biometric advice, and instantly align your program format.
            </p>

            <div className="flex gap-4 items-center mb-8">
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl text-center">
                <span className="font-display font-extrabold text-white text-md block">&lt; 18.5</span>
                <span className="text-[9px] font-mono text-blue-400 uppercase">Underweight</span>
              </div>
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl text-center">
                <span className="font-display font-extrabold text-white text-md block">18.5 - 24.9</span>
                <span className="text-[9px] font-mono text-green-400 uppercase">Healthy Scale</span>
              </div>
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl text-center">
                <span className="font-display font-extrabold text-white text-md block">25.0 - 29.9</span>
                <span className="text-[9px] font-mono text-yellow-400 uppercase">Overweight</span>
              </div>
            </div>
          </div>

          <BmiCalculator />
        </div>
      </section>

      {/* 12. FIT JOURNAL / BLOGS SECTION */}
      <section id="blog" className="py-24 border-t border-stone-950 bg-stone-950/20 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
              Educational Journal
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase">
              FITNESS STUDIO KNOWLEDGE HUB
            </h2>
            <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
              Browse formulas written in pure sports biology. Skip the commercial supplement scams and build solid mass.
            </p>
          </div>

          {selectedBlog ? (
            /* Single Blog Layout Overlay */
            <div className="bg-stone-900/60 border border-stone-800 p-6 md:p-10 rounded-2xl max-w-4xl mx-auto animate-fadeIn">
              <button 
                onClick={() => setSelectedBlogId(null)}
                className="flex items-center gap-2 text-gold-400 text-xs font-mono mb-6 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Article List</span>
              </button>

              <div className="relative h-64 md:h-96 rounded-xl overflow-hidden select-none mb-8 border border-stone-800">
                <img 
                  src={selectedBlog.image} 
                  alt={selectedBlog.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-gold-600 font-mono text-[9px] uppercase tracking-widest text-white px-3 py-1 rounded">
                  {selectedBlog.category}
                </span>
              </div>

              <div className="flex gap-4 items-center text-[10px] font-mono text-stone-500 mb-4 uppercase">
                <span>By {selectedBlog.author}</span>
                <span>•</span>
                <span>{selectedBlog.date}</span>
                <span>•</span>
                <span>{selectedBlog.readTime}</span>
              </div>

              <h3 className="font-display text-2xl md:text-4xl font-extrabold text-white uppercase tracking-tight mb-6">
                {selectedBlog.title}
              </h3>

              {/* Text Body */}
              <div className="text-xs sm:text-sm text-stone-300 leading-relaxed whitespace-pre-wrap font-sans space-y-4">
                {selectedBlog.content}
              </div>
            </div>
          ) : (
            /* Listing Layout */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post) => (
                <div 
                  key={post.id}
                  className="group rounded-2xl bg-stone-900/35 border border-stone-850 overflow-hidden hover:border-gold-500/20 shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Visual Photo */}
                    <div className="relative h-48 overflow-hidden select-none">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 bg-stone-900 border border-stone-800 text-[9px] font-mono uppercase text-gold-400 px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>

                    {/* Meta specs */}
                    <div className="p-6">
                      <div className="flex gap-4 text-[9px] font-mono text-stone-500 uppercase mb-3">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="font-display text-md font-bold text-white uppercase tracking-tight group-hover:text-gold-400 transition-colors mb-3 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-stone-400 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-stone-900 mt-4">
                    <button
                      onClick={() => {
                        setSelectedBlogId(post.id);
                        window.scrollTo({ top: document.getElementById('blog')?.offsetTop, behavior: 'smooth' });
                      }}
                      className="w-full flex items-center justify-between text-xs font-mono uppercase text-gold-400 group-hover:text-white pt-4 transition-colors"
                    >
                      <span>Read Entire Article</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 13. FAQ ACCORDION ACCESSIBLE AREA */}
      <section id="faq" className="py-24 max-w-7xl mx-auto px-4 md:px-8 scroll-mt-12">
        <div className="text-center mb-16">
          <HelpCircle className="w-10 h-10 text-gold-400 mx-auto mb-3" />
          <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white uppercase">
            STUDIO INTEL MANUAL
          </h2>
          <p className="text-xs text-stone-400 max-w-xl mx-auto mt-2">
            No secrets inside. Read about separate slot timing patterns, shoes sanitizing procedures, pause policies.
          </p>
        </div>

        <FaqAccordion />
      </section>

      {/* 14. CONTACT DETAILS & GOOGLE MAPS */}
      <section id="contact" className="py-24 border-t border-stone-950 bg-stone-950/40 scroll-mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            
            {/* Contacts specs */}
            <div className="bg-stone-900 p-6 md:p-8 rounded-2xl border border-stone-850/80 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-2 block animate-pulse">
                  LOCATE AND INQUIRE
                </span>
                <h2 className="font-display text-3xl font-extrabold text-white uppercase mb-6">
                  STUDIO MAIN SECTOR
                </h2>

                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase font-mono text-stone-500 block">Lakhimpur District Headquarters</span>
                      <span className="text-xs font-medium text-stone-250 block mt-1 leading-relaxed">
                        Trilok Giri, Mandir Road,<br />
                        Near The Lords Restaurant,<br />
                        In front of Sexena Recharge Center,<br />
                        Gola Gokaran Nath, Uttar Pradesh (PIN 262802)
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase font-mono text-stone-500 block">Opening Timings</span>
                      <span className="text-xs font-medium text-stone-250 block mt-1 leading-relaxed">
                        Monday – Saturday: 5:00 AM – 10:00 PM<br />
                        Sunday Slots: 7:00 AM – 1:00 PM (Recovery & Yoga only)
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-[10px] uppercase font-mono text-stone-500 block">Telephone Hotline Support</span>
                      <span className="text-xs font-semibold text-gold-400 block mt-1">
                        +91 98765 43210 (Desk reception)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant dynamic button actions */}
              <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-stone-800">
                <a 
                  href="https://wa.me/919876543210?text=Hi%20Fitness%20Studio%21%20I%20want%20to%20visit%20today%20for%20a%20facilities%20tour."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-emerald-500/10 hover:bg-emerald-500 border border-emerald-500/20 rounded-xl text-center text-xs font-bold text-emerald-400 hover:text-white transition-all duration-300"
                >
                  WhatsApp Inquire
                </a>
                <a 
                  href="tel:+919876543210"
                  className="p-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-xl text-center text-xs font-bold text-zinc-300 transition-all duration-300"
                >
                  Call Instantly
                </a>
              </div>
            </div>

            {/* Interactive map module and quick micro-form */}
            <div className="flex flex-col gap-6">
              {/* Map embed frame */}
              <div className="h-64 rounded-2xl overflow-hidden border border-stone-850 relative select-none">
                <iframe 
                  title="Fitness Studio Gola Gokaran Nath UP location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.3496030994344!2d80.27419137617937!3d28.07593257597143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399f57c6b44ab2cf%3A0xc6cb5a64b9b4f00!2sGola%20Gokaran%20Nath%2C%20Uttar%20Pradesh%20262802!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer"
                  className="grayscale invert contrast-125 opacity-70"
                />
                <div className="absolute top-3 left-3 bg-stone-950/90 border border-gold-500/20 text-[9px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full text-gold-400 shadow-lg">
                  📍 Mandir Road Sector
                </div>
              </div>

              {/* Basic Quick Mail Form */}
              <div className="bg-stone-900 border border-stone-850 p-6 rounded-2xl">
                <span className="text-[10px] uppercase font-mono text-stone-500 block mb-2">Leave a Digital Message</span>
                {contactSubmitted ? (
                  <span className="text-xs text-gold-400 font-bold block py-4 text-center">
                    ✓ Feedback received! Our representatives will write to your address soon.
                  </span>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Name"
                        className="w-full bg-stone-950 border border-stone-850 px-3 py-2.5 rounded-lg text-xs outline-none text-white focus:border-gold-500 text-xs"
                      />
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="Email"
                        className="w-full bg-stone-950 border border-stone-850 px-3 py-2.5 rounded-lg text-xs outline-none text-white focus:border-gold-500 text-xs"
                      />
                    </div>
                    <textarea 
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Comment & Message"
                      rows={2}
                      className="w-full bg-stone-950 border border-stone-850 px-3 py-2.5 rounded-lg text-xs outline-none text-white focus:border-gold-500 text-xs"
                    />
                    <button 
                      type="submit"
                      className="w-full py-2.5 rounded-lg bg-gold-gradient text-stone-950 font-bold font-display uppercase tracking-widest text-[9px]"
                    >
                      Post Electronic Mail
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gold-300 text-stone-950 py-16 relative z-10 selection:bg-stone-950 selection:text-gold-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-stone-950 text-gold-300 font-display font-black flex items-center justify-center">
                FS
              </span>
              <span className="font-display font-black tracking-tight text-stone-950 block">FITNESS STUDIO</span>
            </div>
            <p className="text-[11px] text-stone-900 leading-relaxed mb-6 font-medium">
              The supreme athletic destination in Gola Gokaran Nath, Uttar Pradesh. Providing biomechanically tailored muscle formulas, safe environment slots, and specialized weight management plans.
            </p>
            <div className="flex gap-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-stone-900 hover:bg-stone-950 hover:text-white text-gold-300 transition-all duration-300">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-stone-900 hover:bg-stone-950 hover:text-white text-gold-300 transition-all duration-300">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-stone-900 hover:bg-stone-950 hover:text-white text-gold-300 transition-all duration-300">
                <Twitter className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-950 font-bold mb-4">
              Navigation Links
            </span>
            <ul className="text-xs text-stone-900 space-y-2 font-semibold">
              <li><button onClick={() => handleScrollTo('home')} className="hover:text-stone-850 text-left cursor-pointer transition-all">Homepage Hub</button></li>
              <li><button onClick={() => handleScrollTo('about')} className="hover:text-stone-850 text-left cursor-pointer transition-all">About Athletics</button></li>
              <li><button onClick={() => handleScrollTo('facilities')} className="hover:text-stone-850 text-left cursor-pointer transition-all">Our Facilities Floor</button></li>
              <li><button onClick={() => handleScrollTo('membership')} className="hover:text-stone-850 text-left cursor-pointer transition-all">Membership Comparison</button></li>
              <li><button onClick={() => handleScrollTo('trainers')} className="hover:text-stone-850 text-left cursor-pointer transition-all">Fitness Advisors</button></li>
            </ul>
          </div>

          {/* Contact Quick Col */}
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-950 font-bold mb-4">
              Privacy & Legal
            </span>
            <ul className="text-xs text-stone-900 space-y-2 font-semibold">
              <li><a href="#trial" onClick={() => handleScrollTo('trial')} className="hover:text-stone-850">Book trial Session</a></li>
              <li><a href="#bmi" onClick={() => handleScrollTo('bmi')} className="hover:text-gold-900">BMI Body Assessment</a></li>
              <li><span className="opacity-60">Privacy Policy (Terms)</span></li>
              <li><span className="opacity-60">Gym Safety Guideline Manual</span></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <span className="block text-[10px] uppercase font-mono tracking-widest text-stone-950 font-bold mb-4">
              Join Our Newsletter
            </span>
            <p className="text-[11px] text-stone-900 leading-relaxed mb-4 font-medium">
              Subscribe to get modern healthy organic home diets and workout routines sent straight to your inbox.
            </p>
            {newsSubscribed ? (
              <span className="text-[11px] font-bold text-stone-950 block p-2 bg-stone-950/10 rounded">
                ✓ Joined news loop!
              </span>
            ) : (
              <div className="flex gap-2">
                <input 
                  type="email" 
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="flex-1 bg-stone-950 border border-stone-850 px-3 py-2 rounded-lg text-xs outline-none text-white focus:border-stone-900"
                />
                <button 
                  onClick={handleNewsSubmit}
                  className="bg-stone-950 text-gold-300 font-display font-bold text-xs uppercase px-4 rounded-lg hover:opacity-90"
                >
                  Join
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Motivational Editorial Banner */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
          <div className="border-y border-stone-950/20 py-6 flex flex-wrap justify-between items-center text-stone-950 font-display font-bold tracking-[0.25em] text-xs sm:text-sm md:text-md">
            <span>• DISCIPLINE</span>
            <span>• DETERMINATION</span>
            <span>• POWER</span>
            <span>• RE-BALANCE</span>
            <span>• INTENSITY</span>
          </div>
        </div>

        {/* Copy Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-stone-950/20 pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-700 font-semibold">
          <p>© 2026 Fitness Studio Gola Gokarannath. All rights reserved explicitly.</p>
          <div className="flex gap-4 mt-4 md:mt-0 font-mono">
            <span>⭐ Rating 4.9</span>
            <span>•</span>
            <span>Trilok Giri, Mandir Road UP</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
