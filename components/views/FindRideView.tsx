import React from 'react';
import RideCard from '../RideCard';
import { MOCK_RIDES } from '../../constants';
import { Map, Filter, Search } from 'lucide-react';
import InteractiveMap from '../InteractiveMap';

const FindRideView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input 
                type="text" 
                placeholder="Search by location, name, or company..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
         </div>

         <div className="flex items-center gap-2 w-full md:w-auto">
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-lg focus:ring-primary focus:border-primary py-2.5 px-3">
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Design</option>
              <option>HR</option>
            </select>
            <button className="p-2.5 border border-gray-200 text-gray-500 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
              <Filter className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">Filters</span>
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Results Column */}
        <div className="lg:col-span-2 space-y-4">
           <h2 className="font-display font-semibold text-lg text-gray-800">Available Rides</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MOCK_RIDES.map(ride => (
                <RideCard key={ride.id} ride={ride} />
              ))}
              
              {/* Add New Request */}
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[250px] hover:border-gray-300 hover:bg-gray-50/50 transition-colors cursor-pointer group">
                 <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Map className="w-6 h-6 text-gray-400" />
                 </div>
                 <h3 className="text-gray-900 font-medium">Don't see a perfect match?</h3>
                 <p className="text-gray-500 text-sm mt-1 max-w-xs">Post a ride request and let our algorithm find a driver for you later.</p>
                 <button className="mt-4 px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 text-sm">
                    Create Request
                 </button>
              </div>
           </div>
        </div>

        {/* Map Column */}
        <div className="hidden lg:block">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 overflow-hidden sticky top-24 h-[600px] z-0">
               <InteractiveMap rides={MOCK_RIDES} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default FindRideView;