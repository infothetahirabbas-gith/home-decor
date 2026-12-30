export interface Section { h: string; body: string }
export interface Faq { q: string; a: string }
export interface Swatch { name: string; hex: string }

export interface Room {
  slug: string; name: string; tagline: string; excerpt: string;
  image: string; alt: string; palette: Swatch[];
  sections: Section[]; checklist: string[]; faqs: Faq[];
  relatedArticles: string[]; relatedStyles: string[];
}

export interface StyleGuide {
  slug: string; name: string; tagline: string; excerpt: string;
  image: string; alt: string; palette: Swatch[]; signature: string[];
  sections: Section[]; checklist: string[]; faqs: Faq[];
  relatedRooms: string[]; relatedArticles: string[];
}

export interface Article {
  slug: string; title: string; category: string; excerpt: string;
  metaDescription?: string;
  sources?: { label: string; url: string }[];
  image: string; alt: string; readMinutes: number; date?: string;
  sections: Section[]; checklist: string[]; faqs: Faq[]; related: string[];
}

export interface GlossaryTerm { term: string; definition: string }
export interface HubFaq { topic: string; q: string; a: string }

export interface CompactGuide {
  slug: string; name: string; tagline: string; excerpt: string;
  image: string; alt: string; palette: Swatch[];
  overview: string;
  keyElements: { title: string; body: string }[];
  mistakes: string[];
  checklist: string[]; faqs: Faq[];
  related: string[];
}

export interface Hub {
  slug: string; name: string; tagline: string; intro: string;
  image: string; alt: string; topics: string[]; faqs: Faq[];
  relatedHubs: string[];
}

export interface CountryGuide {
  slug: string; name: string; tagline: string; image: string; alt: string;
  climate: string; materials: string; palette: Swatch[]; notes: string;
  currencyNote: string; faqs: Faq[];
}

export interface DiyProject {
  slug: string; title: string; excerpt: string; image: string; alt: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  time: string; materials: string[]; tools: string[]; safety: string;
  steps: string[]; troubleshooting: { problem: string; fix: string }[];
  faqs: Faq[];
}

export interface BuyingGuide {
  slug: string; title: string; excerpt: string; image: string; alt: string;
  methodology: string;
  considerations: { title: string; body: string }[];
  pros: string[]; cons: string[];
  sizing: string; care: string; priceNote: string; faqs: Faq[];
}

export interface Transformation {
  slug: string; title: string; room: string; excerpt: string;
  image: string; alt: string; kind: "Conceptual plan";
  before: string; plan: string[]; palette: Swatch[]; lessons: string[];
}

export interface WingSubcategory {
  slug: string; name: string; intro: string;
  checklist: string[]; safety: string; faqs: Faq[];
}

export interface WingCategory {
  slug: string; name: string; tagline: string; intro: string;
  image: string; alt: string; faqs: Faq[];
  subcategories: WingSubcategory[];
}

export interface WingArticle {
  slug: string; title: string; category: string; excerpt: string;
  image: string; alt: string; readMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  materials: string[]; tools: string[]; safety: string;
  sections: Section[]; checklist: string[]; faqs: Faq[];
  relatedCategory: string;
}
