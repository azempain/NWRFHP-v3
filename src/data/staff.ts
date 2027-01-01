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
  title: string;
}

export const staffGroups: StaffGroup[] = [
  { id: "administrator", title: "Administrator" },
  { id: "heads-of-section", title: "Heads of section" },
  { id: "heads-of-unit", title: "Heads of unit" },
  { id: "sub-store", title: "Sub-store staff" },
  { id: "general", title: "Staff" },
];

// One entry per person. Every page that shows a staff member reads from this list.
export const staff: StaffMember[] = [
  {
    id: "dr-richard-mbarika-fondoh",
    name: "Dr. Richard Mbarika Fondoh",
    role: "Administrator",
    image: "/images/staff/Dr. Richard Mbarika Fondoh Administrator.jpg",
    group: "administrator",
  },
  {
    id: "akumawah-margaret-gham",
    name: "Akumawah Margaret Gham",
    role: "Head of Section, Administration and Finance",
    image: "/images/staff/Akumawah Margerate Head of Section Administration and Finance.jpg",
    group: "heads-of-section",
  },
  {
    id: "umeikai-wycliff-ayaba",
    name: "Umeikai Wycliff Ayaba",
    role: "Head of Section, Health Promotion and Partnership Support",
    image: "/images/ayaba.JPG",
    group: "heads-of-section",
  },
  {
    id: "mildred-kongla-njamnsi",
    name: "Mildred Kongla Njamnsi",
    role: "Resource Mobilisation Officer",
    image: "/images/njamsi.JPG",
    group: "general",
  },
  {
    id: "ndum-sepherine-keng",
    name: "Ndum Sepherine Keng",
    role: "Head of Unit, Finance and Accounting",
    image: "/images/ndum.JPG",
    group: "heads-of-unit",
  },
  {
    id: "ngo-perry-abongwa",
    name: "Ngo Perry Abongwa",
    role: "Head of Unit, Human Resource & Logistics",
    image: "/images/staff/perry2.jpg",
    group: "heads-of-unit",
  },
  {
    id: "ndeh-donatus-mokom",
    name: "Ndeh Donatus Mokom",
    role: "Marketing Manager",
    image: "/images/staff/Ndeh Donatus Mokom Marketing Manager.jpg",
    group: "general",
  },
  {
    id: "yembe-nlinwe-oliver",
    name: "Yembe Nlinwe Oliver",
    role: "Head of Section, Universal Health Coverage (UHC)",
    image: "/images/yembe.JPG",
    group: "heads-of-section",
  },
  {
    id: "dr-kome-becky-limyuy",
    name: "Dr. Kome Becky Limyuy",
    role: "Regional Logistics Officer, NW Contractor for USAID Global Health Supply Chain Program Procurement and Supply Management Project",
    image: "/images/drbecky.jpg",
    group: "general",
  },
  {
    id: "kuh-foinmbam-joseph",
    name: "Kuh Foinmbam Joseph",
    role: "Head of Unit - Distribution and Supervision",
    image: "/images/staff/Kuh Joseph Head of Unit- Distribution and Supervision.jpg",
    group: "heads-of-unit",
  },
  {
    id: "ndzi-lawrence-ngaffi",
    name: "Ndzi Lawrence Ngaffi",
    role: "Head of Unit Laboratory",
    image: "/images/staff/Ndzi Lawrence Head of Unit Laboratory.jpg",
    group: "heads-of-unit",
  },
  {
    id: "tume-amos-nsawir",
    name: "Tume Amos Nsawir",
    role: "Storekeeper - Substore PH Programs",
    image: "/images/staff/Tume Amos Storekeeper-Substore PH Programs.jpg",
    group: "sub-store",
  },
  {
    id: "asafor-atungombi-animbom",
    name: "Asafor Atungombi Animbom",
    role: "Administrative Assistant",
    image: "/images/anembum.JPG",
    group: "general",
  },
  {
    id: "fon-eveline-mundi",
    name: "Fon Eveline Mundi",
    role: "Computerised Stock Unit Staff",
    image: "/images/staff/Fon Evelyne Computerised Stock Unit Staff.jpg",
    group: "general",
  },
  {
    id: "fon-samuel-cho",
    name: "Fon Samuel Cho",
    role: "Janitor",
    image: "/images/staff/Fon Samuel Janitor.jpg",
    group: "general",
  },
  {
    id: "sangu-musa-shintouo",
    name: "Sangu Musa Shintouo",
    role: "Chief Driver",
    image: "/images/staff/Mr Sangu Musa Chief Driver.jpg",
    group: "general",
  },
  {
    id: "ndong-samuel",
    name: "Ndong Samuel",
    role: "Assistant HU - RMS",
    image: "/images/staff/Ndong Samuel Assistant HU - RMS.jpg",
    group: "general",
  },
  {
    id: "martina-ngenwie-akamangwa",
    name: "Martina Ngenwie Akamangwa",
    role: "Secretary",
    image: "/images/ngwenei.JPG",
    group: "general",
  },
  {
    id: "ngwana-alphonse",
    name: "Ngwana Alphonse",
    role: "Driver & Janitor",
    image: "/images/ngwana.JPG",
    group: "general",
  },
  {
    id: "budzi-julius-nfor",
    name: "Budzi Julius Nfor",
    role: "Storekeeper",
    image: "/images/nfor.JPG",
    group: "general",
  },
  {
    id: "fopa-tembong-alida",
    name: "Fopa Tembong Alida",
    role: "Laboratory Technician",
    image: "/images/staff/Fopa Alida Laboratory Technician.jpg",
    group: "general",
  },
  {
    id: "tamajong-divine-ambe",
    name: "Tamajong Divine Ambe",
    role: "Storekeeper",
    image: "/images/ambe.JPG",
    group: "general",
  },
  {
    id: "apo-jonas-amandong",
    name: "Apo Jonas Amandong",
    role: "Storekeeper - RMS",
    image: "/images/staff/Apo Jonas Storekeeper-RMS.jpg",
    group: "general",
  },
  {
    id: "kwanyuy-relindis",
    name: "Kwanyuy Relindis",
    role: "Storekeeper, Kumbo Sub-Store",
    image: "/images/brenda.jpg",
    group: "sub-store",
  },
  {
    id: "comet-mbianda",
    name: "Comet Mbianda",
    role: "Driver",
    image: "/images/staff/Comet Mbianda Driver.jpg",
    group: "general",
  },
  {
    id: "abahmum-denise",
    name: "Abahmum Denise",
    role: "Janitor",
    image: "/images/staff/Ambabum Denise Janitor.jpg",
    group: "general",
  },
  {
    id: "ayeni-eleen",
    name: "Ayeni Eleen",
    role: "Focal Point UHC Interventions",
    image: "/images/staff/Ayeni Eleen Focal Point UHC Interventions.jpg",
    group: "general",
  },
  {
    id: "lukong-julius",
    name: "Lukong Julius",
    role: "Assistant Medical Advisor",
    image: "/images/staff/Lukong Julius Assistant Medical Advisor.jpg",
    group: "general",
  },
  {
    id: "mbah-jonathan",
    name: "Mbah Jonathan",
    role: "Driver",
    image: "/images/staff/Mbah Jonathan Driver.jpg",
    group: "general",
  },
  {
    id: "zow-sheila-che",
    name: "Zow Sheila Che",
    role: "Secretary/Janitor, UHC",
    image: "/images/zuh.JPG",
    group: "general",
  },
  {
    id: "shaika-martha",
    name: "Shaika Martha",
    role: "Storekeeper",
    image: "/images/matha2.jpg",
    group: "general",
  },
  {
    id: "ibrahim-adamu",
    name: "Ibrahim Adamu",
    role: "Storekeeper - Substore PH Programs",
    image: "/images/staff/Ibrahim Adamu Storekeeper - Substore PH Programs.jpg",
    group: "sub-store",
  },
  {
    id: "foseh-renita-nchuyeke",
    name: "Foseh Renita Nchuyeke",
    role: "Storekeeper - RMS",
    image: "/images/staff/Foseh Renita Storekeeper - RMS.jpg",
    group: "general",
  },
  {
    id: "njaibo-jaradine-chepngum",
    name: "Njaibo Jaradine Chepngum",
    role: "Internal Auditor",
    image: "/images/staff/Njaibo Jeradine Internal Auditor.jpg",
    group: "general",
  },
  {
    id: "muma-ngum-pascaline",
    name: "Muma Ngum Pascaline",
    role: "Cashier",
    image: "/images/pascaline.png",
    group: "general",
  },
  {
    id: "nfor-blaise",
    name: "Nfor Blaise",
    role: "Pharmacy Technician, Nkambe Substore",
    image: "/images/blaise 1.jpg",
    group: "sub-store",
  },
  {
    id: "zoh-daniel",
    name: "Zoh Daniel",
    role: "Storekeeper - RMS",
    image: "/images/staff/Zoh Daniel Storekeeper-RMS.jpg",
    group: "general",
  },
  {
    id: "kometa-promise-mbohle",
    name: "Kometa Promise Mbohle",
    role: "Head of Unit, Regional Medical Store",
    image: "/images/staff/Kometa Promise Head of Unit - Regional Medical Store.jpg",
    group: "heads-of-unit",
  },
  {
    id: "nwa-ebui-marilyne",
    name: "Nwa Ebui Marilyne",
    role: "Pharmacy Advisor - UHC",
    image: "/images/staff/Nwa Marilyn Pharmacy Advisor-UHC.jpg",
    group: "general",
  },
  {
    id: "nkaimbi-comfort",
    name: "Nkaimbi Comfort",
    role: "Storekeeper, Public Health Program, On Secondment",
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
