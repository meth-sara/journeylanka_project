
export enum TransportMode {
  PUBLIC = 'PUBLIC',
  PRIVATE = 'PRIVATE'
}

export enum Interest {
  BEACHES = 'Beaches',
  CULTURE = 'Culture',
  WILDLIFE = 'Wildlife',
  HIDDEN_GEMS = 'Hidden Gems',
  HIKING = 'Hiking',
  FOOD = 'Food'
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  location: string;
  duration: string;
  cost: number;
  image: string;
  weatherWarning?: string;
  crowdLevel: 'Low' | 'Medium' | 'High';
  isHiddenGem: boolean;
}

export interface DayPlan {
  day: number;
  city: string;
  activities: Activity[];
  travelTime?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  duration: number;
  budgetPerDay: number;
  totalCost: number;
  transportMode: TransportMode;
  days: DayPlan[];
}

export interface UserPreferences {
  destination: string;
  budget: number;
  interests: Interest[];
  transport: TransportMode;
  days: number;
}
