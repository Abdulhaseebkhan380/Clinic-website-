/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ClinicService {
  id: string;
  title: string;
  description: string;
  detailedPoints: string[];
  iconName: "Baby" | "TrendingUp" | "Sparkles" | "Activity" | "ShieldAlert";
  tags: string[];
}

export interface WellnessAssessment {
  overview: string;
  potentialImbalances: string[];
  nutritionalDietaryFocus: string[];
  supportiveLifestyleRemedies: string[];
  recommendedLabTests: string[];
  naturopathicAconite: string;
  medicalDisclaimer: string;
  isDemoFallback?: boolean;
  fallbackMessage?: string;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  mainGoal: string;
  preferredTime: string;
  referralSource: string;
  notes: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  condition: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Insurance & Pricing" | "Treatment Options";
}
