
import React, { useState } from 'react';
import { UserPreferences, Interest, TransportMode } from '../types';
import { LOCATIONS } from '../constants';
import { Sparkles, MapPin, Calendar, DollarSign, Train, Car } from 'lucide-react';

interface PlannerFormProps {
  onGenerate: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

const PlannerForm: React.FC<PlannerFormProps> = ({ onGenerate, isLoading }) => {
  const [prefs, setPrefs] = useState<UserPreferences>({
    destination: LOCATIONS[0],
    budget: 50,
    interests: [Interest.BEACHES, Interest.CULTURE],
    transport: TransportMode.PUBLIC,
    days: 7
  });

  const toggleInterest = (interest: Interest) => {
    setPrefs(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
          Plan your perfect Sri Lanka <span className="text-teal-600">Trip in seconds.</span>
        </h1>
        <p className="text-lg text-slate-600">
          Our AI analyzes local weather, crowd data, and your interests to build the ultimate tropical route.
        </p>
      </div>

      <div className="glass rounded-3xl p-8 shadow-xl shadow-teal-900/5">
        <div className="space-y-6">
          {/* Destination */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <MapPin size={18} className="text-teal-500" /> Destination
            </label>
            <select 
              value={prefs.destination}
              onChange={(e) => setPrefs({...prefs, destination: e.target.value})}
              className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 transition-all outline-none"
            >
              {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Days */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Calendar size={18} className="text-teal-500" /> Duration (Days)
              </label>
              <input 
                type="number"
                min="1"
                max="30"
                value={prefs.days}
                onChange={(e) => setPrefs({...prefs, days: parseInt(e.target.value)})}
                className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>
            {/* Budget */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <DollarSign size={18} className="text-teal-500" /> Budget / Day ($)
              </label>
              <input 
                type="range"
                min="10"
                max="500"
                value={prefs.budget}
                onChange={(e) => setPrefs({...prefs, budget: parseInt(e.target.value)})}
                className="w-full accent-teal-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-4"
              />
              <div className="text-center font-bold text-teal-700">${prefs.budget}</div>
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Interests</label>
            <div className="flex flex-wrap gap-2">
              {Object.values(Interest).map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    prefs.interests.includes(interest)
                      ? 'bg-teal-600 text-white shadow-lg shadow-teal-200'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-teal-300'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Transport */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Transport Preference</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPrefs({...prefs, transport: TransportMode.PUBLIC})}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                  prefs.transport === TransportMode.PUBLIC
                    ? 'border-teal-600 bg-teal-50 text-teal-700'
                    : 'border-slate-200 text-slate-500'
                }`}
              >
                <Train size={20} /> Public
              </button>
              <button
                onClick={() => setPrefs({...prefs, transport: TransportMode.PRIVATE})}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
                  prefs.transport === TransportMode.PRIVATE
                    ? 'border-orange-600 bg-orange-50 text-orange-700'
                    : 'border-slate-200 text-slate-500'
                }`}
              >
                <Car size={20} /> Private
              </button>
            </div>
          </div>

          <button
            onClick={() => onGenerate(prefs)}
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-lg shadow-xl shadow-teal-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                AI is optimizing your route...
              </>
            ) : (
              <>
                <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                Generate Itinerary
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlannerForm;
