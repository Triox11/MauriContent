import type { Application, Business, Campaign, Creator } from "./types";

export const CATEGORIES = [
  "Food",
  "Fashion",
  "Gaming",
  "Beauty",
  "Technology",
  "Education",
  "Lifestyle",
] as const;

export const PLATFORMS = ["TikTok", "Instagram", "YouTube", "Facebook"] as const;

export const LOCATIONS = [
  "Nouakchott",
  "Nouadhibou",
  "Rosso",
  "Kaédi",
  "Atar",
  "Zouérat",
] as const;

export const creators: Creator[] = [
  {
    id: "ahmed-elmokhtar",
    name: "Ahmed El Mokhtar",
    username: "ahmed.tastes",
    location: "Nouakchott",
    bio: "Food creator exploring the best restaurants and street food of Nouakchott. I turn every meal into a story your customers will crave.",
    categories: ["Food", "Lifestyle"],
    languages: ["Arabic", "French"],
    socials: [
      { platform: "TikTok", handle: "@ahmed.tastes", followers: 85000 },
      { platform: "Instagram", handle: "@ahmed.tastes", followers: 25000 },
    ],
    engagementRate: 7.8,
    completedCampaigns: 14,
    rating: 4.9,
    priceMin: 5000,
    priceMax: 12000,
    verified: true,
    portfolio: [
      { title: "Ramadan iftar tour — Tevragh Zeina", platform: "TikTok", views: "1.2M" },
      { title: "Best thieboudienne in the capital", platform: "TikTok", views: "890K" },
      { title: "Café Liberté grand opening", platform: "Instagram", views: "340K" },
    ],
    avatarGradient: "from-emerald-400 to-cyan-500",
  },
  {
    id: "mariem-fashion",
    name: "Mariem Mint Cheikh",
    username: "mariem.style",
    location: "Nouakchott",
    bio: "Fashion & melhfa styling. Bringing Mauritanian elegance to the modern feed — lookbooks, hauls and brand collabs.",
    categories: ["Fashion", "Beauty"],
    languages: ["Arabic", "French", "English"],
    socials: [
      { platform: "Instagram", handle: "@mariem.style", followers: 120000 },
      { platform: "TikTok", handle: "@mariem.style", followers: 64000 },
    ],
    engagementRate: 6.4,
    completedCampaigns: 22,
    rating: 4.8,
    priceMin: 8000,
    priceMax: 20000,
    verified: true,
    portfolio: [
      { title: "Melhfa lookbook — Eid edition", platform: "Instagram", views: "760K" },
      { title: "Boutique Sahara haul", platform: "TikTok", views: "410K" },
      { title: "Bridal styling series", platform: "Instagram", views: "290K" },
    ],
    avatarGradient: "from-fuchsia-400 to-rose-500",
  },
  {
    id: "sidi-tech",
    name: "Sidi Ould Brahim",
    username: "sidi.tech",
    location: "Nouadhibou",
    bio: "Tech reviews and tutorials in Hassaniya and French. Phones, gadgets, and everything digital in Mauritania.",
    categories: ["Technology", "Education"],
    languages: ["Arabic", "French"],
    socials: [
      { platform: "YouTube", handle: "SidiTech", followers: 45000 },
      { platform: "TikTok", handle: "@sidi.tech", followers: 38000 },
    ],
    engagementRate: 5.2,
    completedCampaigns: 9,
    rating: 4.7,
    priceMin: 6000,
    priceMax: 15000,
    verified: true,
    portfolio: [
      { title: "Best budget phones in Mauritania 2026", platform: "YouTube", views: "220K" },
      { title: "Mobile money apps compared", platform: "YouTube", views: "180K" },
      { title: "Starlink in the desert — full test", platform: "TikTok", views: "540K" },
    ],
    avatarGradient: "from-sky-400 to-indigo-500",
  },
  {
    id: "aicha-beauty",
    name: "Aïcha Mint Mohamed",
    username: "aicha.glow",
    location: "Nouakchott",
    bio: "Beauty and skincare content — henna art, routines for Saharan climates, and honest product reviews.",
    categories: ["Beauty", "Lifestyle"],
    languages: ["Arabic", "French"],
    socials: [
      { platform: "TikTok", handle: "@aicha.glow", followers: 96000 },
      { platform: "Instagram", handle: "@aicha.glow", followers: 41000 },
    ],
    engagementRate: 8.9,
    completedCampaigns: 17,
    rating: 5.0,
    priceMin: 7000,
    priceMax: 16000,
    verified: true,
    portfolio: [
      { title: "Traditional henna, modern twist", platform: "TikTok", views: "2.1M" },
      { title: "Skincare for 45°C summers", platform: "TikTok", views: "980K" },
      { title: "Wedding glam transformation", platform: "Instagram", views: "460K" },
    ],
    avatarGradient: "from-amber-300 to-pink-500",
  },
  {
    id: "cheikh-gaming",
    name: "Cheikh Ould Ahmed",
    username: "cheikh.plays",
    location: "Nouakchott",
    bio: "Gaming streams and esports commentary. Building Mauritania's biggest gaming community, one clip at a time.",
    categories: ["Gaming", "Technology"],
    languages: ["Arabic", "French", "English"],
    socials: [
      { platform: "YouTube", handle: "CheikhPlays", followers: 52000 },
      { platform: "TikTok", handle: "@cheikh.plays", followers: 71000 },
    ],
    engagementRate: 6.1,
    completedCampaigns: 6,
    rating: 4.6,
    priceMin: 4000,
    priceMax: 10000,
    verified: false,
    portfolio: [
      { title: "FIFA tournament Nouakchott finals", platform: "YouTube", views: "310K" },
      { title: "Free Fire tips in Hassaniya", platform: "TikTok", views: "690K" },
      { title: "Gaming café tour", platform: "TikTok", views: "270K" },
    ],
    avatarGradient: "from-violet-400 to-purple-600",
  },
  {
    id: "fatimetou-edu",
    name: "Fatimetou Mint Sidi",
    username: "fatimetou.learns",
    location: "Rosso",
    bio: "Educational content on languages, study tips and university life. Helping Mauritanian students learn smarter.",
    categories: ["Education", "Lifestyle"],
    languages: ["Arabic", "French", "English"],
    socials: [
      { platform: "TikTok", handle: "@fatimetou.learns", followers: 43000 },
      { platform: "Instagram", handle: "@fatimetou.learns", followers: 18000 },
    ],
    engagementRate: 9.4,
    completedCampaigns: 5,
    rating: 4.9,
    priceMin: 3000,
    priceMax: 8000,
    verified: false,
    portfolio: [
      { title: "English in 60 seconds series", platform: "TikTok", views: "820K" },
      { title: "Bac revision masterclass", platform: "TikTok", views: "450K" },
      { title: "A day at University of Nouakchott", platform: "Instagram", views: "120K" },
    ],
    avatarGradient: "from-teal-300 to-emerald-600",
  },
  {
    id: "mohamed-lifestyle",
    name: "Mohamed Lemine",
    username: "lemine.life",
    location: "Atar",
    bio: "Travel and lifestyle from the Adrar. Desert adventures, oasis culture and hidden gems of Mauritania.",
    categories: ["Lifestyle", "Food"],
    languages: ["Arabic", "French"],
    socials: [
      { platform: "Instagram", handle: "@lemine.life", followers: 58000 },
      { platform: "YouTube", handle: "LemineLife", followers: 21000 },
    ],
    engagementRate: 7.1,
    completedCampaigns: 11,
    rating: 4.8,
    priceMin: 5000,
    priceMax: 14000,
    verified: true,
    portfolio: [
      { title: "Chinguetti sunrise timelapse", platform: "Instagram", views: "1.4M" },
      { title: "Terjit oasis travel guide", platform: "YouTube", views: "95K" },
      { title: "Camel trek across the Adrar", platform: "Instagram", views: "620K" },
    ],
    avatarGradient: "from-orange-400 to-red-500",
  },
  {
    id: "zeinabou-fashion",
    name: "Zeinabou Mint Ely",
    username: "zeinabou.z",
    location: "Nouadhibou",
    bio: "Streetwear meets tradition. Fashion content for the young generation of the north.",
    categories: ["Fashion", "Lifestyle"],
    languages: ["Arabic", "French"],
    socials: [
      { platform: "TikTok", handle: "@zeinabou.z", followers: 33000 },
      { platform: "Instagram", handle: "@zeinabou.z", followers: 27000 },
    ],
    engagementRate: 8.2,
    completedCampaigns: 4,
    rating: 4.7,
    priceMin: 3000,
    priceMax: 7000,
    verified: false,
    portfolio: [
      { title: "Thrift flip challenge", platform: "TikTok", views: "380K" },
      { title: "Nouadhibou fashion week recap", platform: "Instagram", views: "150K" },
      { title: "Outfit of the week series", platform: "TikTok", views: "290K" },
    ],
    avatarGradient: "from-lime-300 to-emerald-500",
  },
];

