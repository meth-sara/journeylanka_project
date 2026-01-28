
import React from 'react';
import { Itinerary, Activity } from '../types';
// Fixed: Added Sparkles to the lucide-react imports
import { MapPin, Clock, CloudRain, Users, Info, ChevronRight, Wand2, Sparkles } from 'lucide-react';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
  onHiddenGemsToggle: () => void;
  showHiddenGems: boolean;
}

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
  <div className="relative group overflow-hidden bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
    <div className="h-48 overflow-hidden relative">
      <img 
        src={activity.image} 
        alt={activity.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      {activity.isHiddenGem && (
        <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1">
          <Wand2 size={10} /> Hidden Gem
        </div>
      )}
    </div>
    <div className="p-4">
      <h4 className="font-bold text-slate-800 text-lg mb-1">{activity.name}</h4>
      <p className="text-slate-500 text-sm line-clamp-2 mb-3">{activity.description}</p>
      
      <div className="flex flex-wrap gap-2 items-center text-xs">
        <div className="flex items-center gap-1 text-slate-600 bg-slate-50 px-2 py-1 rounded-lg">
          <Clock size={12} /> {activity.duration}
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
          activity.crowdLevel === 'High' ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'
        }`}>
          <Users size={12} /> {activity.crowdLevel} Crowd
        </div>
      </div>

      {activity.weatherWarning && (
        <div className="mt-3 flex items-start gap-2 text-[11px] bg-amber-50 text-amber-700 p-2 rounded-lg leading-tight border border-amber-100">
          <CloudRain size={14} className="shrink-0" />
          {activity.weatherWarning}
        </div>
      )}
    </div>
  </div>
);

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary, onHiddenGemsToggle, showHiddenGems }) => {
  return (
    <div className="py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{itinerary.title}</h2>
          <p className="text-slate-500">Optimized route for maximum adventure</p>
        </div>
        
        <button 
          onClick={onHiddenGemsToggle}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all shadow-lg ${
            showHiddenGems 
            ? 'bg-orange-500 text-white shadow-orange-200' 
            : 'bg-white text-slate-700 border border-slate-200 shadow-slate-100'
          }`}
        >
          <Sparkles size={18} />
          {showHiddenGems ? 'Disable Discovery Mode' : 'Enable Discovery Mode'}
        </button>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-green-500 to-teal-500/10 md:-translate-x-1/2" />

        <div className="space-y-16">
          {itinerary.days.map((day, idx) => (
            <div key={idx} className="relative">
              {/* Day Marker */}
              <div className="absolute left-0 md:left-1/2 -translate-x-[6px] md:-translate-x-1/2 w-8 h-8 rounded-full bg-teal-600 border-4 border-white flex items-center justify-center text-white text-[10px] font-bold z-10 shadow-lg">
                D{day.day}
              </div>

              <div className={`flex flex-col md:flex-row gap-8 items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <div className="bg-teal-50 inline-block px-3 py-1 rounded-lg text-teal-700 text-xs font-bold mb-3 flex items-center gap-1">
                    <MapPin size={12} /> {day.city}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Day {day.day}: Explore {day.city}</h3>
                  
                  <div className="grid grid-cols-1 gap-6">
                    {day.activities.map(activity => (
                      <ActivityCard key={activity.id} activity={activity} />
                    ))}
                  </div>
                </div>

                <div className="hidden md:flex w-1/2 justify-center items-center py-20">
                  {day.travelTime && (
                    <div className="bg-white/50 px-6 py-4 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 flex flex-col items-center gap-2">
                      <Clock size={24} />
                      <span className="text-sm font-medium">{day.travelTime}</span>
                      <ChevronRight className="rotate-90 md:rotate-0" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ItineraryDisplay;
