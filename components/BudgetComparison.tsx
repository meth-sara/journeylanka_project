
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Itinerary, TransportMode } from '../types';
import { TrendingDown, Leaf, Shield, Heart } from 'lucide-react';

interface BudgetComparisonProps {
  itinerary: Itinerary;
}

const BudgetComparison: React.FC<BudgetComparisonProps> = ({ itinerary }) => {
  const data = [
    { name: 'Accommodation', value: itinerary.totalCost * 0.4 },
    { name: 'Food', value: itinerary.totalCost * 0.25 },
    { name: 'Transport', value: itinerary.totalCost * 0.2 },
    { name: 'Activities', value: itinerary.totalCost * 0.15 },
  ];

  const COLORS = ['#0d9488', '#16a34a', '#f97316', '#0ea5e9'];

  const transportComparison = [
    { name: 'Public', cost: 15, comfort: 4, carbon: 2 },
    { name: 'Private', cost: 85, comfort: 9, carbon: 7 },
  ];

  return (
    <div className="space-y-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Breakdown */}
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Estimated Cost Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
            <span className="text-3xl font-extrabold text-teal-600">${itinerary.totalCost.toFixed(0)}</span>
            <p className="text-sm text-slate-500 uppercase tracking-widest mt-1">Total Trip Estimate</p>
          </div>
        </div>

        {/* Eco Tracker */}
        <div className="bg-teal-900 text-white p-8 rounded-3xl shadow-xl shadow-teal-200/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-teal-500/20 rounded-2xl flex items-center justify-center">
              <Leaf className="text-teal-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Eco-Travel Score</h3>
              <p className="text-teal-300/60 text-sm">Carbon footprint analysis</p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Sustainability Rating</span>
                <span className="font-bold">8.4/10</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[84%] h-full bg-teal-400 rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <Shield size={20} className="text-teal-400 mb-2" />
                <h4 className="font-bold text-sm">Ethical Impact</h4>
                <p className="text-xs text-teal-100/60">Using local guides & home stays</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <TrendingDown size={20} className="text-teal-400 mb-2" />
                <h4 className="font-bold text-sm">Emissions</h4>
                <p className="text-xs text-teal-100/60">32kg CO2 saved vs full car travel</p>
              </div>
            </div>

            <div className="text-xs italic text-teal-100/40 text-center">
              "Every train ride in Sri Lanka reduces your footprint by 85% compared to a private car."
            </div>
          </div>
        </div>
      </div>

      {/* Transport Comparison Card */}
      <div className="glass p-8 rounded-3xl">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Transport Module: Public vs Private</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transportComparison}>
                <XAxis dataKey="name" />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Legend />
                <Bar dataKey="cost" fill="#f97316" radius={[4, 4, 0, 0]} name="Price index" />
                <Bar dataKey="comfort" fill="#0d9488" radius={[4, 4, 0, 0]} name="Comfort level" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            <div className={`p-4 rounded-2xl border-2 ${itinerary.transportMode === TransportMode.PUBLIC ? 'border-teal-500 bg-teal-50' : 'border-slate-100'}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-slate-800">Public Transport (Current Selection)</span>
                <TrendingDown size={18} className="text-teal-600" />
              </div>
              <p className="text-sm text-slate-600">Train journeys in the hill country are world-famous. High adventure, incredibly cheap, but slower.</p>
            </div>
            <div className={`p-4 rounded-2xl border-2 ${itinerary.transportMode === TransportMode.PRIVATE ? 'border-orange-500 bg-orange-50' : 'border-slate-100'}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-slate-800">Private Taxi / Tuk-tuk</span>
                <Heart size={18} className="text-orange-600" />
              </div>
              <p className="text-sm text-slate-600">Maximum comfort, door-to-door service, and flexible timing. Recommended for larger groups.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetComparison;
