export interface HousePlacement {
  planet: string; // "Asc", "Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"
  rashi: string;   // Name of the Rashi in the requested language (e.g. "Mesha / Aries")
  rashiNum: number; // 1 to 12 (Aries=1, Taurus=2, ..., Pisces=12)
  house: number;    // 1 to 12 (1st House, 2nd House, etc.)
}

export interface AstrologyProfile {
  sunSign: string;
  moonSign: string;
  nakshatra: string;
  nakshatraPada: number;
  ascendant: string;
  rulingPlanet: string;
  luckyColor: string;
  luckyColorReason: string;
  luckyNumber: number;
  luckyNumberReason: string;
}

export interface AstrologyPredictions {
  general: string;
  career: string;
  health: string;
  relationships: string;
  remedy: string;
}

export interface MuhuratItem {
  name: string;
  time: string;
  status: string; // e.g., "Highly Auspicious", "Auspicious", "Inauspicious", "Neutral"
  activity: string;
}

export interface KundaliData {
  ascendantRashiNum: number;
  housePlacements: HousePlacement[];
}

export interface AstrologyResponse {
  profile: AstrologyProfile;
  kundali: KundaliData;
  predictions: AstrologyPredictions;
  muhurat: MuhuratItem[];
}

export type SupportedLanguage = 'en' | 'hi' | 'kn' | 'ta';

export interface UserInput {
  name: string;
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  pob: string;
  gender: 'Male' | 'Female' | 'Other';
  language: SupportedLanguage;
}