export const businesses: Business[] = [
  {
    id: "mauritrition-cafe",
    name: "Mauritrition Café",
    industry: "Restaurant & Café",
    description:
      "Healthy fusion café in the heart of Nouakchott. Fresh juices, local ingredients, modern recipes.",
    location: "Nouakchott",
    website: "mauritrition.mr",
    logoGradient: "from-emerald-400 to-green-600",
    campaignsPosted: 6,
    verified: true,
  },
  {
    id: "sahara-boutique",
    name: "Boutique Sahara",
    industry: "Fashion Retail",
    description:
      "Premium melhfa and modern fashion boutique with three stores across Nouakchott.",
    location: "Nouakchott",
    website: "boutiquesahara.mr",
    logoGradient: "from-rose-400 to-fuchsia-600",
    campaignsPosted: 9,
    verified: true,
  },
  {
    id: "chinguitel-mobile",
    name: "Chinguitel Store",
    industry: "Technology & Telecom",
    description: "Official reseller of smartphones and accessories, with mobile money services.",
    location: "Nouakchott",
    website: "chinguitelstore.mr",
    logoGradient: "from-sky-400 to-blue-600",
    campaignsPosted: 4,
    verified: true,
  },
  {
    id: "atar-tours",
    name: "Atar Desert Tours",
    industry: "Travel & Tourism",
    description: "Desert excursions, oasis stays and cultural tours across the Adrar region.",
    location: "Atar",
    website: "atartours.mr",
    logoGradient: "from-amber-400 to-orange-600",
    campaignsPosted: 3,
    verified: true,
  },
  {
    id: "noor-beauty",
    name: "Noor Beauty Center",
    industry: "Beauty & Wellness",
    description: "Beauty salon and cosmetics shop specializing in bridal packages and skincare.",
    location: "Nouakchott",
    website: "noorbeauty.mr",
    logoGradient: "from-pink-400 to-rose-600",
    campaignsPosted: 5,
    verified: false,
  },
  {
    id: "sahel-academy",
    name: "Sahel Academy",
    industry: "Education",
    description: "Language school and exam-prep center for students and professionals.",
    location: "Nouakchott",
    website: "sahelacademy.mr",
    logoGradient: "from-indigo-400 to-violet-600",
    campaignsPosted: 2,
    verified: true,
  },
];

