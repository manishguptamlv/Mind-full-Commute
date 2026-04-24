import React from 'react';
import Leaderboard from '../Leaderboard';

const LeaderboardView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
         <div className="mb-6 text-center">
            <h1 className="text-2xl font-display font-bold text-gray-900">Community Leaderboard</h1>
            <p className="text-gray-500">See who's making the biggest impact this month.</p>
         </div>
         <Leaderboard />
         
         <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">🏆</div>
                <h3 className="font-bold text-gray-900">Top Commuter</h3>
                <p className="text-sm text-gray-600 mt-1">Get a free lunch voucher for topping the chart!</p>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">🌱</div>
                <h3 className="font-bold text-gray-900">Carbon Zero Hero</h3>
                <p className="text-sm text-gray-600 mt-1">Awarded to those who save >50kg CO2/month.</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">
                <div className="text-3xl mb-2">🤝</div>
                <h3 className="font-bold text-gray-900">Networking Star</h3>
                <p className="text-sm text-gray-600 mt-1">Most rides with different departments.</p>
            </div>
         </div>
    </div>
  );
};

export default LeaderboardView;