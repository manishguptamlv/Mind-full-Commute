import React from 'react';
import { ArrowUp, Leaf, Car, DollarSign } from 'lucide-react';
import { ImpactStats } from '../types';

interface StatsCardProps {
  stats: ImpactStats;
}

const StatsCard: React.FC<StatsCardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-secondary flex flex-col justify-between hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-gray-500">CO2 Saved</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalCo2Saved.toLocaleString()}<span className="text-sm text-gray-500 font-normal"> kg</span></p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
                <Leaf className="w-5 h-5 text-secondary" />
            </div>
        </div>
        <div className="mt-4 flex items-center text-xs text-green-600">
             <ArrowUp className="w-3 h-3 mr-1" />
             <span>12% this month</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-blue-400 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-gray-500">Fuel Savings</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">₹{(stats.fuelCostSaved / 1000).toFixed(1)}<span className="text-sm text-gray-500 font-normal">k</span></p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
                <DollarSign className="w-5 h-5 text-blue-500" />
            </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">
             Community total
        </div>
      </div>

       <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-indigo-400 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-sm font-medium text-gray-500">Parking Free</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.parkingSpotsSaved}</p>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg">
                <Car className="w-5 h-5 text-indigo-500" />
            </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">
             Spots available today
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-primary to-blue-800 rounded-xl shadow-sm p-6 text-white flex flex-col justify-between hover:shadow-md transition-shadow">
        <div>
             <p className="text-blue-100 text-sm font-medium">Impact Equivalent</p>
             <p className="text-3xl font-bold mt-2">{stats.treesEquivalent}</p>
             <p className="text-blue-200 text-sm">Trees planted</p>
        </div>
        <Leaf className="w-12 h-12 text-white opacity-20 self-end -mb-2" />
      </div>
    </div>
  );
};

export default StatsCard;