export const campaigns: Campaign[] = [
  {
    id: "restaurant-opening",
    title: "Promote new restaurant opening",
    businessId: "mauritrition-cafe",
    description:
      "We are opening our second location in Tevragh Zeina and want to fill the house on opening weekend. We're looking for food creators to visit before the launch, taste the new menu, and publish authentic short-form videos that drive reservations.",
    requirements: [
      "1 TikTok video (30–60s) + 1 Instagram Reel",
      "Visit the restaurant before July 15 for a tasting session",
      "Tag @mauritrition and use #MauritritionTZ",
      "Publish within 48h of the opening (July 18)",
    ],
    category: "Food",
    platforms: ["TikTok", "Instagram"],
    budget: 20000,
    location: "Nouakchott",
    deadline: "2026-07-20",
    applicants: 12,
    status: "active",
    featured: true,
    minFollowers: 10000,
    spots: 3,
  },
  {
    id: "eid-collection",
    title: "Eid collection lookbook",
    businessId: "sahara-boutique",
    description:
      "Our new Eid melhfa collection drops in two weeks. We want fashion creators to style pieces from the collection and create lookbook content that showcases both traditional and modern styling.",
    requirements: [
      "2 Instagram Reels + 3 story frames",
      "Pieces provided by the boutique (kept after the campaign)",
      "Creator must be based in Nouakchott for the fitting",
    ],
    category: "Fashion",
    platforms: ["Instagram", "TikTok"],
    budget: 35000,
    location: "Nouakchott",
    deadline: "2026-07-12",
    applicants: 19,
    status: "active",
    featured: true,
    minFollowers: 20000,
    spots: 2,
  },
  {
    id: "smartphone-launch",
    title: "Smartphone launch unboxing series",
    businessId: "chinguitel-mobile",
    description:
      "We're the first store in Mauritania to stock the new Galaxy series. We need tech creators to produce unboxing and review content, highlighting our official warranty and installment payment plans.",
    requirements: [
      "1 YouTube review (5min+) or 2 TikTok videos",
      "Mention warranty and payment plans",
      "Device on loan for 7 days",
    ],
    category: "Technology",
    platforms: ["YouTube", "TikTok"],
    budget: 25000,
    location: "Nouakchott",
    deadline: "2026-07-25",
    applicants: 7,
    status: "active",
    featured: true,
    minFollowers: 15000,
    spots: 2,
  },
  {
    id: "desert-experience",
    title: "Adrar desert experience vlog",
    businessId: "atar-tours",
    description:
      "Join one of our 3-day desert excursions (all expenses covered) and document the full experience: dunes, oases, Chinguetti, local food and stargazing. We want cinematic content that makes people book.",
    requirements: [
      "1 long-form vlog + 3 short clips",
      "Available for travel August 1–3",
      "Drone footage is a plus",
    ],
    category: "Lifestyle",
    platforms: ["YouTube", "Instagram"],
    budget: 45000,
    location: "Atar",
    deadline: "2026-07-28",
    applicants: 23,
    status: "active",
    featured: true,
    minFollowers: 25000,
    spots: 1,
  },
  {
    id: "bridal-packages",
    title: "Bridal season beauty packages",
    businessId: "noor-beauty",
    description:
      "Wedding season is coming. We want beauty creators to experience our full bridal package (henna, makeup, skincare) and share the transformation with their audience.",
    requirements: [
      "1 TikTok transformation video + Instagram post",
      "Before/after content encouraged",
      "Session at our Nouakchott salon",
    ],
    category: "Beauty",
    platforms: ["TikTok", "Instagram"],
    budget: 15000,
    location: "Nouakchott",
    deadline: "2026-07-18",
    applicants: 15,
    status: "active",
    featured: false,
    minFollowers: 10000,
    spots: 2,
  },
  {
    id: "english-course",
    title: "English intensive course promo",
    businessId: "sahel-academy",
    description:
      "Enrollment opens for our summer English intensive. We're looking for education or lifestyle creators to promote the course with authentic content about learning English in Mauritania.",
    requirements: [
      "2 TikTok videos over 2 weeks",
      "Include enrollment link in bio during campaign",
      "Free course seat included",
    ],
    category: "Education",
    platforms: ["TikTok", "Facebook"],
    budget: 10000,
    location: "Nouakchott",
    deadline: "2026-07-15",
    applicants: 9,
    status: "active",
    featured: false,
    minFollowers: 5000,
    spots: 3,
  },
  {
    id: "gaming-tournament",
    title: "Gaming café tournament coverage",
    businessId: "chinguitel-mobile",
    description:
      "We're sponsoring a FIFA tournament at Nouakchott's biggest gaming café. We need a gaming creator to cover the event live and produce a highlights video.",
    requirements: [
      "Live coverage on event day (July 22)",
      "1 highlights video within 3 days",
      "Interviews with winners",
    ],
    category: "Gaming",
    platforms: ["TikTok", "YouTube"],
    budget: 12000,
    location: "Nouakchott",
    deadline: "2026-07-22",
    applicants: 5,
    status: "active",
    featured: false,
    minFollowers: 10000,
    spots: 1,
  },
  {
    id: "iftar-menu",
    title: "Weekend brunch menu launch",
    businessId: "mauritrition-cafe",
    description:
      "Our new weekend brunch menu needs buzz. Casual, authentic content from foodies who love discovering new spots.",
    requirements: ["1 TikTok video", "Visit during a weekend brunch service"],
    category: "Food",
    platforms: ["TikTok"],
    budget: 8000,
    location: "Nouakchott",
    deadline: "2026-08-02",
    applicants: 4,
    status: "active",
    featured: false,
    minFollowers: 5000,
    spots: 4,
  },
];

