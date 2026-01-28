
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import PlannerForm from './components/PlannerForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import BudgetComparison from './components/BudgetComparison';
import { UserPreferences, Itinerary } from './types';
import { generateItinerary } from './services/gemini';
// Fixed: Added Compass to the lucide-react imports
import { Map, List, Palmtree, Compass } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'plan' | 'itinerary' | 'budget'>('plan');
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState(false);
  const [showHiddenGems, setShowHiddenGems] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const handleGenerate = async (prefs: UserPreferences) => {
    setLoading(true);
    // Add artificial delay for "AI thinking" experience
    await new Promise(resolve => setTimeout(resolve, 2000));
    try {
      const result = await generateItinerary(prefs);
      setItinerary(result);
      setActiveTab('itinerary');
    } catch (error) {
      console.error("Failed to generate itinerary", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleHiddenGems = () => {
    setShowHiddenGems(!showHiddenGems);
    // In a real app, we'd trigger a regenerate or filter the local state
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="relative">
        {/* Background Blobs for tropical vibe */}
        <div className="fixed top-0 -left-4 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="fixed top-0 -right-4 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="fixed -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />

        <div className="relative z-10 py-8">
          {activeTab === 'plan' && (
            <PlannerForm onGenerate={handleGenerate} isLoading={loading} />
          )}

          {activeTab === 'itinerary' && itinerary && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <div className="inline-flex bg-slate-100 p-1 rounded-xl shadow-inner">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-500'}`}
                  >
                    <List size={16} /> List View
                  </button>
                  <button 
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-500'}`}
                  >
                    <Map size={16} /> Map View
                  </button>
                </div>
              </div>

              {viewMode === 'list' ? (
                <ItineraryDisplay 
                  itinerary={itinerary} 
                  onHiddenGemsToggle={toggleHiddenGems}
                  showHiddenGems={showHiddenGems}
                />
              ) : (
                <div className="glass rounded-3xl overflow-hidden aspect-video relative flex flex-col items-center justify-center p-8 text-center bg-slate-900/5">
                  <img 
                    src="https://images.unsplash.com/photo-1521464302485-22398c3e9210?auto=format&fit=crop&q=80&w=1200" 
                    alt="Map Placeholder" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                  />
                  <Palmtree size={64} className="text-teal-600 mb-4 animate-bounce" />
                  <h3 className="text-2xl font-bold text-slate-800 relative z-10">Live Map View Coming Soon</h3>
                  <p className="text-slate-500 max-w-md relative z-10">We are integrating high-resolution topographical data to show your elevation gains through the tea country.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'itinerary' && !itinerary && (
            <div className="text-center py-20">
              <Compass size={48} className="mx-auto text-slate-300 mb-4 animate-spin-slow" />
              <h3 className="text-xl font-bold text-slate-400">No itinerary generated yet.</h3>
              <button 
                onClick={() => setActiveTab('plan')}
                className="mt-4 text-teal-600 font-semibold hover:underline"
              >
                Start Planning →
              </button>
            </div>
          )}

          {activeTab === 'budget' && itinerary && (
            <BudgetComparison itinerary={itinerary} />
          )}

          {activeTab === 'budget' && !itinerary && (
            <div className="text-center py-20">
              <h3 className="text-xl font-bold text-slate-400">Please generate an itinerary first.</h3>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;
