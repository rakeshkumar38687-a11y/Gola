import { Trainer, Plan, Facility, GalleryItem, BlogPost, FaqItem, Testimonial, TransformationStory } from './types';

export const COMPANION_ASSETS = {
  heroBg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920",
  aboutBg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1200",
  trialBg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920",
  contactBg: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1920"
};

export const TRAINERS: Trainer[] = [
  {
    id: "trainer-1",
    name: "Vikram Rathore",
    role: "Head Strength & Conditioning Coach",
    specialization: ["Bodybuilding", "Olympic Lifting", "Powerlifting"],
    experience: "9+ Years",
    image: "/src/assets/images/luxury_trainer_vikram_1781937443411.jpg",
    rating: 4.9,
    certifications: ["K11 Certified Master Trainer", "IPF Powerlifting specialist", "CPR/AED Certified"],
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com"
    }
  },
  {
    id: "trainer-2",
    name: "Pooja Saxena",
    role: "Functional Fitness & Women Specialist",
    specialization: ["HIIT & Fat Loss", "Zumba & Cardio", "Prenatal Training"],
    experience: "7+ Years",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    certifications: ["Gold's Gym Certified Instructor", "Zumba® Licensed Coach", "Nutrition & Diet Expert"],
    socials: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com"
    }
  },
  {
    id: "trainer-3",
    name: "Rahul Verma",
    role: "CrossFit Coach & Calisthenics Lead",
    specialization: ["CrossFit Level 2", "Calisthenics", "Mobility Drills"],
    experience: "6+ Years",
    image: "/src/assets/images/trainer_rahul_verma_1781937790658.jpg",
    rating: 4.8,
    certifications: ["CrossFit-L2 Certified Coach", "TRX Suspension Expert", "Sports Rehabilitation Diploma"],
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      twitter: "https://twitter.com"
    }
  },
  {
    id: "trainer-4",
    name: "Ananya Mishra",
    role: "Yoga & Mindfulness Coach",
    specialization: ["Ashtanga Yoga", "Hatha Yoga", "Breathing Exercises & Recovery"],
    experience: "8+ Years",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    certifications: ["RYT-500 Yoga Alliance Registered", "Holistic Wellness Practitioner", "Acupressure Lead"],
    socials: {
      instagram: "https://instagram.com"
    }
  }
];