export const applications: Application[] = [
  {
    id: "app-1",
    campaignId: "restaurant-opening",
    creatorId: "ahmed-elmokhtar",
    message:
      "I've covered 30+ restaurant openings in Nouakchott and my food content averages 400K views. I'd love to create a tasting story arc: teaser before opening, then a full experience video on launch day.",
    proposedPrice: 7000,
    status: "pending",
    submittedAt: "2026-06-28",
  },
  {
    id: "app-2",
    campaignId: "restaurant-opening",
    creatorId: "mohamed-lifestyle",
    message:
      "My audience loves discovering new places. I can bring a travel-story angle to the opening and cross-post to my YouTube community.",
    proposedPrice: 6000,
    status: "pending",
    submittedAt: "2026-06-29",
  },
  {
    id: "app-3",
    campaignId: "restaurant-opening",
    creatorId: "fatimetou-edu",
    message:
      "I'd frame it as 'study spots in Nouakchott' — your café is perfect for students. Different angle, highly engaged audience.",
    proposedPrice: 4000,
    status: "accepted",
    submittedAt: "2026-06-26",
  },
  {
    id: "app-4",
    campaignId: "eid-collection",
    creatorId: "mariem-fashion",
    message:
      "Melhfa styling is my specialty — my Eid lookbook last year hit 760K views. I can deliver a premium 3-look series with styling tips.",
    proposedPrice: 15000,
    status: "accepted",
    submittedAt: "2026-06-25",
  },
  {
    id: "app-5",
    campaignId: "smartphone-launch",
    creatorId: "sidi-tech",
    message:
      "I run the most-watched tech channel in Mauritania. I'll do a full review plus a comparison with last year's model, and highlight the installment plans.",
    proposedPrice: 12000,
    status: "pending",
    submittedAt: "2026-06-30",
  },
  {
    id: "app-6",
    campaignId: "bridal-packages",
    creatorId: "aicha-beauty",
    message:
      "Bridal transformations are my best-performing format (2.1M views on my last henna video). Happy to shoot a full before/after story.",
    proposedPrice: 10000,
    status: "rejected",
    submittedAt: "2026-06-24",
  },
];

