export interface FontPair {
  id: string;
  name: string;
  headingFont: string;
  bodyFont: string;
  matchScore: number;
  moodTags: string[];
  cyrillicSupport: boolean;
  freeFont: boolean;
  explanation: string;
  compass: {
    classicModern: number; // -1 to 1 (Classic to Modern)
    neutralExpressive: number; // -1 to 1 (Neutral to Expressive)
  };
  metrics: {
    contrast: number; // 0 to 100
    readability: number; // 0 to 100
    personality: number; // 0 to 100
  };
  bestUseCases: string[];
  whatToAvoid: string[];
}

export const fontPairs: FontPair[] = [
  {
    id: 'swiss-product',
    name: 'Swiss Product',
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
    matchScore: 94,
    moodTags: ['Clean', 'Technical', 'Modern'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'Space Grotesk brings geometric, technical precision to headings, while Inter ensures maximum legibility for body text. Perfect for SaaS and technical products.',
    compass: {
      classicModern: 0.8,
      neutralExpressive: 0.3,
    },
    metrics: { contrast: 85, readability: 98, personality: 70 },
    bestUseCases: ['SaaS Dashboards', 'Developer Tools', 'Tech Blogs'],
    whatToAvoid: ['Romantic brands', 'Classic editorial'],
  },
  {
    id: 'editorial-minimal',
    name: 'Editorial Minimal',
    headingFont: 'Instrument Serif',
    bodyFont: 'Manrope',
    matchScore: 92,
    moodTags: ['Elegant', 'Refined', 'Magazine'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'The beautiful contrast of Instrument Serif paired with the geometric warmth of Manrope creates a sophisticated editorial feel without being overly traditional.',
    compass: {
      classicModern: -0.6,
      neutralExpressive: 0.6,
    },
    metrics: { contrast: 95, readability: 90, personality: 85 },
    bestUseCases: ['Portfolios', 'Fashion E-commerce', 'Magazines'],
    whatToAvoid: ['Data-heavy apps', 'Complex tables'],
  },
  {
    id: 'calm-fintech',
    name: 'Calm Fintech',
    headingFont: 'IBM Plex Sans',
    bodyFont: 'IBM Plex Sans',
    matchScore: 88,
    moodTags: ['Trustworthy', 'Rational', 'Solid'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'Using different weights of IBM Plex Sans creates a highly cohesive, trustworthy feel. It feels engineered and reliable, perfect for financial tools.',
    compass: {
      classicModern: 0.2,
      neutralExpressive: -0.7,
    },
    metrics: { contrast: 60, readability: 95, personality: 40 },
    bestUseCases: ['Fintech Apps', 'Banking', 'Corporate Dashboards'],
    whatToAvoid: ['Playful brands', 'Creative agencies'],
  },
  {
    id: 'designer-flex',
    name: 'Designer Flex',
    headingFont: 'Syne',
    bodyFont: 'DM Sans',
    matchScore: 85,
    moodTags: ['Trendy', 'Bold', 'Experimental'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Syne is wildly expressive in its heavier weights, making it perfect for loud statements. DM Sans grounds it with clean, approachable geometry.',
    compass: {
      classicModern: 0.9,
      neutralExpressive: 0.9,
    },
    metrics: { contrast: 90, readability: 85, personality: 95 },
    bestUseCases: ['Creative Portfolios', 'Agencies', 'Event Sites'],
    whatToAvoid: ['Enterprise SaaS', 'Long-form reading'],
  },
  {
    id: 'soft-startup',
    name: 'Soft Startup',
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    matchScore: 96,
    moodTags: ['Friendly', 'Approachable', 'Clean'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'Plus Jakarta Sans adds a touch of friendly character to headings, while Inter remains invisible and perfectly readable in the body. The ultimate modern startup stack.',
    compass: {
      classicModern: 0.7,
      neutralExpressive: -0.2,
    },
    metrics: { contrast: 75, readability: 98, personality: 60 },
    bestUseCases: ['B2B Startups', 'Productivity Apps', 'Marketing Sites'],
    whatToAvoid: ['High-fashion', 'Brutalist designs'],
  },
  {
    id: 'luxury-quiet',
    name: 'Luxury Quiet',
    headingFont: 'Cormorant Garamond',
    bodyFont: 'Inter',
    matchScore: 89,
    moodTags: ['Premium', 'Timeless', 'Quiet'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'The high-contrast elegance of Cormorant paired with the stark modernity of Inter creates tension. It feels expensive and understated.',
    compass: {
      classicModern: -0.9,
      neutralExpressive: 0.2,
    },
    metrics: { contrast: 100, readability: 88, personality: 80 },
    bestUseCases: ['Luxury E-commerce', 'High-end Real Estate', 'Architecture'],
    whatToAvoid: ['Playful tech', 'Childrens products'],
  },
  {
    id: 'brutal-utility',
    name: 'Brutal Utility',
    headingFont: 'Archivo Black',
    bodyFont: 'Archivo',
    matchScore: 91,
    moodTags: ['Heavy', 'Utilitarian', 'Loud'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Archivo Black is unapologetically heavy and loud. Using regular Archivo for body keeps the utilitarian, neo-grotesque vibe intact across the whole design.',
    compass: {
      classicModern: 0.5,
      neutralExpressive: 0.8,
    },
    metrics: { contrast: 80, readability: 85, personality: 90 },
    bestUseCases: ['Streetwear Brands', 'Music Festivals', 'Tech Editorials'],
    whatToAvoid: ['Soft, friendly apps', 'Medical sites'],
  },
  {
    id: 'friendly-tech',
    name: 'Friendly Tech',
    headingFont: 'Outfit',
    bodyFont: 'DM Sans',
    matchScore: 88,
    moodTags: ['Approachable', 'Geometric', 'Warm'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Outfit has a playful, perfectly round geometry that feels approachable. Paired with DM Sans, it creates a warm, non-intimidating tech vibe.',
    compass: {
      classicModern: 0.6,
      neutralExpressive: -0.1,
    },
    metrics: { contrast: 70, readability: 92, personality: 65 },
    bestUseCases: ['EdTech', 'Social Apps', 'Consumer SaaS'],
    whatToAvoid: ['Corporate Finance', 'Luxury'],
  },
  {
    id: 'classic-serif',
    name: 'Classic Standard',
    headingFont: 'Playfair Display',
    bodyFont: 'Lora',
    matchScore: 86,
    moodTags: ['Traditional', 'Bookish', 'Serene'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'A full serif stack using Playfair for striking, high-contrast headings and Lora for comfortable, classic long-form reading.',
    compass: {
      classicModern: -0.8,
      neutralExpressive: -0.4,
    },
    metrics: { contrast: 85, readability: 88, personality: 50 },
    bestUseCases: ['Blogs', 'News Sites', 'Digital Books'],
    whatToAvoid: ['Dashboards', 'App UI'],
  },
  {
    id: 'neo-brutalist',
    name: 'Neo Brutalist',
    headingFont: 'Clash Display',
    bodyFont: 'Space Grotesk',
    matchScore: 84,
    moodTags: ['Edgy', 'Digital', 'Raw'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Combining Clash Display with Space Grotesk creates a raw, unpolished digital aesthetic perfect for modern web3 or developer-focused sites.',
    compass: {
      classicModern: 0.8,
      neutralExpressive: 0.9,
    },
    metrics: { contrast: 75, readability: 82, personality: 95 },
    bestUseCases: ['Web3', 'Hacker Tools', 'Agencies'],
    whatToAvoid: ['E-commerce', 'Medical'],
  },
  {
    id: 'clean-corporate',
    name: 'Clean Corporate',
    headingFont: 'Inter',
    bodyFont: 'Inter',
    matchScore: 90,
    moodTags: ['Neutral', 'Invisible', 'Safe'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'Using Inter for both heading and body provides the ultimate safe, accessible, and high-performance typographic foundation.',
    compass: {
      classicModern: 0.3,
      neutralExpressive: -0.9,
    },
    metrics: { contrast: 50, readability: 100, personality: 20 },
    bestUseCases: ['Enterprise Apps', 'Complex Dashboards', 'Documentation'],
    whatToAvoid: ['Creative Portfolios', 'Fashion'],
  },
  {
    id: 'retro-editorial',
    name: 'Retro Editorial',
    headingFont: 'Fraunces',
    bodyFont: 'Epilogue',
    matchScore: 87,
    moodTags: ['Vintage', 'Quirky', 'Magazine'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Fraunces offers a charming, slightly retro serif feel that pairs beautifully with the structured, architectural curves of Epilogue.',
    compass: {
      classicModern: -0.5,
      neutralExpressive: 0.7,
    },
    metrics: { contrast: 88, readability: 85, personality: 90 },
    bestUseCases: ['Lifestyle Brands', 'Newsletters', 'DTC Products'],
    whatToAvoid: ['Corporate Finance', 'Developer Tools'],
  },
  {
    id: 'modern-humanist',
    name: 'Modern Humanist',
    headingFont: 'Work Sans',
    bodyFont: 'Work Sans',
    matchScore: 89,
    moodTags: ['Accessible', 'Warm', 'Trusting'],
    cyrillicSupport: true,
    freeFont: true,
    explanation: 'Work Sans is optimized for screen legibility while retaining subtle humanist qualities that make it feel less clinical than geometric sans-serifs.',
    compass: {
      classicModern: 0.1,
      neutralExpressive: -0.3,
    },
    metrics: { contrast: 60, readability: 98, personality: 45 },
    bestUseCases: ['Healthcare', 'Education', 'Public Sector'],
    whatToAvoid: ['High Fashion', 'Experimental Web'],
  },
  {
    id: 'sharp-tech',
    name: 'Sharp Tech',
    headingFont: 'Satoshi',
    bodyFont: 'Inter',
    matchScore: 93,
    moodTags: ['Crisp', 'Future', 'Geometric'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Satoshi brings incredibly sharp, modernist geometry to the headings, while Inter handles the dense body copy flawlessly.',
    compass: {
      classicModern: 0.9,
      neutralExpressive: 0.4,
    },
    metrics: { contrast: 82, readability: 96, personality: 75 },
    bestUseCases: ['AI Startups', 'Fintech', 'Modern SaaS'],
    whatToAvoid: ['Traditional Brands', 'Editorial'],
  },
  {
    id: 'luxury-display',
    name: 'Luxury Display',
    headingFont: 'Cinzel',
    bodyFont: 'Montserrat',
    matchScore: 88,
    moodTags: ['High-end', 'Classic', 'Spacious'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Cinzel has dramatic, classical proportions inspired by Roman inscriptions. Montserrat provides a wide, elegant modernist contrast.',
    compass: {
      classicModern: -0.9,
      neutralExpressive: -0.2,
    },
    metrics: { contrast: 95, readability: 80, personality: 85 },
    bestUseCases: ['Jewelry', 'Architecture', 'High-end Restaurants'],
    whatToAvoid: ['Software', 'Childrens Apps'],
  },
  {
    id: 'playful-pop',
    name: 'Playful Pop',
    headingFont: 'Cabinet Grotesk',
    bodyFont: 'Satoshi',
    matchScore: 85,
    moodTags: ['Loud', 'Pop', 'Vibrant'],
    cyrillicSupport: false,
    freeFont: true,
    explanation: 'Cabinet Grotesk is incredibly squarish and loud, giving a strong pop-culture vibe. Paired with Satoshi, it creates a highly energetic brand feel.',
    compass: {
      classicModern: 0.7,
      neutralExpressive: 1.0,
    },
    metrics: { contrast: 70, readability: 85, personality: 100 },
    bestUseCases: ['Gen-Z Brands', 'Music', 'Creative Agencies'],
    whatToAvoid: ['B2B Enterprise', 'Legal'],
  }
];

export const useCases = [
  'Portfolio', 'SaaS', 'Mobile App', 'Fintech', 'Fashion', 'Editorial', 'Creative Tool'
];

export const tasteModes = [
  'Swiss Clean', 'Portfolio Flex', 'Editorial', 'Soft Startup', 'Luxury Minimal', 'Brutalist', 'Tech Product'
];
