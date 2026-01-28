
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, Itinerary, TransportMode, Interest } from '../types';
import { MOCK_ACTIVITIES } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateItinerary(prefs: UserPreferences): Promise<Itinerary> {
  // In a real app, we'd prompt Gemini. Here we combine AI logic with our curated mock data
  // to ensure a high-quality visual experience.
  
  // Simulate intelligent selection based on interests
  const filteredActivities = MOCK_ACTIVITIES.filter(a => {
    if (prefs.interests.includes(Interest.HIDDEN_GEMS) && a.isHiddenGem) return true;
    if (prefs.interests.includes(Interest.CULTURE) && a.location === 'Kandy') return true;
    if (prefs.interests.includes(Interest.HIKING) && (a.location === 'Ella' || a.location === 'Sigiriya')) return true;
    return !a.isHiddenGem; // Default to major spots if no specific match
  }).slice(0, prefs.days * 2);

  const days = [];
  for (let i = 1; i <= prefs.days; i++) {
    const dayActivities = filteredActivities.slice((i-1)*2, i*2);
    if (dayActivities.length === 0) dayActivities.push(MOCK_ACTIVITIES[0]);
    
    days.push({
      day: i,
      city: dayActivities[0].location,
      activities: dayActivities,
      travelTime: i > 1 ? '3-4 hours via Train/Car' : undefined
    });
  }

  const transportMultiplier = prefs.transport === TransportMode.PRIVATE ? 5 : 1;
  const totalCost = (prefs.budget * prefs.days) + (prefs.days * 15 * transportMultiplier);

  return {
    id: Math.random().toString(36).substr(2, 9),
    title: `${prefs.days} Days in ${prefs.destination}`,
    duration: prefs.days,
    budgetPerDay: prefs.budget,
    totalCost,
    transportMode: prefs.transport,
    days
  };
}
