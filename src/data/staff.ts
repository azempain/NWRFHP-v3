import { Briefcase, Building2, Crown, Package, UserCheck, type LucideIcon } from "lucide-react";

export type StaffGroupId =
  | "administrator"
  | "heads-of-section"
  | "heads-of-unit"
  | "sub-store"
  | "general";

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  image: string;
  group: StaffGroupId;
}

export interface StaffGroup {
  id: StaffGroupId;
  icon: LucideIcon;
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
}

export const staffGroups: StaffGroup[] = [
  {
    id: "administrator",
    icon: Crown,
    badge: "Leadership",
    title: "Our",
    titleHighlight: "Administrator",
    description:
      "Leading the North West Regional Fund for Health Promotion with vision, dedication, and commitment to excellence in healthcare delivery.",
  },
  {
    id: "heads-of-section",
    icon: Building2,
    badge: "Section Leaders",
    title: "Heads of",
    titleHighlight: "Sections",
    description:
      "Our section heads oversee major operational areas, ensuring efficient coordination and delivery of services across all departments.",
  },
  {
    id: "heads-of-unit",
    icon: Briefcase,
    badge: "Unit Leaders",
    title: "Heads of",
    titleHighlight: "Units",
    description:
      "Our unit heads manage specialized departments, bringing expertise and leadership to their respective areas of responsibility.",
  },
  {
    id: "sub-store",
    icon: Package,
    badge: "Regional Operations",
    title: "Sub-Store",
    titleHighlight: "Staff",
    description:
      "Our sub-store staff ensure medicines and supplies reach communities across the North West Region through our satellite locations.",
  },
  {
    id: "general",
    icon: UserCheck,
    badge: "Our Workforce",
    title: "Dedicated",
    titleHighlight: "Staff",
    description:
      "The backbone of our operations - these dedicated professionals keep our organization running smoothly every day.",
  },
];

