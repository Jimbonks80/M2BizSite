import {
  Snowflake,
  Flame,
  Wind,
  Wrench,
  ShieldCheck,
  Home,
  Tag,
  Clock,
  type LucideIcon,
} from "lucide-react";

export const business = {
  name: "M Squared Heating and Air",
  shortName: "M Squared",
  tagline: "Comfort, squared.",
  phone: "(704) 929-8642",
  phoneHref: "tel:+17049298642",
  email: "matt@m2heatingandair.com",
  emailHref: "mailto:matt@m2heatingandair.com",
  city: "Huntersville",
  state: "NC",
  hours: "Mon–Fri 8a–6p",
  licenseLabel: "License # placeholder",
} as const;

export type Service = {
  slug: "cooling" | "heating" | "heat-pumps" | "maintenance-plans";
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "cooling",
    title: "Cooling",
    description:
      "Fast, honest AC repair and high-efficiency installations to keep your home comfortable through Carolina summers.",
    icon: Snowflake,
  },
  {
    slug: "heating",
    title: "Heating",
    description:
      "Furnace tune-ups, repairs, and replacements done right the first time so you stay warm when it counts.",
    icon: Flame,
  },
  {
    slug: "heat-pumps",
    title: "Heat Pumps",
    description:
      "Expert heat pump service and installation — the most efficient way to heat and cool a North Carolina home.",
    icon: Wind,
  },
  {
    slug: "maintenance-plans",
    title: "Maintenance Plans",
    description:
      "Seasonal tune-ups and priority service plans that extend equipment life and prevent breakdowns.",
    icon: Wrench,
  },
];

export type TrustPillar = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const trustPillars: TrustPillar[] = [
  {
    title: "Licensed & Insured",
    description: "Fully licensed NC HVAC contractor with full liability coverage.",
    icon: ShieldCheck,
  },
  {
    title: "Local & Family-Owned",
    description: "Headquartered in Huntersville and owned by your neighbors.",
    icon: Home,
  },
  {
    title: "Upfront Pricing",
    description: "Flat-rate quotes before we start. No surprises on the invoice.",
    icon: Tag,
  },
  {
    title: "Fast Response Times",
    description: "Same-day service whenever possible. We respect your schedule.",
    icon: Clock,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  town: string;
  rating: 5;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "M Squared had our AC running again within a few hours of the call. Honest pricing and a tech who actually explained what was wrong.",
    name: "Sarah K.",
    town: "Cornelius",
    rating: 5,
  },
  {
    quote:
      "Replaced our 18-year-old system with a new heat pump. Crew was on time, clean, and the new unit cut our energy bill noticeably.",
    name: "Mike R.",
    town: "Huntersville",
    rating: 5,
  },
  {
    quote:
      "Signed up for the maintenance plan and never regretted it. They catch things before they become emergencies.",
    name: "Linda P.",
    town: "Davidson",
    rating: 5,
  },
];

export const serviceAreas = [
  "Huntersville",
  "Cornelius",
  "Davidson",
  "Charlotte",
  "Denver",
  "Mooresville",
  "Troutman",
  "Concord",
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "How often should I service my HVAC system?",
    answer:
      "Twice a year is the rule of thumb — once before cooling season and once before heating season. Regular tune-ups extend equipment life, keep efficiency up, and catch small problems before they turn into emergencies.",
  },
  {
    question: "Do you offer financing?",
    answer:
      "Yes. We offer flexible financing options on system replacements and major repairs. Ask us about current programs when you schedule your estimate.",
  },
  {
    question: "Do you service my area?",
    answer:
      "We serve Huntersville, Cornelius, Davidson, Charlotte, Denver, Mooresville, Troutman, Concord, and the surrounding Lake Norman area. If you're not sure, give us a call.",
  },
  {
    question: "What brands do you work with?",
    answer:
      "We service all major HVAC brands and install premium systems from manufacturers like Trane, Carrier, and Rheem. We'll recommend the right equipment for your home and budget.",
  },
  {
    question: "How fast can you respond to an emergency?",
    answer:
      "Same-day service is our goal whenever possible. Call (704) 929-8642 and we'll get you on the schedule fast.",
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Service Area", href: "#service-area" },
  { label: "FAQ", href: "#faq" },
] as const;
