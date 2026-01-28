
import React from 'react';
import { Compass, Map, Calculator, Palmtree } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'plan' | 'itinerary' | 'budget';
  onTabChange: (tab: 'plan' | 'itinerary' | 'budget') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={() => onTabChange('plan')}>
            <Palmtree className="text-teal-600 w-8 h-8" />
            <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
              JourneyLanka
            </span>
          </div>
          
          <div className="hidden md:flex gap-8">
            <button 
              onClick={() => onTabChange('plan')}
              className={`flex items-center gap-2 ${activeTab === 'plan' ? 'text-teal-600 font-semibold' : 'text-slate-500'}`}
            >
              <Compass size={20} /> Plan Trip
            </button>
            <button 
              onClick={() => onTabChange('itinerary')}
              className={`flex items-center gap-2 ${activeTab === 'itinerary' ? 'text-teal-600 font-semibold' : 'text-slate-500'}`}
            >
              <Map size={20} /> Itinerary
            </button>
            <button 
              onClick={() => onTabChange('budget')}
              className={`flex items-center gap-2 ${activeTab === 'budget' ? 'text-teal-600 font-semibold' : 'text-slate-500'}`}
            >
              <Calculator size={20} /> Budget
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20 max-w-7xl mx-auto px-4">
        {children}
      </main>

      {/* Mobile Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-white/20 px-6 py-3">
        <div className="flex justify-between items-center">
          <button onClick={() => onTabChange('plan')} className="flex flex-col items-center gap-1">
            <Compass size={24} className={activeTab === 'plan' ? 'text-teal-600' : 'text-slate-400'} />
            <span className="text-xs">Plan</span>
          </button>
          <button onClick={() => onTabChange('itinerary')} className="flex flex-col items-center gap-1">
            <Map size={24} className={activeTab === 'itinerary' ? 'text-teal-600' : 'text-slate-400'} />
            <span className="text-xs">Route</span>
          </button>
          <button onClick={() => onTabChange('budget')} className="flex flex-col items-center gap-1">
            <Calculator size={24} className={activeTab === 'budget' ? 'text-teal-600' : 'text-slate-400'} />
            <span className="text-xs">Budget</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
