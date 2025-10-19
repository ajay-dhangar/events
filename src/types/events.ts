export interface EventCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  slug: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  categoryId: string;
  categoryName: string;
  host: string;
  bannerImage: string;
  eventDate: string;
  eventEndDate?: string;
  location: string;
  registrationLink?: string;
  replayLink?: string;
  summaryLink?: string;
  status: 'upcoming' | 'ongoing' | 'past';
  isFeatured: boolean;
}

export interface Speaker {
  id: string;
  eventId: string;
  name: string;
  bio: string;
  image: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface EventSchedule {
  id: string;
  time: string;
  activity: string;
  description: string;
  displayOrder: number;
}

export interface OpenSourceProgram {
  id: string;
  name: string;
  slug: string;
  organizer: string;
  logoImage: string;
  bannerImage: string;
  description: string;
  duration: string;
  eligibility: string;
  programType: 'Global' | 'Community';
  participationLink: string;
  githubRepo?: string;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
}

export interface GalleryItem {
  id: string;
  eventId?: string;
  programId?: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  caption?: string;
  year?: number;
}
