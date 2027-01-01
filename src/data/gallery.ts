import {
  Camera,
  GraduationCap,
  Handshake,
  Heart,
  MapPin,
  PartyPopper,
  Stethoscope,
  Truck,
  type LucideIcon,
} from "lucide-react";

export interface EventCategory {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface GalleryEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  location: string;
}

export const eventCategories: EventCategory[] = [
  { value: "all", label: "All Events", icon: Camera },
  { value: "distribution", label: "Medicine Distribution", icon: Truck },
  { value: "outreach", label: "Community Outreach", icon: MapPin },
  { value: "health-voucher", label: "Health Voucher", icon: Heart },
  { value: "training", label: "Training & Capacity", icon: GraduationCap },
  { value: "partnerships", label: "Partner Events", icon: Handshake },
  { value: "uhc", label: "UHC Activities", icon: Stethoscope },
  { value: "social", label: "Social Events", icon: PartyPopper },
];

export const featuredHighlights = [
  {
    image: "/images/coach.jpg",
    title: "Staff Coaching Session",
    description: "LUKONG JULIUS leads an engaging coaching session to enhance team skills and service delivery.",
    category: "Training",
  },
  {
    image: "/images/puncture.jpg",
    title: "Field Operations",
    description: "KUH JOSEPH handles van maintenance during delivery operations, ensuring medicines reach their destinations.",
    category: "Operations",
  },
  {
    image: "/images/offload.jpg",
    title: "Medicine Delivery",
    description: "KUH JOSEPH oversees the offloading of essential medicines at community pharmacies across the region.",
    category: "Logistics",
  },
  {
    image: "/images/voucher.jpg",
    title: "Health Voucher Program",
    description: "Pregnant women receive health vouchers worth FCFA 6,000 for complete maternal care coverage.",
    category: "Health Voucher",
  },
];

export const recentActivities = [
  {
    title: "Community Health Outreach",
    description: "Our team visited remote communities to provide health education and screenings.",
    date: "Recent",
  },
  {
    title: "Staff Development Workshop",
    description: "Quarterly training to enhance service delivery and customer care skills.",
    date: "Recent",
  },
  {
    title: "Medicine Distribution",
    description: "Successful delivery of essential medicines to all 430 community pharmacies.",
    date: "Ongoing",
  },
  {
    title: "Partner Coordination Meeting",
    description: "Strategic planning with international partners for improved healthcare delivery.",
    date: "Recent",
  },
];

