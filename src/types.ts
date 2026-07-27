export interface ProgramItem {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'all' | 'strength' | 'cardio' | 'functional' | 'floor';
  description: string;
  image: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  timeAgo: string;
  comment: string;
  initials: string;
}

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  preferredDay: string;
  preferredTime: string;
  interestedIn: string;
}

export interface OperatingHours {
  day: string;
  time: string;
  isOpen: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
