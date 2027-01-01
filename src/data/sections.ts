import {
  Pill,
  Heart,
  Shield,
  Baby,
  Stethoscope,
  Droplets,
  GraduationCap,
  Building2,
  Megaphone,
  ClipboardCheck,
  Syringe,
  FileCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

// ============================================
// TYPES
// ============================================

export interface Program {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  fullDescription: string;
  image: string;
  features: string[];
  objectives: string[];
  beneficiaries: string[];
  activities: string[];
  sectionId: string;
}

export interface Section {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  acronym: string;
  description: string;
  fullDescription: string;
  image: string;
  programs: Program[];
}

// ============================================
// SECTIONS DATA
// ============================================

export const sections: Section[] = [
  {
    id: "ppm",
    slug: "pharmaceutical-product-management",
    title: "Pharmaceutical Product Management",
    shortTitle: "Pharmaceutical Management",
    acronym: "PPM",
    description:
      "We buy, store and check essential medicines, and supply 430 community pharmacies in the North West Region.",
    fullDescription:
      "The Pharmaceutical Product Management (PPM) section runs the medicine supply chain for the North West Region. It buys medicines centrally, stores them securely, keeps track of stock and checks quality in line with WHO standards before delivery.",
    image: "/images/096A0566.jpg",
    programs: [
      {
        id: "essential-medicines",
        slug: "essential-medicines",
        title: "Essential Medicines Supply",
        shortTitle: "Essential Medicines",
        description:
          "Essential medicines for 430 community pharmacies, in towns and in rural areas.",
        fullDescription:
          "We supply essential medicines to the North West Region through a network of 430 community pharmacies. The program covers buying, stock control, quality checks and delivery, in line with WHO standards, and keeps prices affordable.",
        image: "/images/offload.jpg",
        features: [
          "95% medicine availability rate",
          "430 community pharmacies",
          "WHO quality standards",
          "Affordable pricing for all",
          "Regular quality inspections",
        ],
        objectives: [
          "Ensure constant availability of essential medicines in all health facilities",
          "Maintain WHO quality standards across the supply chain",
          "Keep medicine prices affordable for all community members",
          "Train pharmacy staff on proper medicine handling and storage",
          "Monitor and evaluate medicine consumption patterns",
        ],
        beneficiaries: [
          "All residents of the North West Region",
          "Public and private health facilities",
          "Community health workers",
          "Pregnant women and children",
          "Patients with chronic conditions",
        ],
        activities: [
          "Centralized procurement of quality medicines",
          "Regular distribution to community pharmacies",
          "Staff training and capacity building",
          "Quality control and assurance testing",
          "Stock management and inventory control",
          "Price monitoring and regulation",
        ],
        sectionId: "ppm",
      },
      {
        id: "priority-disease-management",
        slug: "priority-disease-management",
        title: "Priority Disease Management",
        shortTitle: "Disease Management",
        description:
          "Free medicines for HIV, TB and neglected tropical diseases, with storage, stock control and pharmacy supervision.",
        fullDescription:
          "We supply medicines for HIV/AIDS, tuberculosis and neglected tropical diseases (NTDs) free of charge. We also store them securely, track stock and supervise the pharmacies that handle them.",
        image: "/images/hiv-medicines.jpg",
        features: [
          "Free medication supply",
          "Secure storage facilities",
          "Real-time inventory tracking",
          "Regular pharmacy supervision",
          "Cold chain maintenance",
          "Zero stockout policy",
        ],
        objectives: [
          "Ensure uninterrupted supply of HIV, TB, and NTD medications",
          "Maintain proper storage conditions for all sensitive medications",
          "Implement robust inventory control systems",
          "Provide regular supervision and support to pharmacies",
          "Achieve zero stockouts for priority disease medications",
        ],
        beneficiaries: [
          "Persons living with HIV/AIDS",
          "TB patients",
          "Patients with Neglected Tropical Diseases",
          "Health facilities handling priority disease medications",
          "Pharmacy staff requiring training",
        ],
        activities: [
          "Procurement and distribution of free medications",
          "Temperature-controlled storage management",
          "Monthly inventory reconciliation",
          "Quarterly pharmacy supervision visits",
          "Staff training on medication handling",
          "Reporting and data management",
        ],
        sectionId: "ppm",
      },
      {
        id: "quality-control",
        slug: "quality-control",
        title: "Quality Control",
        shortTitle: "Quality Control",
        description:
          "Checks on medicines before they reach patients.",
        fullDescription:
          "We assess the quality of the medicines NWRFHP distributes through laboratory testing and facility inspections. This protects patients from substandard and counterfeit medicines.",
        image: "/images/096A0583.jpg",
        features: [
          "Laboratory testing protocols",
          "Facility inspection programs",
          "Counterfeit detection systems",
          "Batch tracking and traceability",
          "WHO prequalification standards",
          "Regular quality audits",
        ],
        objectives: [
          "Test all incoming medicines before distribution",
          "Maintain WHO prequalification standards",
          "Detect and prevent counterfeit medications",
          "Ensure proper storage conditions in all facilities",
          "Train staff on quality assurance protocols",
        ],
        beneficiaries: [
          "All patients receiving medications",
          "Health facilities and pharmacies",
          "Healthcare providers",
          "The general public",
          "Regulatory authorities",
        ],
        activities: [
          "Pre-distribution quality testing",
          "Random sampling and laboratory analysis",
          "Facility compliance inspections",
          "Staff training on quality standards",
          "Documentation and reporting",
          "Corrective action implementation",
        ],
        sectionId: "ppm",
      },
    ],
  },
  {
    id: "hpps",
    slug: "health-promotion-partnership-support",
    title: "Health Promotion and Partnership Support",
    shortTitle: "Health Promotion",
    acronym: "HPPS",
    description:
      "We train health workers, support community health committees and run health education.",
    fullDescription:
      "The Health Promotion and Partnership Support (HPPS) section trains health workers, supports the committees that link communities to health services, and runs health awareness campaigns.",
    image: "/images/front2.jpg",
    programs: [
      {
        id: "training-refresher-courses",
        slug: "training-refresher-courses",
        title: "Training and Refresher Courses",
        shortTitle: "Training Programs",
        description:
          "Courses for pharmacy assistants, pharmacy technicians and other health workers.",
        fullDescription:
          "New pharmacy assistants and technicians receive initial training. Staff already in post take refresher courses on good practice, new medicines and changes in health protocols.",
        image: "/images/management1.jpg",
        features: [
          "PA and PT certification programs",
          "Annual refresher courses",
          "Practical skills workshops",
          "Online learning modules",
          "Competency assessments",
          "Continuing education credits",
        ],
        objectives: [
          "Train all pharmacy assistants and technicians to certification level",
          "Provide annual refresher courses to maintain competency",
          "Update staff on new medications and protocols",
          "Build capacity for quality pharmaceutical services",
          "Assess and certify competency levels",
        ],
        beneficiaries: [
          "Pharmacy Assistants (PA)",
          "Pharmacy Technicians (PT)",
          "Community health workers",
          "Health facility managers",
          "New healthcare recruits",
        ],
        activities: [
          "Initial certification training programs",
          "Annual refresher course delivery",
          "Practical skills workshops",
          "Competency testing and assessment",
          "Training material development",
          "Trainer capacity building",
        ],
        sectionId: "hpps",
      },
      {
        id: "decentralization-healthcare",
        slug: "decentralization-healthcare",
        title: "Decentralisation of Healthcare",
        shortTitle: "Decentralisation",
        description:
          "Health committees and regular meetings that give communities a say in how their health services are run.",
        fullDescription:
          "Community health committees, district health management teams and joint planning sessions bring local needs into decisions about health services.",
        image: "/images/ndehuhc.jpg",
        features: [
          "Community health committees",
          "District dialogue structures",
          "Participatory planning processes",
          "Local health governance",
          "Community feedback mechanisms",
          "Partnership coordination",
        ],
        objectives: [
          "Establish health committees in all communities",
          "Create effective dialogue structures at all levels",
          "Enable participatory health planning",
          "Strengthen local health governance",
          "Facilitate community feedback and response",
        ],
        beneficiaries: [
          "Local communities",
          "Community health committees",
          "District health management teams",
          "Local government authorities",
          "Civil society organizations",
        ],
        activities: [
          "Formation of community health committees",
          "Regular dialogue meetings",
          "Participatory needs assessments",
          "Joint planning sessions",
          "Monitoring and evaluation",
          "Capacity building for local leaders",
        ],
        sectionId: "hpps",
      },
      {
        id: "awareness-behavior-change",
        slug: "awareness-behavior-change",
        title: "Awareness and Behavior Change",
        shortTitle: "Health Awareness",
        description:
          "Health education and printed materials that help people prevent disease.",
        fullDescription:
          "We produce and distribute health education materials and run awareness campaigns in communities. Topics range from hygiene to family planning.",
        image: "/images/UHC3.jpg",
        features: [
          "Health education materials",
          "Community awareness campaigns",
          "Radio and media programs",
          "School health initiatives",
          "Door-to-door education",
          "Health promotion events",
        ],
        objectives: [
          "Increase health awareness in all communities",
          "Promote healthy behaviors and disease prevention",
          "Distribute health education materials widely",
          "Reduce stigma around health conditions",
          "Empower communities with health knowledge",
        ],
        beneficiaries: [
          "General population",
          "School children and youth",
          "Women and mothers",
          "Community leaders",
          "Vulnerable populations",
        ],
        activities: [
          "Development of IEC materials",
          "Community health campaigns",
          "Radio health programs",
          "School health education",
          "Health promotion events",
          "Distribution of health materials (HM)",
        ],
        sectionId: "hpps",
      },
    ],
  },
  {
    id: "uhc1",
    slug: "universal-health-coverage",
    title: "Universal Health Coverage Phase 1",
    shortTitle: "Health Coverage",
    acronym: "UHC1",
    description:
      "Free and subsidised care, so that cost does not stop people from getting treatment.",
    fullDescription:
      "Universal Health Coverage Phase 1 (UHC1) helps residents of the North West Region get care without financial hardship. It combines health insurance, subsidised services and free care.",
    image: "/images/UHC4.jpg",
    programs: [
      {
        id: "health-insurance-schemes",
        slug: "health-insurance-schemes",
        title: "Health Insurance Schemes",
        shortTitle: "Health Insurance",
        description:
          "Free care for children under 5 at health facilities across the North West Region.",
        fullDescription:
          "The program starts with the youngest patients. Children under 5 receive free care at health facilities in the region, so families do not have to delay treatment because of cost.",
        image: "/images/front4.jpg",
        features: [
          "Free care for children under 5",
          "All facilities in the region",
          "No enrollment fees",
          "Immediate eligibility",
        ],
        objectives: [
          "Provide free healthcare for all children under 5",
          "Eliminate financial barriers to child healthcare",
          "Reduce child mortality and morbidity",
          "Ensure equitable access across all districts",
          "Build sustainable health financing mechanisms",
        ],
        beneficiaries: [
          "All children aged 0-5 years",
          "Families with young children",
          "Low-income households",
          "Rural and underserved communities",
          "Health facilities providing pediatric care",
        ],
        activities: [
          "Patient registration and verification",
          "Service provision at all facilities",
          "Claims processing and reimbursement",
          "Quality assurance monitoring",
          "Community awareness campaigns",
          "Partnership with health facilities",
        ],
        sectionId: "uhc1",
      },
      {
        id: "hemodialysis-services",
        slug: "hemodialysis-services",
        title: "Hemodialysis Services",
        shortTitle: "Hemodialysis",
        description:
          "Dialysis at the Regional Hospital Bamenda for one yearly fee.",
        fullDescription:
          "Patients with kidney disease pay FCFA 15,000 a year for dialysis at the Regional Hospital Bamenda. The normal cost is FCFA 520,000, so they pay 97% less.",
        image: "/images/head-office.jpg",
        features: [
          "FCFA 15,000 annual cost",
          "97% cost reduction",
          "Unlimited sessions",
          "Specialist doctors",
        ],
        objectives: [
          "Make dialysis affordable for all kidney patients",
          "Reduce mortality from kidney failure",
          "Provide quality dialysis services",
          "Ensure continuous treatment access",
          "Train specialized healthcare staff",
        ],
        beneficiaries: [
          "Patients with chronic kidney disease",
          "Patients requiring acute dialysis",
          "Low-income kidney patients",
          "Patients from rural areas",
        ],
        activities: [
          "Hemodialysis sessions",
          "Patient registration and enrollment",
          "Medical consultations",
          "Laboratory services",
          "Nutrition counseling",
          "Patient support groups",
        ],
        sectionId: "uhc1",
      },
      {
        id: "maternal-child-health",
        slug: "maternal-child-health",
        title: "Maternal and Child Health",
        shortTitle: "Maternal Health",
        description:
          "Antenatal care, delivery and care after birth, paid for with the Health Voucher.",
        fullDescription:
          "With the Health Voucher, a pregnant woman pays FCFA 6,000 for antenatal care, delivery and care after birth. The aim is for every mother to have skilled care during pregnancy and childbirth.",
        image: "/images/delivery.jpg",
        features: [
          "FCFA 6,000 Health Voucher",
          "4 antenatal visits covered",
          "Safe delivery services",
          "Emergency obstetric care",
          "42-day postnatal coverage",
          "C-section coverage",
        ],
        objectives: [
          "Reduce maternal mortality rates",
          "Increase facility-based deliveries",
          "Ensure comprehensive antenatal care",
          "Provide emergency obstetric services",
          "Support postnatal recovery",
        ],
        beneficiaries: [
          "Pregnant women",
          "Newborns up to 42 days",
          "Lactating mothers",
          "Women of reproductive age",
          "Families expecting children",
        ],
        activities: [
          "Health Voucher registration and distribution",
          "Antenatal clinic services",
          "Safe delivery and C-section services",
          "Postnatal care and monitoring",
          "Emergency referral services",
          "Health education for mothers",
        ],
        sectionId: "uhc1",
      },
      {
        id: "free-hiv-tb-services",
        slug: "free-hiv-tb-services",
        title: "Free HIV and TB Services",
        shortTitle: "HIV/TB Services",
        description:
          "Free consultations, tests and medicines for people with HIV/AIDS or tuberculosis.",
        fullDescription:
          "People living with HIV/AIDS or tuberculosis receive testing, counselling, medicines and regular consultations at no cost. This includes ARVs for HIV and the full course of TB treatment.",
        image: "/images/096A0599.jpg",
        features: [
          "Free HIV testing and counseling",
          "Free ARV medications",
          "Free TB treatment",
          "Regular consultations",
          "Support services",
          "Prevention programs",
        ],
        objectives: [
          "Provide free treatment for all HIV/AIDS patients",
          "Ensure free TB treatment and follow-up care",
          "Achieve high treatment adherence rates",
          "Eliminate mother-to-child HIV transmission",
          "Reduce new infections through prevention",
        ],
        beneficiaries: [
          "Persons living with HIV/AIDS",
          "TB patients",
          "HIV-exposed infants",
          "Key populations",
          "Healthcare workers",
        ],
        activities: [
          "Free HIV testing and counseling",
          "ARV distribution and monitoring",
          "TB directly observed therapy",
          "Prevention of mother-to-child transmission",
          "Community awareness campaigns",
          "Patient support groups",
        ],
        sectionId: "uhc1",
      },
    ],
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getSection = (slug: string): Section | undefined => {
  return sections.find((s) => s.slug === slug);
};

export const getSectionById = (id: string): Section | undefined => {
  return sections.find((s) => s.id === id);
};

export const getAllSections = (): Section[] => {
  return sections;
};

export const getProgram = (slug: string): Program | undefined => {
  for (const section of sections) {
    const program = section.programs.find((p) => p.slug === slug);
    if (program) return program;
  }
  return undefined;
};

export const getProgramWithSection = (
  slug: string
): { program: Program; section: Section } | undefined => {
  for (const section of sections) {
    const program = section.programs.find((p) => p.slug === slug);
    if (program) return { program, section };
  }
  return undefined;
};

export const getAllPrograms = (): Program[] => {
  return sections.flatMap((s) => s.programs);
};

export const getProgramsBySection = (sectionId: string): Program[] => {
  const section = sections.find((s) => s.id === sectionId);
  return section ? section.programs : [];
};