export const galleryEvents: GalleryEvent[] = [
  // Medicine Distribution
  {
    id: "1",
    title: "Medicine Distribution to Bamenda District",
    description: "Our logistics team successfully delivered essential medicines to 45 community pharmacies across Bamenda Health District, ensuring availability of critical healthcare supplies.",
    image: "/images/offload.jpg",
    category: "distribution",
    date: "2024",
    location: "Bamenda Health District",
  },
  {
    id: "2",
    title: "Regional Medical Store Operations",
    description: "Daily operations at our Regional Medical Store where we manage inventory for over 430 community pharmacies across the North West Region.",
    image: "/images/logistics.jpg",
    category: "distribution",
    date: "2024",
    location: "Regional Medical Store, Bamenda",
  },
  {
    id: "3",
    title: "Field Delivery Operations",
    description: "Our dedicated drivers navigate challenging terrain to ensure medicines reach even the most remote health facilities in the region.",
    image: "/images/puncture.jpg",
    category: "distribution",
    date: "2024",
    location: "North West Region",
  },
  // Community Outreach
  {
    id: "4",
    title: "Community Health Education Campaign",
    description: "Health education sessions conducted in rural communities to raise awareness about preventive healthcare and available UHC services.",
    image: "/images/front3.jpg",
    category: "outreach",
    date: "2024",
    location: "Rural Communities, NWR",
  },
  {
    id: "5",
    title: "Mobile Health Screening Program",
    description: "Our team provides free health screenings to community members, identifying health issues early and connecting people with appropriate care.",
    image: "/images/096A0583.jpg",
    category: "outreach",
    date: "2024",
    location: "Various Locations",
  },
  // Health Voucher Program
  {
    id: "6",
    title: "Health Voucher Distribution Ceremony",
    description: "Pregnant women receive their health vouchers worth FCFA 6,000, giving them access to complete maternal care from conception to 42 days after delivery.",
    image: "/images/voucher.jpg",
    category: "health-voucher",
    date: "2024",
    location: "Enrolled Health Facilities",
  },
  {
    id: "7",
    title: "Safe Delivery Under Health Voucher",
    description: "A successful delivery at one of our enrolled facilities. The Health Voucher program covers all costs including C-sections if needed.",
    image: "/images/delivery.jpg",
    category: "health-voucher",
    date: "2024",
    location: "Regional Hospital",
  },
  {
    id: "8",
    title: "Antenatal Care Sessions",
    description: "Regular antenatal visits covered by the Health Voucher program ensure healthy pregnancies and safe deliveries for mothers across the region.",
    image: "/images/magg1.jpg",
    category: "health-voucher",
    date: "2024",
    location: "Health Centers, NWR",
  },
  // Training & Capacity Building
  {
    id: "9",
    title: "Staff Development Workshop",
    description: "Quarterly training sessions to enhance the skills of our healthcare workers in customer service, inventory management, and healthcare delivery.",
    image: "/images/coach.jpg",
    category: "training",
    date: "2024",
    location: "NWRFHP Head Office",
  },
  {
    id: "10",
    title: "Pharmacy Management Training",
    description: "Capacity building program for community pharmacy managers on stock management, quality assurance, and patient counseling.",
    image: "/images/formulary.jpg",
    category: "training",
    date: "2024",
    location: "Training Center, Bamenda",
  },
  // Partner Events
  {
    id: "11",
    title: "GIZ Partnership Meeting",
    description: "Strategic coordination meeting with GIZ to strengthen healthcare delivery systems and expand coverage of essential health services.",
    image: "/images/management1.jpg",
    category: "partnerships",
    date: "2024",
    location: "Conference Room",
  },
  {
    id: "12",
    title: "Ministry of Health Coordination",
    description: "Working closely with the Ministry of Public Health to align our programs with national health priorities and policies.",
    image: "/images/head-office.jpg",
    category: "partnerships",
    date: "2024",
    location: "Ministry of Health",
  },
  // UHC Activities
  {
    id: "13",
    title: "Children Under 5 Free Consultation",
    description: "Children aged 0-5 years receiving free medical consultations and malaria treatment at enrolled government health facilities.",
    image: "/images/UHC3.jpg",
    category: "uhc",
    date: "2024",
    location: "Health Facilities, NWR",
  },
  {
    id: "14",
    title: "Hemodialysis Service Delivery",
    description: "Our hemodialysis program provides kidney patients with unlimited dialysis sessions for just FCFA 15,000 annually - a 97% cost reduction.",
    image: "/images/ndehuhc.jpg",
    category: "uhc",
    date: "2024",
    location: "Dialysis Centers",
  },
  // Social Events
  {
    id: "15",
    title: "Annual Staff Appreciation Day",
    description: "Celebrating the dedication of our team members who work tirelessly to ensure healthcare reaches every corner of the North West Region.",
    image: "/images/social1.jpg",
    category: "social",
    date: "2024",
    location: "NWRFHP Premises",
  },
  {
    id: "16",
    title: "International Women's Day Celebration",
    description: "Honoring the 18 dedicated women of NWRFHP who form the backbone of our exceptional customer service and healthcare delivery.",
    image: "/images/njamsi.JPG",
    category: "social",
    date: "2024",
    location: "NWRFHP Head Office",
  },
  {
    id: "17",
    title: "Medal Award Ceremony",
    description: "Staff members receive recognition for their outstanding contributions to healthcare delivery in the North West Region.",
    image: "/images/fonmedal1.jpg",
    category: "social",
    date: "2024",
    location: "Ceremony Hall",
  },
  {
    id: "18",
    title: "Team Building Activities",
    description: "Building stronger bonds among team members through various social and recreational activities.",
    image: "/images/social2.jpg",
    category: "social",
    date: "2024",
    location: "Various Venues",
  },
  {
    id: "19",
    title: "End of Year Celebration",
    description: "Annual celebration bringing together all staff to reflect on achievements and set goals for the coming year.",
    image: "/images/social3.jpg",
    category: "social",
    date: "2024",
    location: "NWRFHP Premises",
  },
  {
    id: "20",
    title: "Staff Social Gathering",
    description: "Regular social gatherings that strengthen team spirit and foster a positive working environment.",
    image: "/images/social4.jpg",
    category: "social",
    date: "2024",
    location: "Bamenda",
  },
];
