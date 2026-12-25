export const GYM_CONFIG = {
  name: "FT FITNESS",
  tagline: "Built in Iron. Refined in Silence.",
  shortLocation: "Borgaon Road, Nagpur",
  fullAddress:
    "Near Dinshaw Factory Gate 2, Borgaon Road, Nagpur, Maharashtra 440013",
  // Replace with the gym owner's real WhatsApp number (include 91, no + or spaces)
  whatsappNumber: "919999999999",
  displayPhone: "+91 99999 99999",
  instagramHandle: "@ft_fitnessgym01",
  instagramUrl: "https://www.instagram.com/ft_fitnessgym01/",
  justdialUrl:
    "https://www.justdial.com/Nagpur/F-T-Fitness-Near-Dinshaw-Factory-Gate-2-Borgoan-Road/0712PX712-X712-250220143056-B9N8_BZDET",
  googleMapsEmbed:
    "https://www.google.com/maps?q=Dinshaw+Factory+Gate+2+Borgaon+Road+Nagpur+440013&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=FT+Fitness+Near+Dinshaw+Factory+Gate+2+Borgaon+Road+Nagpur+440013",
  // Update with exact timings from the gym owner
  timings: [
    { label: "Morning Session", time: "5:30 AM – 11:00 AM" },
    { label: "Evening Session", time: "4:30 PM – 10:00 PM" },
    { label: "Sunday", time: "Closed / Recovery Day" },
  ],
  establishedYear: 2025,
};

