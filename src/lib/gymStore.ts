export interface TimingItem {
  label: string;
  time: string;
}

export interface TrainerCard {
  id: string;
  title: string;
  role: string;
  bio: string;
  image: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface TransformationItem {
  id: string;
  name: string;
  duration: string;
  result: string;
  beforeImage: string;
  afterImage: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tag: string;
  description: string;
  monthlyPrice: string;
  monthlySub: string;
  yearlyPrice: string;
  yearlySub: string;
  featured: boolean;
  features: string[];
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VideoReelItem {
  id: string;
  title: string;
  caption: string;
  thumbnail: string;
  videoUrl: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  size: "large" | "wide" | "normal";
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  title: string;
  text: string;
  relativeTime: string;
  source: "Google" | "Justdial";
  verified: boolean;
}

export interface OnlinePackage {
  id: string;
  name: string;
  duration: string;
  price: string;
  badge: string;
  featured: boolean;
  features: string[];
}

export interface OnlineTrainingData {
  enabled: boolean;
  headline: string;
  subheadline: string;
  trustLine: string;
  steps: { num: string; title: string; detail: string }[];
  trustPoints: string[];
  packages: OnlinePackage[];
}

export interface SponsorData {
  enabled: boolean;
  name: string;
  badge: string;
  tagline: string;
  offerCode: string;
  offerText: string;
  logoUrl: string;
  websiteUrl: string;
}

export interface LeadItem {
  id: string;
  name: string;
  phone: string;
  trainingType: "In-Gym" | "Online Coaching";
  city: string;
  goal: string;
  batch: "Morning" | "Evening" | "Flexible (Online)";
  message: string;
  status: "New" | "Contacted" | "Joined";
  createdAt: string;
}

export interface GymSiteData {
  config: {
    name: string;
    logoUrl: string;
    shortLocation: string;
    fullAddress: string;
    whatsappNumber: string;
    displayPhone: string;
    contactEmail: string;
    instagramHandle: string;
    instagramUrl: string;
    justdialUrl: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
    googleReviewWriteUrl: string;
    establishedYear: number;
    heroLine1: string;
    heroLine2: string;
    heroLine3: string;
    heroSubtitle: string;
    heroImage: string;
    editorialImage: string;
    faqImage: string;
    promoEnabled: boolean;
    promoText: string;
    overallRating: number;
    totalReviewCount: number;
    googlePlaceId: string;
    adminPasswordHash: string;
    timings: TimingItem[];
  };
  sponsor: SponsorData;
  onlineTraining: OnlineTrainingData;
  trainerName: string;
  trainerCards: TrainerCard[];
  stats: StatItem[];
  transformations: TransformationItem[];
  programs: ProgramItem[];
  plans: MembershipPlan[];
  journeySteps: JourneyStep[];
  faqs: FaqItem[];
  videoReels: VideoReelItem[];
  gallery: GalleryPhoto[];
  reviews: ReviewItem[];
  leads: LeadItem[];
  subscribers: string[];
}

export const DEFAULT_STRONG_ADMIN_PASSWORD = "FT@Nagpur#2026!";
const STORAGE_KEY = "ft_fitness_cms_v4";
const UPDATE_EVENT = "ft-fitness-cms-v4-updated";

/**
 * Deterministic salted hash — uses Web Crypto SHA-256 on HTTPS/localhost
 * with a pure-JS fallback for plain HTTP LAN testing.
 */
export async function hashPassword(password: string): Promise<string> {
  const salted = `ft-nagpur-salt::${password}`;
  if (
    typeof window !== "undefined" &&
    window.crypto &&
    window.crypto.subtle
  ) {
    try {
      const buf = new TextEncoder().encode(salted);
      const digest = await window.crypto.subtle.digest("SHA-256", buf);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // fall through to deterministic fallback
    }
  }
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < salted.length; i++) {
    const ch = salted.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `fb-${(4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16)}`;
}

export async function verifyAdminPassword(
  input: string,
  storedHash: string
): Promise<boolean> {
  const targetHash =
    storedHash && storedHash.length > 0
      ? storedHash
      : await hashPassword(DEFAULT_STRONG_ADMIN_PASSWORD);
  const candidate = await hashPassword(input);
  return candidate === targetHash;
}

export function evaluatePasswordStrength(pw: string) {
  const rules = {
    length: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  };
  const score = Object.values(rules).filter(Boolean).length;
  return {
    rules,
    score,
    isStrong: score >= 4 && rules.length,
    label: score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong",
  };
}

export const DEFAULT_GYM_DATA: GymSiteData = {
  config: {
    name: "FT FITNESS",
    logoUrl: "/images/logo.png",
    shortLocation: "Borgaon Road, Nagpur",
    fullAddress:
      "Near Dinshaw Factory Gate 2, Borgaon Road, Nagpur, Maharashtra 440013",
    whatsappNumber: "919999999999",
    displayPhone: "+91 99999 99999",
    contactEmail: "hello@ftfitnessnagpur.in",
    instagramHandle: "@ft_fitnessgym01",
    instagramUrl: "https://www.instagram.com/ft_fitnessgym01/",
    justdialUrl:
      "https://www.justdial.com/Nagpur/F-T-Fitness-Near-Dinshaw-Factory-Gate-2-Borgoan-Road/0712PX712-X712-250220143056-B9N8_BZDET",
    googleMapsEmbed:
      "https://www.google.com/maps?q=Dinshaw+Factory+Gate+2+Borgaon+Road+Nagpur+440013&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=FT+Fitness+Near+Dinshaw+Factory+Gate+2+Borgaon+Road+Nagpur+440013",
    googleReviewWriteUrl:
      "https://www.google.com/maps/search/?api=1&query=FT+Fitness+Near+Dinshaw+Factory+Gate+2+Borgaon+Road+Nagpur+440013",
    establishedYear: 2025,
    heroLine1: "Stronger.",
    heroLine2: "Healthier.",
    heroLine3: "You.",
    heroSubtitle:
      "Train in person at Nagpur's sleek dark-monochrome gym on Borgaon Road — or join 1-on-1 Online Coaching from anywhere in India.",
    heroImage:
     "/images/hero.jpeg",
    editorialImage:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80",
    faqImage:
      "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?auto=format&fit=crop&w=1200&q=80",
    promoEnabled: false,
    promoText:
      "LIMITED BATCH OFFER: Book a Free Trial or Online Discovery Call this week →",
    overallRating: 5.0,
    totalReviewCount: 4,
    googlePlaceId: "",
    adminPasswordHash: "",
    timings: [
      { label: "Morning Session", time: "5:30 AM – 11:00 AM" },
      { label: "Evening Session", time: "4:30 PM – 10:00 PM" },
      { label: "Sunday", time: "Closed / Recovery Day" },
    ],
  },
  sponsor: {
    enabled: true,
    name: "Powerstorm Nutrition",
    badge: "Official Supplement Partner",
    
    tagline:
      "100% authentic, lab-tested whey, creatine & sports nutrition powering FT Fitness athletes and online clients.",
    offerCode: "FTPOWER",
    offerText:
      "Verified batch authenticity · Ask at reception or on WhatsApp for member pricing.",
    logoUrl: "/images/powerstorm-logo.png",
    websiteUrl: "https://powerstorm.in/",
  },
  onlineTraining: {
    enabled: true,
    headline: "Train With Our Head Coach From Anywhere.",
    subheadline:
      "No generic AI PDFs. Get a real human coach from FT Fitness Nagpur designing your weekly workouts, Indian home-food macros, and lifting form checks on WhatsApp.",
    trustLine:
      "Backed by our real physical gym on Borgaon Road, Nagpur — talk face-to-face on video before you pay.",
    steps: [
      {
        num: "01",
        title: "Free 15-Min Video Assessment",
        detail:
          "Discuss your lifestyle, injuries, schedule, and whether you train at a local gym or at home.",
      },
      {
        num: "02",
        title: "Custom Plan + Indian Diet",
        detail:
          "Get workouts built around your exact equipment plus practical meals using real ghar-ka-khana (roti, dal, paneer, eggs, chicken).",
      },
      {
        num: "03",
        title: "Weekly Form Review Videos",
        detail:
          "Send clips of your squats, push-ups, or lifts on WhatsApp—our coach sends back exact posture & tempo fixes.",
      },
      {
        num: "04",
        title: "Sunday Check-Ins & Adjustments",
        detail:
          "We track weight, measurements, and strength numbers every week and update your calories or split as your body adapts.",
      },
    ],
    trustPoints: [
      "Real coach from FT Fitness Nagpur (never automated bots)",
      "100% practical Indian meals—no expensive imported ingredients",
      "Works for Gym Equipment OR Home Bodyweight setups",
      "Free 15-min video call first so you trust the plan before starting",
    ],
    packages: [
      {
        id: "on-1",
        name: "Monthly Online",
        duration: "4 Weeks",
        price: "₹2,999",
        badge: "STARTER",
        featured: false,
        features: [
          "Customized Gym or Home Workout Split",
          "Personalized Indian Diet & Macro Guide",
          "Weekly WhatsApp Form Check Reviews",
          "Direct Coach Chat Support",
        ],
      },
      {
        id: "on-2",
        name: "90-Day Transformation",
        duration: "12 Weeks",
        price: "₹7,499",
        badge: "MOST CHOSEN",
        featured: true,
        features: [
          "Everything in Monthly Online Plan",
          "Bi-Weekly Video Progress Calls",
          "Supplement Guidance (Powerstorm Nutrition)",
          "Full Habit, Travel & Plateau Adjustments",
        ],
      },
    ],
  },
  trainerName: "FT Head Coach",
  trainerCards: [
    {
      id: "t1",
      title: "Your Head Coach",
      role: "Founder & Strength Coach · FT Fitness",
      bio: "Focused on clean lifting mechanics, sustainable fat loss, and helping both in-gym Nagpur members and online coaching clients across India build lasting results.",
      image:
        "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "t2",
      title: "Calisthenics & Control",
      role: "Bodyweight Skills · Mobility Specialist",
      bio: "Learn pull-ups, dips, handstand prep, and rock-solid core stability through safe, step-by-step progressions right inside our calisthenics zone.",
      image:
        "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "t3",
      title: "Online & 1-on-1 Coaching",
      role: "Personal Transformation Coaching",
      bio: "No cookie-cutter PDFs. Get hands-on form correction, practical Indian meal habits, and honest weekly check-ins so your results actually stick.",
      image:
        "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1000&q=80",
    },
  ],
  stats: [
    { id: "s1", value: 2025, suffix: "", label: "Established in Nagpur" },
    { id: "s2", value: 4, suffix: "+", label: "Dedicated Training Zones" },
    { id: "s3", value: 100, suffix: "%", label: "In-Gym & Online Coaching" },
  ],
  transformations: [
    {
      id: "tr1",
      name: "Sample Transformation 01",
      duration: "16 Weeks · Demo Preview",
      result: "Replace with real member photo inside /admin",
      beforeImage:
        "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=900&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "tr2",
      name: "Sample Transformation 02",
      duration: "12 Weeks · Demo Preview",
      result: "Swap anytime from your phone via /admin",
      beforeImage:
        "https://images.unsplash.com/photo-1556817411-51d71c36cd87?auto=format&fit=crop&w=900&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "tr3",
      name: "Sample Transformation 03",
      duration: "20 Weeks · Demo Preview",
      result: "Strength, posture & real consistency",
      beforeImage:
        "https://images.unsplash.com/photo-1704375058325-e51b6382a95d?auto=format&fit=crop&w=900&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80",
    },
  ],
  programs: [
    {
      id: "01",
      title: "Strength & Muscle Building.",
      subtitle: "Heavy Iron · Progressive Overload",
      description:
        "Build lean strength, endurance, and solid muscle with structured barbell, dumbbell, and cable programming designed for real progress.",
      highlights: [
        "Full Olympic barbell & dumbbell racks",
        "Progressive overload guidance",
        "Strict form & injury prevention",
      ],
      image:
        "https://images.unsplash.com/photo-1556817411-51d71c36cd87?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "02",
      title: "Calisthenics & Mobility.",
      subtitle: "Bodyweight · Core · Control",
      description:
        "Unlock pull-ups, dips, better joint mobility, and explosive bodyweight control inside our dedicated calisthenics space on Borgaon Road.",
      highlights: [
        "Dedicated pull-up & dip stations",
        "Joint prep & recovery routines",
        "Skill progressions from beginner to advanced",
      ],
      image:
        "https://images.unsplash.com/photo-1704375058325-e51b6382a95d?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "03",
      title: "Weight Loss & Fat Burn.",
      subtitle: "Conditioning · Sustainable Habits",
      description:
        "Shed stubborn fat and boost stamina without crash diets—combining resistance training, high-energy circuits, and practical nutrition advice.",
      highlights: [
        "Fat-burning strength + cardio splits",
        "Simple, sustainable Indian meal guidance",
        "Regular check-ins to stay consistent",
      ],
      image:
        "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: "04",
      title: "Women's Fitness & Toning.",
      subtitle: "Safe · Welcoming · Empowering",
      description:
        "A respectful unisex environment built so women lift confidently—focused on toning, strength, posture, and sustainable energy.",
      highlights: [
        "Zero-intimidation training culture",
        "Beginner-friendly floor walkthrough",
        "Dedicated strength & core focus",
      ],
      image:
        "https://images.unsplash.com/photo-1537289150563-b7f10eee353b?auto=format&fit=crop&w=1000&q=80",
    },
  ],
  plans: [
    {
      id: "p1",
      name: "Starter",
      tag: "FLEXIBLE",
      description:
        "Perfect if you're testing the floor or getting back into a routine.",
      monthlyPrice: "₹1,500",
      monthlySub: "/ month (1 Month Plan)",
      yearlyPrice: "₹6,000",
      yearlySub: "6 Months · ₹1,000 / mo",
      featured: false,
      features: [
        "Full Unisex Gym & Floor Access",
        "Strength, Cardio & Calisthenics Zone",
        "Basic Trainer Floor Orientation",
        "Morning or Evening Batch Slot",
      ],
    },
    {
      id: "p2",
      name: "Pro",
      tag: "BEST SELLER",
      description:
        "Most popular choice to build momentum and see visible results.",
      monthlyPrice: "₹3,500",
      monthlySub: "3 Months · ₹1,166 / mo",
      yearlyPrice: "₹10,000",
      yearlySub: "12 Months · ₹833 / mo (Save 44%)",
      featured: true,
      features: [
        "Everything in Starter Plan",
        "Goal-Based Workout Split Setup",
        "Progress Check-In Every 4 Weeks",
        "1 Free Friend Day Pass Included",
      ],
    },
    {
      id: "p3",
      name: "Personal",
      tag: "1-ON-1 COACH",
      description:
        "Hands-on coaching directly with our head trainer for faster goals.",
      monthlyPrice: "₹5,500",
      monthlySub: "/ month (Personal Training)",
      yearlyPrice: "₹14,999",
      yearlySub: "3 Months Coaching Bundle",
      featured: false,
      features: [
        "Dedicated 1-on-1 Coach Supervision",
        "Custom Strength / Fat-Loss Roadmap",
        "Daily Form Correction & Pacing",
        "Priority WhatsApp Check-Ins",
      ],
    },
  ],
  journeySteps: [
    {
      number: "01",
      title: "Book Free Trial or Call",
      description:
        "Visit us on Borgaon Road or book a 15-min video call for Online Coaching before paying anything.",
    },
    {
      number: "02",
      title: "Get Your Game Plan",
      description:
        "Our coach reviews your goal, schedule, and diet to map a clear training + nutrition split.",
    },
    {
      number: "03",
      title: "Train With Focus",
      description:
        "Lift inside our clean monochrome gym or train at your own location with weekly WhatsApp form checks.",
    },
    {
      number: "04",
      title: "See & Feel Results",
      description:
        "Track heavier lifts, sharper posture, and sustainable fat loss week after week.",
    },
  ],
  faqs: [
    {
      id: "f1",
      question: "Where exactly is FT Fitness located in Nagpur?",
      answer:
        "We are right near Dinshaw Factory Gate 2, Borgaon Road, Nagpur – 440013. Easy to reach from Jafar Nagar, Gittikhadan, and surrounding areas with convenient parking.",
    },
    {
      id: "f2",
      question: "How does your Online Personal Training work?",
      answer:
        "First, we do a free 15-minute video assessment call. Then our head coach designs your custom workout (for gym OR home bodyweight) and an Indian home-food diet plan. You send workout clips on WhatsApp for form reviews, and we adjust your plan every Sunday.",
    },
    {
      id: "f3",
      question: "Is FT Fitness suitable for complete beginners and women?",
      answer:
        "100%. FT Fitness is a clean, respectful unisex gym designed so men, women, and Day-1 beginners train comfortably with full trainer guidance.",
    },
    {
      id: "f4",
      question: "Do you offer authentic supplements via Powerstorm Nutrition?",
      answer:
        "Yes! FT Fitness is sponsored by Powerstorm Nutrition. Members and online clients get guidance on genuine, lab-tested whey and essentials with special member pricing.",
    },
    {
      id: "f5",
      question: "Can I try a workout before taking a membership?",
      answer:
        "Absolutely. Book a free trial session (or free online discovery call) using the form below or tap WhatsApp.",
    },
    {
      id: "f6",
      question: "What are the gym timings?",
      answer:
        "Open Monday to Saturday with Morning (5:30 AM – 11:00 AM) and Evening (4:30 PM – 10:00 PM) sessions.",
    },
  ],
  videoReels: [
    {
      id: "v1",
      title: "Floor Tour · Borgaon Road",
      caption: "Watch @ft_fitnessgym01 atmosphere",
      thumbnail:
        "https://images.unsplash.com/photo-1561214078-f3247647fc5e?auto=format&fit=crop&w=900&q=80",
      videoUrl: "https://www.instagram.com/ft_fitnessgym01/",
    },
    {
      id: "v2",
      title: "Calisthenics & Bar Flow",
      caption: "Strength + bodyweight control",
      thumbnail:
        "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80",
      videoUrl: "https://www.instagram.com/ft_fitnessgym01/",
    },
    {
      id: "v3",
      title: "Online Form Check Demo",
      caption: "How our online clients train",
      thumbnail:
        "https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?auto=format&fit=crop&w=900&q=80",
      videoUrl: "https://www.instagram.com/ft_fitnessgym01/",
    },
  ],
  gallery: [
    {
      id: "g1",
      title: "Main Iron Floor",
      caption: "Clean, organized monochrome layout.",
      src: "https://images.unsplash.com/photo-1561214078-f3247647fc5e?auto=format&fit=crop&w=1400&q=80",
      size: "large",
    },
    {
      id: "g2",
      title: "Barbell & Rack Zone",
      caption: "Built for heavy compound lifts.",
      src: "https://images.unsplash.com/photo-1706029831385-1c89922848eb?auto=format&fit=crop&w=1200&q=80",
      size: "normal",
    },
    {
      id: "g3",
      title: "Calisthenics Rig",
      caption: "Pull-ups, dips & mobility.",
      src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80",
      size: "normal",
    },
    {
      id: "g4",
      title: "Built For Consistency",
      caption: "Morning & evening energy on Borgaon Road.",
      src: "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?auto=format&fit=crop&w=1400&q=80",
      size: "wide",
    },
    {
      id: "g5",
      title: "Unisex & Welcoming",
      caption: "Strength training for everyone.",
      src: "https://images.unsplash.com/photo-1537289150563-b7f10eee353b?auto=format&fit=crop&w=1200&q=80",
      size: "normal",
    },
    {
      id: "g6",
      title: "Personal & Online Guidance",
      caption: "Real coaching & accountability.",
      src: "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1200&q=80",
      size: "normal",
    },
  ],
  reviews: [
    {
      id: "r1",
      author: "Sample Member 1",
      rating: 5,
      title: "Best Vibe on Borgaon Road",
      text: "Replace in /admin with your real Google review! Sleek monochrome interior and clean machines.",
      relativeTime: "Sample preview",
      source: "Google",
      verified: true,
    },
    {
      id: "r2",
      author: "Sample Member 2",
      rating: 5,
      title: "Online Coaching That Actually Works",
      text: "Loved the Indian home-food diet plan and weekly WhatsApp video form checks. Zero guesswork!",
      relativeTime: "Sample preview",
      source: "Google",
      verified: true,
    },
    {
      id: "r3",
      author: "Sample Member 3",
      rating: 5,
      title: "Beginner & Women Friendly",
      text: "Very supportive head coach who corrects form properly and keeps workouts focused.",
      relativeTime: "Sample preview",
      source: "Justdial",
      verified: true,
    },
    {
      id: "r4",
      author: "Sample Member 4",
      rating: 5,
      title: "Genuine Powerstorm Supplements",
      text: "Great guidance on nutrition without pushing unnecessary products. Worth every rupee.",
      relativeTime: "Sample preview",
      source: "Google",
      verified: true,
    },
  ],
  leads: [
    {
      id: "lead-demo-1",
      name: "Demo Online Client",
      phone: "9876543210",
      trainingType: "Online Coaching",
      city: "Pune",
      goal: "Fat Loss",
      batch: "Flexible (Online)",
      message: "Want the 12-week online plan with Indian home-food diet.",
      status: "New",
      createdAt: "Demo Entry",
    },
  ],
  subscribers: [],
};

export function createWhatsAppLink(phone: string, message: string) {
  const clean = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function loadGymData(): GymSiteData {
  if (typeof window === "undefined") return DEFAULT_GYM_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GYM_DATA;
    const parsed = JSON.parse(raw) as Partial<GymSiteData>;
    return {
      ...DEFAULT_GYM_DATA,
      ...parsed,
      config: { ...DEFAULT_GYM_DATA.config, ...(parsed.config || {}) },
      sponsor: { ...DEFAULT_GYM_DATA.sponsor, ...(parsed.sponsor || {}) },
      onlineTraining: {
        ...DEFAULT_GYM_DATA.onlineTraining,
        ...(parsed.onlineTraining || {}),
      },
    };
  } catch {
    return DEFAULT_GYM_DATA;
  }
}

export function saveGymData(data: GymSiteData): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event(UPDATE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function resetGymData(): GymSiteData {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(UPDATE_EVENT));
  }
  return DEFAULT_GYM_DATA;
}

export function subscribeGymData(cb: (data: GymSiteData) => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb(loadGymData());
  window.addEventListener(UPDATE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(UPDATE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function addLead(
  lead: Omit<LeadItem, "id" | "status" | "createdAt">
): LeadItem {
  const current = loadGymData();
  const entry: LeadItem = {
    ...lead,
    id: `lead-${Date.now()}`,
    status: "New",
    createdAt: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
  saveGymData({ ...current, leads: [entry, ...current.leads] });
  return entry;
}

export function addSubscriber(emailOrPhone: string) {
  const current = loadGymData();
  const cleaned = emailOrPhone.trim();
  if (!cleaned || current.subscribers.includes(cleaned)) return;
  saveGymData({ ...current, subscribers: [cleaned, ...current.subscribers] });
}

export function compressImageFile(
  file: File,
  maxWidth = 1000,
  quality = 0.72
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}