export const PLANS: Plan[] = [
  {
    id: "plan-basic",
    name: "Basic Plan",
    price: "₹1,200",
    period: "month",
    popular: false,
    description: "Perfect for beginners exploring their fitness journeys.",
    features: [
      "Access to all basic Weight Arena",
      "Standard Cardio Zone Access",
      "Separate slot timings available",
      "Locker room & changing area",
      "Complimentary drinking mineral water",
      "Free Parking facility",
      "General Workout Guidance by floor trainers"
    ],
    buttonText: "Join Basic Plan"
  },
  {
    id: "plan-standard",
    name: "Standard Plan",
    price: "₹2,500",
    period: "3 months",
    popular: true,
    badge: "Most Popular",
    description: "Best for dedicated individuals seeking consistent body transformation.",
    features: [
      "EVERYTHING IN BASIC PLAN",
      "CrossFit Zone & Kettlebell Arena",
      "1 Personal Training Session per month",
      "Monthly BMI & Body Composition Tracking",
      "Custom Gym Bag + Gym Bottle",
      "Free Steam Bath Access (Twice a month)",
      "Access to separate Women's safety slots",
      "Diet consultation checklist with Pooja"
    ],
    buttonText: "Get Started Now"
  },
  {
    id: "plan-premium",
    name: "Premium Elite Plan",
    price: "₹8,000",
    period: "annual",
    popular: false,
    description: "The ultimate lifestyle membership with personalized coaching and elite amenities.",
    features: [
      "EVERYTHING IN STANDARD PLAN",
      "Unlimited Access to CrossFit, Zumba, Yoga",
      "Dedicated 1-on-1 Personal Trainer",
      "Tailor-made Nutrition & Diet Plans",
      "Unlimited High-temp Steam Bath Access",
      "Reserved Premium Parking slots",
      "Workout supplements discount (10%)",
      "VIP Locker privileges & towel service",
      "Priority WhatsApp Hotline support"
    ],
    buttonText: "Go Premium Gold"
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "fac-1",
    name: "Cardio Zone",
    iconName: "Heart",
    image: "/src/assets/images/luxury_gym_cardio_1781937410988.jpg",
    description: "Imported high-performance treadmills, elliptical hosts, and upright spinner bikes with dynamic trackers.",
    amenities: ["Interactive screens", "Heart-rate active monitors", "Adjustable resistance scales"]
  },
  {
    id: "fac-2",
    name: "Strength Weight Training",
    iconName: "Dumbbell",
    image: "/src/assets/images/luxury_weight_section_1781937427124.jpg",
    description: "Extensive selection of solid iron plates, Olympic barbells, custom gold-plated dumbbells, and power racks.",
    amenities: ["Over 2,500kg total weights", "Premium safety catches", "Rubberized high-impact flooring"]
  },
  {
    id: "fac-3",
    name: "CrossFit & Functional Training Arena",
    iconName: "Flame",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600",
    description: "High-octane zone equipped with battle ropes, plyometric wood boxes, wall balls, and dynamic climbing rings.",
    amenities: ["30-foot agility track", "Heavy boxing bags", "Suspension TRX trainers"]
  },
  {
    id: "fac-4",
    name: "Separate Areas for Women",
    iconName: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600",
    description: "Safe, highly focused separate slots and zones for female fitness enthusiasts with dedicated women coaches.",
    amenities: ["Female-only batches available", "Dedicated lock rooms", "Premium and safe workout atmosphere"]
  },
  {
    id: "fac-5",
    name: "Steam Bath & Recovery",
    iconName: "Sparkles",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600",
    description: "Soothing premium steam bath, locker rooms, changing booths, and therapeutic deep recovery sessions.",
    amenities: ["High-temp wooden steam cabin", "Hygienic towels", "Air-conditioned dressing zones"]
  },
  {
    id: "fac-6",
    name: "Yoga & Zumba Studio",
    iconName: "Activity",
    image: "/src/assets/images/luxury_yoga_studio_1781937459100.jpg",
    description: "Spacious studio with premium acoustics, sound-absorbing wood floors, safe mirrors, and ambient lighting.",
    amenities: ["Imported anti-slip mats", "Surround high-fidelity audio system", "Fully Air Conditioned"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", title: "Premium Free Weights Setup", category: "weights", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600" },
  { id: "g2", title: "Advanced Cardio Matrix", category: "cardio", image: "/src/assets/images/luxury_cardio_matrix_1781937805932.jpg" },
  { id: "g3", title: "Olympic Strength Lifting Platform", category: "weights", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600" },
  { id: "g4", title: "High-Agility CrossFit Zone", category: "crossfit", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600" },
  { id: "g5", title: "Main Gym Dynamic Interior", category: "interior", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" },
  { id: "g6", title: "Our Female Members Elite Batch", category: "members", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=600" },
  { id: "g7", title: "Intense Battle Rope Circuit", category: "crossfit", image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600" },
  { id: "g8", title: "Dedicated Zumba Floor Session", category: "members", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600" }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "5 Crucial Powerbuilding Exercises for Mass and Power",
    excerpt: "Learn how to bridge the gap between heavy powerlifting strength and bodybuilding esthetics with Vikram's ultimate core exercises.",
    content: `When it comes to building a dense, athletic, and powerful physique, powerbuilding stands unmatched. Powerbuilding blends powerlifting (to gain massive raw strength isometrically) with bodybuilding (to stimulate hypertrophic aesthetic muscle growth).

Here are the 5 core compound movements that Vikram Rathore recommends you implement in your weekly routine:
1. **The Low-Bar Back Squat**: The absolute king of modern leg development. Squats activate your entire posterior chain, including your glutes, hamstrings, and lower back.
2. **Deficit Deadlifts**: Pulling from a deficit forces longer muscle paths, engaging the core and lower lats at a highly intense rate.
3. **Incline Gold Dumbbell Press**: Target the upper chest pectorals while preserving shoulder joint health over standard barbells.
4. **Weighted Pull-ups**: The true developer of a wide V-taper. Focus on slow eccentric releases to fully engage muscle fibers.
5. **Overhead Barbell Press**: Build core stability, high shoulder size, and massive triceps activation.

**The Golden Nutrition Advice:**
Always match your massive heavy training days with a caloric surplus high in clean, muscle-repairing proteins. Limit sugary carbonated drinks and sleep at least 8 hours a night.`,
    category: "Workout",
    author: "Vikram Rathore",
    date: "June 18, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "blog-2",
    title: "The Ultimate Fat Loss Blueprint: Diet Over Cardio",
    excerpt: "Stop spending endless hours on treadmills. Learn how a structured calorie deficit with high protein is the real secret to safe abdominal fat loss.",
    content: `Many beginners make the mistake of performing hours of mindless cardio to lose weight, only to end up feeling lethargic while preserving muscle loss instead of fat loss. Nutritionist Pooja Saxena breaks down the fat-loss science.

**The Foundation: Calorie Deficit**
To lose fat, you must consume fewer calories than your Total Daily Energy Expenditure (TDEE). Running on a treadmill burns about 300 calories, which is easily wiped out by a single sweet treat. 

**Why Protein is Your Best Friend:**
- **Thermogenic Effect:** Your body expends up to 30% of its protein calories just digesting and converting them.
- **Muscle Satiety:** Protein delays gastric emptying, ensuring you feel full for much longer.
- **Muscle Maintenance:** It prevents your body from Catabolizing (breaking down) precious skeletal muscle fibers for energy during fasting.

**Pooja's Practical Recommendations:**
1. Aim for at least 1.6 grams of protein per kilogram of body weight.
2. Drink 3.5 to 4 liters of high-purity water to filter toxins and prevent water retention.
3. Implement 3 days of heavy resistance weight training combined with light lifestyle walking in the evening.`,
    category: "Diet",
    author: "Pooja Saxena",
    date: "June 12, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "blog-3",
    title: "Understanding Supplements: What Actually Works?",
    excerpt: "The truth about fitness supplements. Learn why Creatine and Whey are essential while fat-burners and secret detoxes are useless.",
    content: `Walk into any premium health shop and you are bombarded with thousands of custom tubs promising instant muscle gains or fat shredding. Let's dissect fitness laboratory research to evaluate what is proven to assist your goals.

**Level 1: The Essential Compounds**
- **Whey Protein Isolate**: It is simply high-quality dehydrated dairy liquid. It is highly bio-available and provides rapid muscular amino recovery. Use it when lifestyle limits home meat/egg cooking.
- **Creatine Monohydrate**: The most studied athletic supplement in human history. Creatine supplies rapid ADP-to-ATP conversion molecule energy during heavy lifting, leading to a 10-15% increase in power, muscular hydration, and cerebral safety.

**Level 2: Useful but Optional**
- **Caffeine / Pre-workout**: Increases central nervous system alertness. Can assist on heavy low-motivation days but avoid using after 5:00 PM to keep sleep cycles clean.
- **Vitamin D3 & Fish Oil**: Aids bone health, joint lubrication, and natural hormone balance.

**Level 3: The Scam Stack**
- **Fat Burners**: Often just cheap extracts stacked with high caffeine to fake your heart rate.
- **Detox Teas**: Simply mild laxatives that cause transient water weight loss but do absolutely nothing for internal visceral fat cells.`,
    category: "Supplements",
    author: "Rahul Verma",
    date: "June 05, 2026",
    readTime: "6 min read",
    image: "/src/assets/images/premium_supplements_blog_1781937823166.jpg"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What are the timing schedules of the Fitness Studio?",
    answer: "Our gym is open Monday through Saturday from 5:00 AM to 10:00 PM. On Sundays, we are open for recovery sessions and general workouts from 7:00 AM to 1:00 PM."
  },
  {
    id: "faq-2",
    question: "Is there a custom separate slot and dedicated safe area for women?",
    answer: "Absolutely! We highly prioritize premium security and safety. We have dedicated women-only slots (10:00 AM to 12:30 PM and 4:00 PM to 5:30 PM) supervised by our certified female expert trainer, Pooja Saxena."
  },
  {
    id: "faq-3",
    question: "Do you offer a completely free trial session?",
    answer: "Yes, we offer a dedicated 1-day All-Access Free Trial. You can register through our online trial booking, which grants you access to weights, cardio, and a free BMI assessment on your first day."
  },
  {
    id: "faq-4",
    question: "Can I pause my membership if I have to travel out of Gola Gokarannath?",
    answer: "Yes! Membership freeze is available for up to 15 days on the 3-month plan and up to 45 days on our annual premium membership. Just inform the front desk via our priority support hotline before traveling."
  },
  {
    id: "faq-5",
    question: "Do I need to bring my own indoor shoes?",
    answer: "For hygienic and floor-safety reasons, all members must change into clean, dry indoor-only sports shoes upon entering. Street shoes worn outside are strictly forbidden inside the main workout arenas."
  },
  {
    id: "faq-6",
    question: "Are your trainers certified, and is customized nutrition planning included?",
    answer: "Yes, 100%. All our coaches are globally or nationally certified (K11, CrossFit Alliance, Gold's Gym Registered). Customized targeted nutrition and diet charts are included for free in our Standard and Premium plans, or can be added separately."
  },
  {
    id: "faq-7",
    question: "Where is the fitness facility located in Gola Gokaran Nath?",
    answer: "We are at: Trilok Giri, Mandir Road, Near The Lords Restaurant, In front of Saxena Recharge Center, Gola Gokaran Nath, Uttar Pradesh (PIN 262802). Free high-security parking is available in front for cars and bikes."
  },
  {
    id: "faq-8",
    question: "What are your sanitization and health security standards?",
    answer: "We clean all bars, benches, and handle grips with medical-grade antiseptic spray three times daily. Multiple water dispensers and clean sanitizing wipes are distributed around each zone."
  },
  {
    id: "faq-9",
    question: "What equipment brands do you use inside?",
    answer: "We use premium biomechanically modeled equipment from world-class brands (such as Jerai Fitness and Being Strong) to guarantee ultimate joint-loading angles and safety."
  },
  {
    id: "faq-10",
    question: "Can beginners join without any lifting experience?",
    answer: "Of course! Over 40% of our active community started as complete beginners. Our floor trainers will walk you through equipment usage, safe forms, and standard safety codes during your first weeks."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Amit Shukla",
    role: "Local Business Owner, Gola",
    rating: 5,
    text: "Truly premium! The atmosphere at Fitness Studio is electric. I joined under Vikram's strength coaching, and lost 14kg of stubborn fat while adding massive military strength. The space has top-notch ventilation and separate clean air condition units.",
    date: "1 month ago",
    verified: true
  },
  {
    id: "test-2",
    name: "Dr. Shubhra Mishra",
    role: "Resident Medicalist, Gola Gokarannath",
    rating: 5,
    text: "As a doctor, posture and core safety are crucial. Coach Pooja has helped me rebuild lower lumbar flexions and reverse standard sedentary shoulder slumps. The clean towels, mineral water system, and separate slots for ladies make it super convenient.",
    date: "2 weeks ago",
    verified: true
  },
  {
    id: "test-3",
    name: "Sandeep Saxena",
    role: "Software Consultant",
    rating: 5,
    text: "Hands down the best gym facility in Lakhimpur / Gola area. The CrossFit rig is incredible, the dumbbells are premium and rubberized, and the staff is intensely knowledgeable. Google reviews' 4.9 rating is 100% deserved!",
    date: "3 months ago",
    verified: true
  }
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: "trans-1",
    name: "Prashant Gupta",
    age: 28,
    goal: "Lean Muscle Reconstruction",
    duration: "6 Months",
    beforeWeight: "84 kg (31% Body Fat)",
    afterWeight: "71 kg (13% Body Fat)",
    story: "Under Vikram's strict progressive overload gym routine and calorie deficit coaching, Prashant rebuilt his abdominal core, dropping visceral waist inches while adding pure shoulder width.",
    beforeImage: "/src/assets/images/prashant_before_1781938079916.jpg",
    afterImage: "/src/assets/images/prashant_after_1781938096484.jpg"
  },
  {
    id: "trans-2",
    name: "Komal Chawla",
    age: 24,
    goal: "Post-Sedentary Core Strength",
    duration: "4 Months",
    beforeWeight: "69 kg (High stress fatigue)",
    afterWeight: "58 kg (Enthusiastic and Athletic)",
    story: "Komal joined our specialized Women's morning batch. Within 4 months of functional training and clean home cooking, she reversed severe fatigue symptoms and unlocked a high athletic stride.",
    beforeImage: "/src/assets/images/komal_before_1781938113075.jpg",
    afterImage: "/src/assets/images/komal_after_1781938128712.jpg"
  }
];
