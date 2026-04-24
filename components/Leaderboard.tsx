import React from 'react';
import { MOCK_LEADERBOARD } from '../constants';
import { Trophy, Award } from 'lucide-react';

const Leaderboard: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div>
            <h2 className="text-lg font-display font-semibold text-gray-900">Green Champions</h2>
            <p className="text-xs text-gray-500">Top carpoolers this month</p>
        </div>
        <Trophy className="w-5 h-5 text-yellow-500" />
      </div>
      <div className="divide-y divide-gray-50">
        {MOCK_LEADERBOARD.map((entry) => (
          <div key={entry.rank} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                ${entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' : 
                  entry.rank === 2 ? 'bg-gray-100 text-gray-600' : 
                  entry.rank === 3 ? 'bg-orange-100 text-orange-700' : 'text-gray-400'}
              `}>
                {entry.rank}
              </div>
              <img src={entry.user.avatarUrl} alt={entry.user.name} className="w-10 h-10 rounded-full border border-gray-100" />
              <div>
                <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{entry.user.name}</p>
                <p className="text-xs text-gray-500">{entry.trips} trips saved</p>
              </div>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-secondary">{entry.points}</span>
                <span className="text-[10px] text-gray-400 uppercase">Points</span>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-gray-50 text-center">
        <button className="text-xs font-medium text-primary hover:text-blue-700">View Full Leaderboard</button>
      </div>
    </div>
  );
};

export default Leaderboard;