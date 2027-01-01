export interface EventCategory {
  value: string;
  label: string;
}

export interface GalleryEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export const eventCategories: EventCategory[] = [
  { value: "all", label: "All" },
  { value: "medicines", label: "Medicine supply" },
  { value: "coverage", label: "Health coverage" },
  { value: "meetings", label: "Training and meetings" },
  { value: "team", label: "Team life" },
];

export const galleryEvents: GalleryEvent[] = [
  {
    id: "truck-staff",
    title: "The team with our new truck",
    description: "Staff gather in front of the 17-ton truck at the head office in Bamenda.",
    image: "/assets/article_1/truck-staff.jpg",
    category: "medicines",
  },
  {
    id: "coverage-table",
    title: "Universal Health Coverage information table",
    description: "Staff explain the coverage packages and hand out leaflets.",
    image: "/images/UHC4.jpg",
    category: "coverage",
  },
  {
    id: "store",
    title: "Inside the medicine store",
    description: "Checking stock between the shelves of the medicine store.",
    image: "/images/096A0566.jpg",
    category: "medicines",
  },
  {
    id: "voucher-ceremony",
    title: "Health Voucher ceremony",
    description: "An official reads a speech at a Health Voucher event.",
    image: "/images/front4.jpg",
    category: "coverage",
  },
  {
    id: "medals",
    title: "Medal award ceremony",
    description: "Staff and guests celebrate the medal recipients.",
    image: "/images/medalists2.jpg",
    category: "team",
  },
  {
    id: "meeting",
    title: "Working meeting",
    description: "Staff and partners around the conference table.",
    image: "/images/front2.jpg",
    category: "meetings",
  },
  {
    id: "offload",
    title: "Loading medicines for delivery",
    description: "Cartons are passed between the delivery vehicle and the ground.",
    image: "/images/offload.jpg",
    category: "medicines",
  },
  {
    id: "loading-check",
    title: "Checking a delivery",
    description: "Each carton is checked against the delivery papers.",
    image: "/images/096A0522.jpg",
    category: "medicines",
  },
  {
    id: "puncture",
    title: "A tyre change on the road",
    description: "Delivery vehicles cover long distances on difficult roads.",
    image: "/images/puncture.jpg",
    category: "medicines",
  },
  {
    id: "stock-check",
    title: "Checking stock",
    description: "A worker checks cartons in the medicine store.",
    image: "/images/096A0583.jpg",
    category: "medicines",
  },
  {
    id: "delivery-beds",
    title: "Delivery beds",
    description: "Staff and guests stand with three delivery beds.",
    image: "/images/delivery.jpg",
    category: "coverage",
  },
  {
    id: "public-meeting",
    title: "Public meeting",
    description: "A full hall during a public meeting.",
    image: "/images/ndehuhc.jpg",
    category: "meetings",
  },
  {
    id: "coaching",
    title: "Coaching session",
    description: "A small-group coaching session.",
    image: "/images/coach.jpg",
    category: "meetings",
  },
  {
    id: "presentation",
    title: "Presentation to participants",
    description: "Participants follow a presentation in the meeting hall.",
    image: "/images/management1.jpg",
    category: "meetings",
  },
  {
    id: "women",
    title: "Women of the Fund",
    description: "Colleagues in matching dress at a staff celebration.",
    image: "/images/social1.jpg",
    category: "team",
  },
  {
    id: "gifts",
    title: "Gifts for the team",
    description: "Colleagues with their gifts at a staff celebration.",
    image: "/images/social6.jpg",
    category: "team",
  },
  {
    id: "certificate",
    title: "Certificate presentation",
    description: "A framed certificate is presented at the office.",
    image: "/images/UHC1.jpg",
    category: "team",
  },
  {
    id: "celebration",
    title: "Staff celebration",
    description: "The team gathers in the hall for a shared celebration.",
    image: "/images/social10.jpg",
    category: "team",
  },
];
