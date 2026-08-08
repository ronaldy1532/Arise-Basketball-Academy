export type Tab = 'accueil' | 'academie' | 'staff' | 'activites' | 'sponsoring' | 'contact' | 'inscription';

export interface ContactFormInput {
  nom: string;
  email: string;
  tel: string;
  sujet: string;
  message: string;
}

export interface SponsorFormula {
  id: string;
  name: string;
  price: string;
  period: string;
  benefits: string[];
  isLeader?: boolean;
  ctaText: string;
}

export interface StaffMember {
  name: string;
  role: string;
  image: string;
}

export interface ProgramItem {
  title: string;
  category: string;
  description: string;
  image?: string;
  icon?: string;
}

export interface CibleItem {
  ageRange: string;
  title: string;
  description: string;
  image: string;
}