// Applications shown in the *creator* dashboard (POV: Ahmed El Mokhtar)
export const myApplications: Application[] = [
  applications[0],
  {
    id: "app-7",
    campaignId: "iftar-menu",
    creatorId: "ahmed-elmokhtar",
    message: "Weekend brunch content is exactly my niche — count me in.",
    proposedPrice: 5000,
    status: "accepted",
    submittedAt: "2026-06-20",
  },
  {
    id: "app-8",
    campaignId: "desert-experience",
    creatorId: "ahmed-elmokhtar",
    message: "I'd love to bring my food-first storytelling to the desert: cooking over fire, oasis dates, nomad tea rituals.",
    proposedPrice: 9000,
    status: "rejected",
    submittedAt: "2026-06-18",
  },
];

export const stats = {
  creators: 850,
  businesses: 220,
  campaigns: 1400,
  paidOut: 4200000,
};

export const testimonials = [
  {
    quote:
      "We filled our opening weekend entirely through creator videos. Three creators, one campaign, 1.5M views — for less than the cost of a billboard.",
    name: "Oumar Ba",
    role: "Owner, Mauritrition Café",
    gradient: "from-emerald-400 to-green-600",
  },
  {
    quote:
      "MauriCreators turned my TikTok hobby into a real income. I've completed 14 campaigns and doubled my rate since joining.",
    name: "Ahmed El Mokhtar",
    role: "Food Creator, 85K followers",
    gradient: "from-emerald-400 to-cyan-500",
  },
  {
    quote:
      "Finding trustworthy creators used to take weeks of DMs. Now I post a campaign and get vetted applications within hours.",
    name: "Vatma Mint Saleck",
    role: "Marketing Lead, Boutique Sahara",
    gradient: "from-rose-400 to-fuchsia-600",
  },
];

export const faqs = [
  {
    q: "How do payments work?",
    a: "Businesses fund campaigns in MRU via bank transfer or mobile money (Bankily, Masrvi, Sedad). Funds are held until the creator delivers the agreed content, then released within 48 hours.",
  },
  {
    q: "Is MauriCreators free for creators?",
    a: "Yes. Creating a profile and applying to campaigns is free. Pro unlocks unlimited applications, a verified badge and profile boosting.",
  },
  {
    q: "How are creators vetted?",
    a: "We verify identity, audience authenticity and engagement rates before granting the verified badge. Businesses can see real follower counts and past campaign ratings.",
  },
  {
    q: "What if a creator doesn't deliver?",
    a: "Funds are only released after delivery is confirmed. If content isn't delivered by the deadline, the business is fully refunded.",
  },
  {
    q: "Which cities do you cover?",
    a: "We're live across Mauritania — most campaigns are in Nouakchott and Nouadhibou, with growing activity in Atar, Rosso and Kaédi.",
  },
  {
    q: "Can international brands post campaigns?",
    a: "Yes, any brand targeting the Mauritanian market can post campaigns and pay in MRU, EUR or USD.",
  },
];

export function getBusiness(id: string) {
  return businesses.find((b) => b.id === id);
}
export function getCreator(id: string) {
  return creators.find((c) => c.id === id);
}
export function getCampaign(id: string) {
  return campaigns.find((c) => c.id === id);
}
export function totalFollowers(c: Creator) {
  return c.socials.reduce((s, x) => s + x.followers, 0);
}
