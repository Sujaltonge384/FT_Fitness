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

export interface LeadItem {
  id: string;
  name: string;
  phone: string;
  goal: string;
  batch: "Morning" | "Evening";
  message: string;
  status: "New" | "Contacted" | "Joined";
  createdAt: string;
}

export interface GymSiteData {
  config: {
    name: string;
    logoUrl: string; // Optional: "/images/logo.png" or uploaded data URL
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
    timings: TimingItem[];
  };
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

export const DEFAULT_ADMIN_PIN = "admin123";
const STORAGE_KEY = "ft_fitness_cms_v3";
const UPDATE_EVENT = "ft-fitness-cms-v3-updated";

export const DEFAULT_GYM_DATA: GymSiteData = {
  config: {
    name: "FT FITNESS",
    logoUrl: "/images/logo.png", // Drop your file at public/images/logo.png and set "/images/logo.png" here or upload in /admin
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
      "Train at Nagpur's sleek dark-monochrome gym near Dinshaw Factory Gate 2, Borgaon Road. Strength, calisthenics, fat loss & personal coaching under one roof.",
    heroImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=85",
    editorialImage:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80",
    faqImage:
      "https://images.unsplash.com/photo-1537289150563-b7f10eee353b?auto=format&fit=crop&w=1200&q=80",
    promoEnabled: false,
    promoText:
      "LIMITED BATCH OFFER: Book a Free Trial this week & unlock founding-member pricing →",
    overallRating: 5.0,
    totalReviewCount: 4,
    googlePlaceId: "",
    timings: [
      { label: "Morning Session", time: "5:30 AM – 11:00 AM" },
      { label: "Evening Session", time: "4:30 PM – 10:00 PM" },
      { label: "Sunday", time: "Closed / Recovery Day" },
    ],
  },
  // Single Gym Trainer displayed with 3 swipable/stackable photo cards!
  trainerName: "FT Head Coach",
  trainerCards: [
    {
      id: "t1",
      title: "Your Head Coach",
      role: "Founder & Strength Coach · FT Fitness",
      bio: "Focused on clean lifting mechanics, sustainable fat loss, and helping every member in Nagpur build genuine confidence on the floor—from Day-1 beginners to serious athletes.",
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
      title: "1-on-1 Form & Guidance",
      role: "Personal Transformation Coaching",
      bio: "No cookie-cutter PDFs. Get hands-on form correction, practical Nagpur-friendly diet habits, and honest weekly check-ins so your results actually stick.",
      image:
        "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1000&q=80",
    },
  ],
  stats: [
    { id: "s1", value: 2025, suffix: "", label: "Established in Nagpur" },
    { id: "s2", value: 4, suffix: "+", label: "Dedicated Training Zones" },
    { id: "s3", value: 6, suffix: " Days", label: "Morning & Evening Slots" },
  ],
  // Sample placeholder pairs — replace in /admin with real consenting member transformations!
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
      description: "Perfect if you're testing the floor or getting back into a routine.",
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
      description: "Most popular choice to build momentum and see visible results.",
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
      description: "Hands-on coaching directly with our head trainer for faster goals.",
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
      title: "Book Your Free Trial",
      description:
        "Pick morning or evening batch and experience the gym floor in person before paying a single rupee.",
    },
    {
      number: "02",
      title: "Get Your Game Plan",
      description:
        "Our coach reviews your goal, schedule, and current fitness level to map a clear workout routine.",
    },
    {
      number: "03",
      title: "Train With Focus",
      description:
        "Walk into a sharp, clutter-free dark monochrome gym built for discipline and consistent progress.",
    },
    {
      number: "04",
      title: "See & Feel Results",
      description:
        "Track heavier lifts, better energy, sharper posture, and visible transformation week after week.",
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
      question: "Is FT Fitness suitable for complete beginners?",
      answer:
        "100%. Our head trainer walks you through every machine, safe lifting posture, and a simple starter routine so you never feel lost on Day 1.",
    },
    {
      id: "f3",
      question: "Is it a unisex and women-friendly gym?",
      answer:
        "Yes! FT Fitness is a clean, respectful unisex gym designed so both men and women can train comfortably in morning or evening batches.",
    },
    {
      id: "f4",
      question: "Do you offer calisthenics and personal training?",
      answer:
        "Yes—we have dedicated bodyweight/calisthenics equipment for pull-ups, dips, and core skills, plus optional 1-on-1 personal coaching.",
    },
    {
      id: "f5",
      question: "Can I try a workout before taking a membership?",
      answer:
        "Absolutely. Book a free trial session using the form below or tap WhatsApp to visit at your preferred timing.",
    },
    {
      id: "f6",
      question: "What are the gym timings?",
      answer:
        "Open Monday to Saturday with Morning (5:30 AM – 11:00 AM) and Evening (4:30 PM – 10:00 PM) sessions. Confirm holiday timings on WhatsApp.",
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
      title: "Evening Lift Energy",
      caption: "Inside the iron zone",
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
      title: "Personal Guidance",
      caption: "Real coaching & accountability.",
      src: "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1200&q=80",
      size: "normal",
    },
  ],
  // Sample placeholder review cards — swap with real Google / Justdial reviews inside /admin!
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
      title: "Amazing Calisthenics Setup",
      text: "Auto-sync real Google reviews with /api/google-reviews or paste member feedback directly from /admin.",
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
      title: "Worth Every Rupee",
      text: "Easy parking near Dinshaw Factory Gate 2 and disciplined morning crowd.",
      relativeTime: "Sample preview",
      source: "Google",
      verified: true,
    },
  ],
  leads: [
    {
      id: "lead-demo-1",
      name: "Demo Inquiry",
      phone: "9876543210",
      goal: "Muscle Gain",
      batch: "Evening",
      message: "Want to check the floor & timings around 7 PM.",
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