// One entry per person. Every page that shows a staff member reads from this list.
export const staff: StaffMember[] = [
  {
    id: "dr-richard-mbarika-fondoh",
    name: "DR. RICHARD MBARIKA FONDOH",
    role: "ADMINISTRATOR",
    image: "/images/staff/Dr. Richard Mbarika Fondoh Administrator.jpg",
    group: "administrator",
  },
  {
    id: "akumawah-margaret-gham",
    name: "Akumawah MARGARET GHAM",
    role: "HEAD OF SECTION, ADMINISTRATION AND FINANCE",
    image: "/images/staff/Akumawah Margerate Head of Section Administration and Finance.jpg",
    group: "heads-of-section",
  },
  {
    id: "umeikai-wycliff-ayaba",
    name: "UMEIKAI WYCLIFF AYABA",
    role: "HEAD OF SECTION, HEALTH PROMOTION AND PARTNERSHIP SUPPORT",
    image: "/images/ayaba.JPG",
    group: "heads-of-section",
  },
  {
    id: "mildred-kongla-njamnsi",
    name: "MILDRED KONGLA NJAMNSI",
    role: "RESOURCE MOBILISATION OFFICER",
    image: "/images/njamsi.JPG",
    group: "general",
  },
  {
    id: "ndum-sepherine-keng",
    name: "NDUM SEPHERINE KENG",
    role: "HEAD OF UNIT, FINANCE AND ACCOUNTING",
    image: "/images/ndum.JPG",
    group: "heads-of-unit",
  },
  {
    id: "ngo-perry-abongwa",
    name: "Ngo Perry Abongwa",
    role: "HEAD OF UNIT, Human Resource & Logistics",
    image: "/images/staff/perry2.jpg",
    group: "heads-of-unit",
  },
  {
    id: "ndeh-donatus-mokom",
    name: "NDEH DONATUS MOKOM",
    role: "MARKETING MANAGER",
    image: "/images/staff/Ndeh Donatus Mokom Marketing Manager.jpg",
    group: "general",
  },
  {
    id: "yembe-nlinwe-oliver",
    name: "YEMBE NLINWE OLIVER",
    role: "HEAD OF SECTION, UNIVERSAL HEALTH COVERAGE (UHC)",
    image: "/images/yembe.JPG",
    group: "heads-of-section",
  },
  {
    id: "dr-kome-becky-limyuy",
    name: "DR. KOME BECKY LIMYUY",
    role: "Regional Logistics officer-NW Contractor For USAID global Health Supply Chain Program Procurement And Supply Management project",
    image: "/images/drbecky.jpg",
    group: "general",
  },
  {
    id: "kuh-foinmbam-joseph",
    name: "KUH FOINMBAM JOSEPH",
    role: "HEAD OF UNIT - DISTRIBUTION AND SUPERVISION",
    image: "/images/staff/Kuh Joseph Head of Unit- Distribution and Supervision.jpg",
    group: "heads-of-unit",
  },
  {
    id: "ndzi-lawrence-ngaffi",
    name: "NDZI LAWRENCE NGAFFI",
    role: "HEAD OF UNIT LABORATORY",
    image: "/images/staff/Ndzi Lawrence Head of Unit Laboratory.jpg",
    group: "heads-of-unit",
  },
  {
    id: "tume-amos-nsawir",
    name: "TUME AMOS NSAWIR",
    role: "STOREKEEPER - SUBSTORE PH PROGRAMS",
    image: "/images/staff/Tume Amos Storekeeper-Substore PH Programs.jpg",
    group: "sub-store",
  },
  {
    id: "asafor-atungombi-animbom",
    name: "ASAFOR ATUNGOMBI ANIMBOM",
    role: "ADMINISTRATIVE ASSISTANT",
    image: "/images/anembum.JPG",
    group: "general",
  },
  {
    id: "fon-eveline-mundi",
    name: "FON EVELINE MUNDI",
    role: "COMPUTERISED STOCK UNIT STAFF",
    image: "/images/staff/Fon Evelyne Computerised Stock Unit Staff.jpg",
    group: "general",
  },
  {
    id: "fon-samuel-cho",
    name: "FON SAMUEL CHO",
    role: "JANITOR",
    image: "/images/staff/Fon Samuel Janitor.jpg",
    group: "general",
  },
  {
    id: "sangu-musa-shintouo",
    name: "SANGU MUSA SHINTOUO",
    role: "CHIEF DRIVER",
    image: "/images/staff/Mr Sangu Musa Chief Driver.jpg",
    group: "general",
  },
  {
    id: "ndong-samuel",
    name: "NDONG SAMUEL",
    role: "ASSISTANT HU - RMS",
    image: "/images/staff/Ndong Samuel Assistant HU - RMS.jpg",
    group: "general",
  },
  {
    id: "martina-ngenwie-akamangwa",
    name: "MARTINA NGENWIE AKAMANGWA",
    role: "SECRETARY",
    image: "/images/ngwenei.JPG",
    group: "general",
  },
  {
    id: "ngwana-alphonse",
    name: "NGWANA ALPHONSE",
    role: "DRIVER & JANITOR",
    image: "/images/ngwana.JPG",
    group: "general",
  },
  {
    id: "budzi-julius-nfor",
    name: "BUDZI JULIUS NFOR",
    role: "STOREKEEPER",
    image: "/images/nfor.JPG",
    group: "general",
  },
  {
    id: "fopa-tembong-alida",
    name: "FOPA TEMBONG ALIDA",
    role: "LABORATORY TECHNICIAN",
    image: "/images/staff/Fopa Alida Laboratory Technician.jpg",
    group: "general",
  },
  {
    id: "tamajong-divine-ambe",
    name: "TAMAJONG DIVINE AMBE",
    role: "STOREKEEPER",
    image: "/images/ambe.JPG",
    group: "general",
  },
  {
    id: "apo-jonas-amandong",
    name: "APO JONAS AMANDONG",
    role: "STOREKEEPER - RMS",
    image: "/images/staff/Apo Jonas Storekeeper-RMS.jpg",
    group: "general",
  },
  {
    id: "kwanyuy-relindis",
    name: "KWANYUY RELINDIS",
    role: "STOREKEEPER, KUMBO SUB-STORE",
    image: "/images/brenda.jpg",
    group: "sub-store",
  },
  {
    id: "comet-mbianda",
    name: "COMET MBIANDA",
    role: "DRIVER",
    image: "/images/staff/Comet Mbianda Driver.jpg",
    group: "general",
  },
  {
    id: "abahmum-denise",
    name: "ABAHMUM DENISE",
    role: "JANITOR",
    image: "/images/staff/Ambabum Denise Janitor.jpg",
    group: "general",
  },
  {
    id: "ayeni-eleen",
    name: "AYENI ELEEN",
    role: "FOCAL POINT UHC INTERVENTIONS",
    image: "/images/staff/Ayeni Eleen Focal Point UHC Interventions.jpg",
    group: "general",
  },
  {
    id: "lukong-julius",
    name: "LUKONG JULIUS",
    role: "ASSISTANT MEDICAL ADVISOR",
    image: "/images/staff/Lukong Julius Assistant Medical Advisor.jpg",
    group: "general",
  },
  {
    id: "mbah-jonathan",
    name: "MBAH JONATHAN",
    role: "DRIVER",
    image: "/images/staff/Mbah Jonathan Driver.jpg",
    group: "general",
  },
  {
    id: "zow-sheila-che",
    name: "ZOW SHEILA CHE",
    role: "SECRETARY/JANITOR, UHC",
    image: "/images/zuh.JPG",
    group: "general",
  },
  {
    id: "shaika-martha",
    name: "SHAIKA MARTHA",
    role: "STOREKEEPER",
    image: "/images/matha2.jpg",
    group: "general",
  },
  {
    id: "ibrahim-adamu",
    name: "IBRAHIM ADAMU",
    role: "STOREKEEPER - SUBSTORE PH PROGRAMS",
    image: "/images/staff/Ibrahim Adamu Storekeeper - Substore PH Programs.jpg",
    group: "sub-store",
  },
  {
    id: "foseh-renita-nchuyeke",
    name: "FOSEH RENITA NCHUYEKE",
    role: "STOREKEEPER - RMS",
    image: "/images/staff/Foseh Renita Storekeeper - RMS.jpg",
    group: "general",
  },
  {
    id: "njaibo-jaradine-chepngum",
    name: "NJAIBO JARADINE CHEPNGUM",
    role: "INTERNAL AUDITOR",
    image: "/images/staff/Njaibo Jeradine Internal Auditor.jpg",
    group: "general",
  },
  {
    id: "muma-ngum-pascaline",
    name: "MUMA NGUM PASCALINE",
    role: "CASHIER",
    image: "/images/pascaline.png",
    group: "general",
  },
  {
    id: "nfor-blaise",
    name: "NFOR BLAISE",
    role: "PHARMACY TECHNICIAN, NKAMBE SUBSTORE",
    image: "/images/blaise 1.jpg",
    group: "sub-store",
  },
  {
    id: "zoh-daniel",
    name: "ZOH DANIEL",
    role: "STOREKEEPER - RMS",
    image: "/images/staff/Zoh Daniel Storekeeper-RMS.jpg",
    group: "general",
  },
  {
    id: "kometa-promise-mbohle",
    name: "KOMETA PROMISE MBOHLE",
    role: "HEAD OF UNIT, REGIONAL MEDICAL STORE",
    image: "/images/staff/Kometa Promise Head of Unit - Regional Medical Store.jpg",
    group: "heads-of-unit",
  },
  {
    id: "nwa-ebui-marilyne",
    name: "NWA EBUI MARILYNE",
    role: "PHARMACY ADVISOR - UHC",
    image: "/images/staff/Nwa Marilyn Pharmacy Advisor-UHC.jpg",
    group: "general",
  },
  {
    id: "nkaimbi-comfort",
    name: "NKAIMBI COMFORT",
    role: "STOREKEEPER, PUBLIC HEALTH PROGRAM, ON SECONDMENT",
    image: "/images/nkambi.JPG",
    group: "general",
  },
];

export function getStaffMember(id: string): StaffMember {
  const member = staff.find((person) => person.id === id);

  if (!member) {
    throw new Error(`Unknown staff member: ${id}`);
  }

  return member;
}
