import React from 'react';
import StatsCard from '../StatsCard';
import RideCard from '../RideCard';
import Leaderboard from '../Leaderboard';
import SustainabilityChart from '../SustainabilityChart';
import { MOCK_RIDES, MOCK_STATS } from '../../constants';
import { Map, Filter, ArrowRight } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';

const DashboardView: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <>
      <StatsCard stats={MOCK_STATS} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Find Header */}
          <div className="flex items-center justify-between">
             <h2 className="font-display font-semibold text-lg text-gray-800">Suggested For You</h2>
             <button onClick={() => navigate('find-ride')} className="text-sm font-medium text-primary hover:text-blue-700 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
             </button>
          </div>

          {/* Ride Cards Grid - Preview (First 2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_RIDES.slice(0, 2).map(ride => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>

           {/* Graph Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
              <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display font-semibold text-gray-900">Your Carbon Impact</h3>
                  <div className="flex gap-2">
                      <span className="w-3 h-3 rounded-full bg-secondary"></span>
                      <span className="text-xs text-gray-500">kg CO2 Saved</span>
                  </div>
              </div>
              <SustainabilityChart />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <Leaderboard />
          
          {/* Promotion Card */}
           <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-md p-6 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2">Offer a Ride?</h3>
                    <p className="text-indigo-100 text-sm mb-4">Earn 2x Green Points for driving colleagues this week.</p>
                    <button onClick={() => navigate('offer-ride')} className="bg-white text-indigo-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors">
                        Create Schedule
                    </button>
                </div>
                <div className="absolute -right-4 -bottom-10 opacity-20 transform rotate-12">
                   <Map className="w-32 h-32" />
                </div>
           </div>
        </div>
      </div>
    </>
  );
};

export default DashboardView;