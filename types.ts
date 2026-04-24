export enum OfficeLocation {
  NOIDA_CORP_PARK = 'Noida Corporate Park (Sec 62)',
  GURGAON_CYBER_CITY = 'Gurgaon Cyber City',
  DELHI_CP_HUB = 'Delhi CP Hub',
  BANGALORE_HQ = 'Bangalore HQ'
}

export interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarUrl: string;
  greenPoints: number;
  topics: string[];
  // Secure Profile Details
  email?: string;
  homeAddress?: string;
  officeLocation?: OfficeLocation | string;
  preferredTime?: string;
}

export interface Ride {
  id: string;
  driver: User;
  origin: string;
  destination: string;
  departureTime: string;
  seatsAvailable: number;
  matchScore: number; // 0-100
  distance: number; // km
  carbonSaved: number; // kg
  originCoords?: { lat: number; lng: number }; // Added for map integration
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  trips: number;
  points: number;
}

export interface ImpactStats {
  totalCo2Saved: number;
  parkingSpotsSaved: number;
  treesEquivalent: number;
  fuelCostSaved: number; // In Rupees
}

export type NotificationType = 'match' | 'system' | 'request';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: number;
  isRead: boolean;
  actionLabel?: string;
  onAction?: () => void;
}