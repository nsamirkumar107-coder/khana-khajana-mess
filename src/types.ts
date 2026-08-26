export type Language = 'hi' | 'en';

export interface MealRoutine {
  day: string;
  dayHindi: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, etc.
  breakfast: string;
  breakfastHindi: string;
  lunch: string;
  lunchHindi: string;
  dinner: string;
  dinnerHindi: string;
  isSpecial?: boolean;
  specialBadge?: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  titleHindi: string;
  badge: string;
  badgeHindi: string;
  price: number;
  period: string;
  periodHindi: string;
  featured: boolean;
  features: string[];
  featuresHindi: string[];
  mealsIncluded: string[];
}

export interface MessFeature {
  icon: string;
  title: string;
  titleHindi: string;
  description: string;
  descriptionHindi: string;
}
