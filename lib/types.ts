export type Platform = "TikTok" | "Instagram" | "YouTube" | "Facebook";

export type Category =
  | "Food"
  | "Fashion"
  | "Gaming"
  | "Beauty"
  | "Technology"
  | "Education"
  | "Lifestyle";

export type ApplicationStatus = "pending" | "accepted" | "rejected";
export type CampaignStatus = "active" | "draft" | "completed";

export interface SocialLink {
  platform: Platform;
  handle: string;
  followers: number;
}

export interface Creator {
  id: string;
  name: string;
  username: string;
  location: string;
  bio: string;
  categories: Category[];
  languages: string[];
  socials: SocialLink[];
  engagementRate: number; // percent
  completedCampaigns: number;
  rating: number;
  priceMin: number; // MRU per video
  priceMax: number;
  verified: boolean;
  portfolio: { title: string; platform: Platform; views: string }[];
  avatarGradient: string;
}

export interface Business {
  id: string;
  name: string;
  industry: string;
  description: string;
  location: string;
  website: string;
  logoGradient: string;
  campaignsPosted: number;
  verified: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  businessId: string;
  description: string;
  requirements: string[];
  category: Category;
  platforms: Platform[];
  budget: number; // MRU
  location: string;
  deadline: string; // ISO date
  applicants: number;
  status: CampaignStatus;
  featured: boolean;
  minFollowers: number;
  spots: number;
}

export interface Application {
  id: string;
  campaignId: string;
  creatorId: string;
  message: string;
  proposedPrice: number;
  status: ApplicationStatus;
  submittedAt: string;
}
