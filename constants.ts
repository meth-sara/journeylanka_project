
import { Interest, Activity } from './types';

export const LOCATIONS = [
  'Whole Island',
  'Colombo',
  'Kandy',
  'Sigiriya & Dambulla',
  'Nuwara Eliya',
  'Ella',
  'Yala National Park',
  'Mirissa & Weligama',
  'Galle',
  'Trincomalee'
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    name: 'Sigiriya Rock Fortress',
    description: 'Climb the ancient lion rock for breathtaking views.',
    location: 'Sigiriya',
    duration: '3 hours',
    cost: 30,
    image: 'https://images.unsplash.com/photo-1588598116712-32b005e83ec2?auto=format&fit=crop&q=80&w=800',
    crowdLevel: 'High',
    isHiddenGem: false
  },
  {
    id: '2',
    name: 'Pidurangala Rock',
    description: 'The off-beat alternative to Sigiriya with the best sunset view.',
    location: 'Sigiriya',
    duration: '2 hours',
    cost: 5,
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&q=80&w=800',
    crowdLevel: 'Low',
    isHiddenGem: true
  },
  {
    id: '3',
    name: 'Nine Arches Bridge',
    description: 'Iconic railway bridge tucked in the lush green tea fields.',
    location: 'Ella',
    duration: '1.5 hours',
    cost: 0,
    image: 'https://images.unsplash.com/photo-1526481280693-3bfa756150f1?auto=format&fit=crop&q=80&w=800',
    crowdLevel: 'Medium',
    isHiddenGem: false
  },
  {
    id: '4',
    name: 'Bomburu Ella Waterfall',
    description: 'Widest waterfall in Sri Lanka, hidden deep in the forest.',
    location: 'Nuwara Eliya',
    duration: '4 hours',
    cost: 2,
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
    weatherWarning: '⚠️ Rain Forecast: Steep path can be slippery.',
    crowdLevel: 'Low',
    isHiddenGem: true
  },
  {
    id: '5',
    name: 'Galle Fort Walk',
    description: 'Dutch colonial architecture meets the Indian Ocean.',
    location: 'Galle',
    duration: '2 hours',
    cost: 0,
    image: 'https://images.unsplash.com/photo-1627440478061-0775837651c6?auto=format&fit=crop&q=80&w=800',
    crowdLevel: 'Medium',
    isHiddenGem: false
  },
  {
    id: '6',
    name: 'Temple of the Tooth',
    description: 'Sacred Buddhist temple in the heart of Kandy.',
    location: 'Kandy',
    duration: '2 hours',
    cost: 10,
    image: 'https://images.unsplash.com/photo-1582234053335-513470776b97?auto=format&fit=crop&q=80&w=800',
    crowdLevel: 'High',
    isHiddenGem: false
  }
];

export const TRANSPORT_COSTS = {
  PUBLIC: {
    base: 5,
    perKm: 0.1,
    adventureRating: 'High',
    carbonFootprint: 'Low'
  },
  PRIVATE: {
    base: 40,
    perKm: 0.8,
    adventureRating: 'Medium',
    carbonFootprint: 'Medium'
  }
};
