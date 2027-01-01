import { siteConfig } from "@/config/site";

export const faqs = [
  {
    question: "What is the Health Voucher program and how does it work?",
    answer: "The Health Voucher program allows pregnant women to access quality maternal care for just FCFA 6,000. This covers 4 antenatal visits, safe delivery (including C-sections if needed), and care for mother and baby up to 42 days after birth. Simply register at any participating health facility to get your Health Voucher.",
  },
  {
    question: "How can I access free consultation for my child under 5?",
    answer: "Children aged 0-5 years can receive free medical consultations at any of our enrolled government health facilities. Simply visit the facility with your child and inform the staff that you want to access the UHC child health services. No registration fee is required.",
  },
  {
    question: "What is covered under the dialysis program?",
    answer: "For an annual fee of FCFA 15,000, registered patients can access unlimited hemodialysis sessions at the Bamenda Reference Hospital. This is a significant saving from the normal cost of FCFA 520,000. Registration is done at the hospital's hemodialysis center.",
  },
  {
    question: "Are HIV/AIDS and TB treatments really free?",
    answer: "Yes, persons living with HIV/AIDS and TB patients receive free treatment including consultations, laboratory tests, and medications (including ARVs) at all enrolled health facilities. Simply visit any health center to get started with testing and treatment.",
  },
  {
    question: "How do I find a community pharmacy near me?",
    answer: `NWRFHP operates ${siteConfig.stats.communityPharmacies} community pharmacies across all ${siteConfig.stats.healthDistricts} health districts in the North West Region. Contact us at ${siteConfig.contact.phone.primary} or visit our office in ${siteConfig.location.city} for information about the nearest community pharmacy to your location.`,
  },
];
