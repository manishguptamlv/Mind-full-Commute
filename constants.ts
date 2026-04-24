import { Ride, LeaderboardEntry, User, ImpactStats, OfficeLocation } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Manish Gupta',
  role: 'Technical Lead',
  department: 'Engineering',
  avatarUrl: 'https://i.pravatar.cc/150?u=manish',
  greenPoints: 1450,
  topics: ['Cloud Architecture', 'EV Trends', 'Badminton'],
  email: 'manish.gupta@mindfulcommute.com',
  homeAddress: 'Sector 78, Noida',
  officeLocation: OfficeLocation.NOIDA_CORP_PARK,
  preferredTime: '09:00 AM'
};

export const MOCK_RIDES: Ride[] = [
  {
    id: 'r1',
    driver: {
      id: 'd1',
      name: 'Sarah Jenkin',
      role: 'UX Designer',
      department: 'Design',
      avatarUrl: 'https://i.pravatar.cc/150?u=sarah',
      greenPoints: 3400,
      topics: ['Typography', 'Hiking', 'Vegan Cooking'],
    },
    origin: 'Sector 18, Noida',
    destination: 'Noida Corporate Park (Sec 62)',
    departureTime: '08:45 AM',
    seatsAvailable: 2,
    matchScore: 95,
    distance: 8.5,
    carbonSaved: 2.2,
    originCoords: { lat: 28.5708, lng: 77.3271 }
  },
  {
    id: 'r2',
    driver: {
      id: 'd2',
      name: 'Rajesh Koothrappali',
      role: 'Data Scientist',
      department: 'Analytics',
      avatarUrl: 'https://i.pravatar.cc/150?u=rajesh',
      greenPoints: 2100,
      topics: ['Astrophysics', 'Python', 'Indian Food'],
    },
    origin: 'Indirapuram, Ghaziabad',
    destination: 'Noida Corporate Park (Sec 62)',
    departureTime: '09:00 AM',
    seatsAvailable: 1,
    matchScore: 88,
    distance: 12.0,
    carbonSaved: 2.8,
    originCoords: { lat: 28.6415, lng: 77.3714 }
  },
  {
    id: 'r3',
    driver: {
      id: 'd3',
      name: 'Priya Sharma',
      role: 'HR Manager',
      department: 'Human Resources',
      avatarUrl: 'https://i.pravatar.cc/150?u=priya',
      greenPoints: 890,
      topics: ['Team Building', 'Yoga', 'Travel'],
    },
    origin: 'Mayur Vihar Phase 1',
    destination: 'Noida Corporate Park (Sec 62)',
    departureTime: '08:30 AM',
    seatsAvailable: 3,
    matchScore: 75,
    distance: 9.5,
    carbonSaved: 2.1,
    originCoords: { lat: 28.6125, lng: 77.2917 }
  },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user: MOCK_RIDES[0].driver, trips: 42, points: 3400 },
  { rank: 2, user: MOCK_RIDES[1].driver, trips: 35, points: 2100 },
  { rank: 3, user: CURRENT_USER, trips: 22, points: 1450 },
  { rank: 4, user: MOCK_RIDES[2].driver, trips: 12, points: 890 },
];

export const MOCK_STATS: ImpactStats = {
  totalCo2Saved: 12450, // kg
  parkingSpotsSaved: 85,
  treesEquivalent: 450,
  fuelCostSaved: 350000, // INR
};