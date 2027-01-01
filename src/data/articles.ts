// ============================================
// ARTICLE DATA TYPES
// ============================================

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "section-heading"; heading: string }
  | { type: "bullets"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "quote"; text: string }
  | { type: "closing"; text: string }
  | { type: "about"; heading: string; text: string };

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  publishedAt: string; // ISO date string e.g. "2026-03-17"
  location: string;
  category: string;
  tags: string[];
  coverImage: string;
  featured: boolean;
  content: ContentBlock[];
}

// ============================================
// ARTICLES DATA
// ============================================

export const articles: Article[] = [
  {
    id: "1",
    slug: "nwrfhp-acquires-17-ton-trailer-truck",
    title: "NWRFHP Acquires a New 17-Ton Trailer Truck",
    subtitle:
      "Larger loads and fewer trips to health facilities across the North West Region",
    excerpt:
      "We have bought a new 17-ton trailer truck. It carries more medicines in each trip and will help us supply remote and hard-to-reach areas of the region.",
    publishedAt: "2026-03-17",
    location: "Bamenda, North West Region",
    category: "Infrastructure",
    tags: ["Supply Chain", "Logistics", "Healthcare Access", "Infrastructure"],
    coverImage:
      "/assets/article_1/truck-arrival.jpg",
    featured: true,
    content: [
      {
        type: "paragraph",
        text: "The North West Regional Fund for Health Promotion (NWRFHP), a partner of Cameroon's Ministry of Public Health since 1987, has bought a new 17-ton trailer truck. It will carry affordable, quality medicines across the North West Region.",
      },
      {
        type: "paragraph",
        text: "For over three decades, NWRFHP has managed the supply of medicines in the region. We buy, store and distribute medicines, medical consumables, vaccines and laboratory reagents to health districts, hospitals, integrated health centres and community pharmacies. The truck lets us carry more and helps us reach remote areas.",
      },
      {
        type: "image",
        src: "/assets/article_1/truck-side.jpg",
        alt: "The new 17-ton trailer truck acquired by NWRFHP",
        caption:
          "The new 17-ton trailer truck at the head office in Bamenda",
      },
      {
        type: "section-heading",
        heading: "What the truck changes",
      },
      {
        type: "paragraph",
        text: "Until now, our vehicles carried smaller loads over several trips, which meant higher fuel costs, longer delivery times and more exposure to road risks. The new truck allows us to:",
      },
      {
        type: "bullets",
        items: [
          "Carry larger volumes in a single journey, reducing operating costs by up to 40% on long routes.",
          "Deliver more often and more reliably to all seven divisions of the North West Region, including remote health areas in Boyo, Donga-Mantung, Menchum, and Ngoketunjia.",
          "Supply health facilities directly from our central warehouse in Bamenda, with shorter periods out of stock.",
          "Keep temperature-sensitive products, such as vaccines and certain antiretrovirals, in climate-controlled transport.",
        ],
      },
      {
        type: "image",
        src: "/assets/article_1/truck-front.jpg",
        alt: "NWRFHP team with the new trailer truck",
        caption:
          "NWRFHP staff celebrate the arrival of the new 17-ton trailer at our Bamenda headquarters",
      },
      {
        type: "section-heading",
        heading: "What it means for patients",
      },
      {
        type: "paragraph",
        text: "Health facilities in rural and semi-urban areas often face delays that interrupt treatment for malaria, HIV, tuberculosis, pregnancy complications and childhood illnesses. With the new truck:",
      },
      {
        type: "bullets",
        items: [
          "Medicines and medical supplies will reach health centres faster and in greater quantities.",
          "Vaccination campaigns and emergency responses will have reliable bulk transport to hard-to-reach communities.",
          "Community pharmacies and district hospitals will be restocked on a more predictable schedule.",
          "Fewer patients should have their treatment interrupted.",
        ],
      },
      {
        type: "paragraph",
        text: "The truck supports the Ministry of Public Health's goal of universal health coverage, and Sustainable Development Goal 3, good health and well-being.",
      },
      {
        type: "image",
        src: "/assets/article_1/truck-staff.jpg",
        alt: "NWRFHP staff in front of the new truck",
        caption:
          "Staff gather in front of the truck at the head office in Bamenda",
      },
      {
        type: "section-heading",
        heading: "Benefits for the region",
      },
      {
        type: "bullets",
        items: [
          "Families have less need to travel long distances or buy medicines at higher private-market prices.",
          "The truck is expected to serve the region for the next 10 to 15 years.",
        ],
      },
      {
        type: "paragraph",
        text: "NWRFHP paid for the truck from its own resources.",
      },
      {
        type: "about",
        heading: "About NWRFHP",
        text: "The North West Regional Fund for Health Promotion (NWRFHP-PIG) is a public corporate Dialogue Structure established in 1987. In partnership with the Ministry of Public Health, we manage the regional pharmaceutical supply chain, promote rational drug use, and support sustainable health financing for over 2 million people across the North West Region.\n\nFor more information, partnership opportunities, or to support our work, contact us at nwrfhp@nwrfundforhealth.org or visit our headquarters in Bamenda.",
      },
    ],
  },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article | undefined {
  return articles.find((a) => a.featured);
}

export function getLatestArticles(count?: number): Article[] {
  const sorted = [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  return count ? sorted.slice(0, count) : sorted;
}

export function formatArticleDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
