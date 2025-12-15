import React from 'react';

export interface ScheduleItem {
  time: string;
  activity: string;
  description?: string;
  icon?: React.ReactNode;
  type?: 'course' | 'activity' | 'meal';
}

export interface DaySchedule {
  day: string;
  title: string;
  theme: string;
  items: ScheduleItem[];
}

export interface Speaker {
  name: string;
  title: string;
  role: string;
  description: string;
  expertise: string[];
  imagePlaceholder: string;
}

export interface PricingTier {
  title: string;
  price: number;
  originalPrice?: number;
  features: string[];
  recommended: boolean;
}