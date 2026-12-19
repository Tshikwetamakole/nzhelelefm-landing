export interface Programme {
  id: string;
  title: string;
  description: string;
  broadcastTime?: string;
  imageUrl?: string;
}

export interface Presenter {
  id: string;
  radioName: string | null;
  fullName: string;
  biography: string;
  programme: string | null;
  musicInterests: string[];
  imageUrl: string | null;
  imageAlt?: string;
  socialMediaLinks: { platform: string; url: string }[];
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  publishedAt?: string;
  imageUrl?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  startsAt?: string;
  location?: string;
  imageUrl?: string;
}

export interface AdvertisingService {
  id: string;
  title: string;
}

export interface AdvertisingRate {
  label: string;
  rate: string;
}