export function createWhatsAppLink(message: string) {
  return `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

// Replace these stock monochrome-ready photos with real FT Fitness shots anytime!
export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=85";

export const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=80";

export const MARQUEE_ITEMS = [
  "STRENGTH TRAINING",
  "CALISTHENICS",
  "WOMEN'S FITNESS",
  "UNISEX FLOOR",
  "PERSONAL COACHING",
  "FREE WEIGHTS",
  "BORGAON ROAD NAGPUR",
];

export const STATS = [
  { value: 2025, suffix: "", label: "Established in Nagpur" },
  { value: 4, suffix: "+", label: "Dedicated Training Zones" },
  { value: 6, suffix: " Days", label: "Morning & Evening Slots" },
  { value: 100, suffix: "%", label: "Unisex & Women-Friendly" },
];

export const PROGRAMS = [
  {
    id: "01",
    title: "Strength & Free Weights",
    subtitle: "Heavy Iron · Machines · Hypertrophy",
    description:
      "Full range of dumbbells, barbells, cable stacks, and progressive-overload racks engineered for serious muscle and raw strength.",
    highlights: ["Olympic Barbells", "Full Dumbbell Rack", "Isolation Machines"],
    image:
      "https://images.unsplash.com/photo-1556817411-51d71c36cd87?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "02",
    title: "Calisthenics & Bodyweight",
    subtitle: "Control · Mobility · Core Power",
    description:
      "Master pull-ups, dips, handstands, and explosive bodyweight skill work on dedicated bars built to unlock athletic control.",
    highlights: ["Pull-Up & Dip Stations", "Core Conditioning", "Mobility Work"],
    image:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "03",
    title: "Women's Fitness & Toning",
    subtitle: "Safe · Supportive · Results-Driven",
    description:
      "A respectful, motivating unisex space where women lift confidently—focused on toning, fat loss, strength, and posture.",
    highlights: ["Zero-Intimidation Vibe", "Beginner Guidance", "Glute & Core Focus"],
    image:
      "https://images.unsplash.com/photo-1537289150563-b7f10eee353b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "04",
    title: "Personal Training & Fat Loss",
    subtitle: "1-on-1 Coaching · Form · Accountability",
    description:
      "Structured workout programming, form correction, and habit coaching tailored to your schedule, body type, and real-life goals.",
    highlights: ["Custom Workout Splits", "Form & Safety Coaching", "Progress Check-Ins"],
    image:
      "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1400&q=80",
  },
];

export const GOAL_PLANS = [
  {
    id: "beginner",
    label: "Beginners",
    headline: "Your first month, zero confusion.",
    summary:
      "Walking into a gym for the first time shouldn't feel intimidating. Our floor trainers guide you through machine setups, safe form, and a simple 4-day starter split so you build confidence fast.",
    points: [
      "Day-1 orientation & posture check",
      "Simple full-body strength foundation",
      "Friendly support every single session",
    ],
    recommended: "3-Month Foundation Plan",
    image:
      "https://images.unsplash.com/photo-1561214078-f3247647fc5e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "fatloss",
    label: "Fat Loss",
    headline: "Burn fat while keeping your strength.",
    summary:
      "No crash routines—combine smart resistance training with high-energy conditioning circuits and practical nutrition habits designed for Nagpur lifestyles.",
    points: [
      "Strength + metabolic conditioning mix",
      "Sustainable fat-loss pacing",
      "Weekly consistency & measurement tracking",
    ],
    recommended: "6-Month Transformation Plan",
    image:
      "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "muscle",
    label: "Muscle Gain",
    headline: "Clean form. Progressive overload. Real size.",
    summary:
      "Build lean muscle with structured push/pull/legs or upper/lower programming, solid free-weight stations, and serious training energy around you.",
    points: [
      "Heavy compound lift stations",
      "Targeted hypertrophy accessories",
      "Focused iron-first monochrome environment",
    ],
    recommended: "12-Month Athlete Plan",
    image:
      "https://images.unsplash.com/photo-1605296867724-fa87a8ef53fd?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "calisthenics",
    label: "Calisthenics",
    headline: "Own your bodyweight. Unlock new skills.",
    summary:
      "Progress from your first strict pull-up to weighted dips, L-sits, muscle-ups, and rock-solid core control inside a dedicated bodyweight space.",
    points: [
      "Pull-up, dip & bar skill progressions",
      "Joint prep, shoulder & wrist mobility",
      "Athletic strength without bulk",
    ],
    recommended: "3-Month Skill Builder Plan",
    image:
      "https://images.unsplash.com/photo-1704375058325-e51b6382a95d?auto=format&fit=crop&w=1400&q=80",
  },
];

export const GALLERY_PHOTOS = [
  {
    title: "The Main Iron Floor",
    caption: "Clean, organized layout built for distraction-free sets.",
    src: "https://images.unsplash.com/photo-1561214078-f3247647fc5e?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Heavy Barbell Zone",
    caption: "Knurled steel, calibrated plates, and raw monochrome focus.",
    src: "https://images.unsplash.com/photo-1706029831385-1c89922848eb?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Calisthenics Rig",
    caption: "Master pull-ups, dips, and static holds.",
    src: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Built For Consistency",
    caption: "Morning discipline & evening energy right off Borgaon Road.",
    src: "https://images.unsplash.com/photo-1526405098960-78ccf7a1dbd6?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    title: "Strength For Everyone",
    caption: "Men's, women's & unisex training under one roof.",
    src: "https://images.unsplash.com/photo-1537289150563-b7f10eee353b?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "One-on-One Guidance",
    caption: "Smart form checks and real accountability.",
    src: "https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-1 md:row-span-1",
  },
];

// Placeholder demo rates — replace with the owner's actual membership pricing!
export const MEMBERSHIP_PLANS = [
  {
    duration: "1 Month",
    tag: "Trial Starter",
    price: "₹1,500",
    period: "/ month",
    featured: false,
    features: [
      "Full Unisex Gym & Floor Access",
      "Strength, Cardio & Calisthenics Zone",
      "Basic Floor Trainer Guidance",
      "Morning or Evening Batch Access",
    ],
  },
  {
    duration: "3 Months",
    tag: "Most Popular",
    price: "₹3,500",
    period: "₹1,166 / mo",
    featured: true,
    features: [
      "Everything in 1-Month Plan",
      "Starter Workout Split Consultation",
      "Progress Check-In Every 4 Weeks",
      "Bring a Friend for 1 Free Day Pass",
    ],
  },
  {
    duration: "6 Months",
    tag: "Best For Results",
    price: "₹6,000",
    period: "₹1,000 / mo",
    featured: false,
    features: [
      "Everything in 3-Month Plan",
      "Goal-Based Routine Updates",
      "Calisthenics & Mobility Guidance",
      "Priority Batch Flexibility",
    ],
  },
  {
    duration: "12 Months",
    tag: "Ultimate Value",
    price: "₹10,000",
    period: "₹833 / mo",
    featured: false,
    features: [
      "Full Year Unlimited Access",
      "Quarterly Transformation Reviews",
      "Free Membership Freeze (15 Days)",
      "Lowest Effective Monthly Rate",
    ],
  },
];