import React, { useState } from 'react';
import { MapPin, Clock, Users, Star, MessageSquare } from 'lucide-react';
import { Ride, User } from '../types';
import { generateIceBreaker } from '../services/geminiService';
import { CURRENT_USER } from '../constants';

interface RideCardProps {
  ride: Ride;
}

const RideCard: React.FC<RideCardProps> = ({ ride }) => {
  const [iceBreaker, setIceBreaker] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const handleShowIceBreaker = async () => {
    if (iceBreaker) return;
    setLoadingAI(true);
    const text = await generateIceBreaker(CURRENT_USER, ride.driver);
    setIceBreaker(text);
    setLoadingAI(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:border-primary/30 transition-all duration-200 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3">
          <img
            src={ride.driver.avatarUrl}
            alt={ride.driver.name}
            className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{ride.driver.name}</h3>
            <p className="text-xs text-gray-500">{ride.driver.role}</p>
            <div className="flex items-center gap-1 mt-1">
               <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
               <span className="text-xs font-medium text-gray-700">4.9</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
            {ride.matchScore}% Match
            </span>
            <span className="text-xs text-gray-400 mt-1">{ride.distance}km away</span>
        </div>
      </div>

      <div className="space-y-3 mb-4 flex-grow">
        <div className="flex items-start gap-3 relative">
             <div className="absolute left-2.5 top-2 h-full w-0.5 bg-gray-200" />
             <div className="z-10 mt-1">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
             </div>
             <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Pickup</p>
                <p className="text-sm font-medium text-gray-800 line-clamp-1">{ride.origin}</p>
             </div>
        </div>
        <div className="flex items-start gap-3">
             <div className="z-10 mt-1">
                <MapPin className="w-5 h-5 text-primary -ml-1.5" />
             </div>
             <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">Dropoff</p>
                <p className="text-sm font-medium text-gray-800">{ride.destination}</p>
             </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-4">
        <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="font-medium">{ride.departureTime}</span>
        </div>
        <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{ride.seatsAvailable} seats</span>
        </div>
      </div>

        {iceBreaker && (
            <div className="bg-blue-50 p-3 rounded-lg mb-4 text-xs text-blue-800 animate-in fade-in slide-in-from-top-2">
                <span className="font-bold block mb-1">💡 Smart Ice Breaker:</span>
                "{iceBreaker}"
            </div>
        )}

      <div className="flex gap-2 mt-auto">
        <button 
            onClick={handleShowIceBreaker}
            disabled={loadingAI}
            className="flex-1 py-2 px-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2"
        >
          <MessageSquare className="w-4 h-4" />
          {loadingAI ? 'Thinking...' : 'Topic'}
        </button>
        <button className="flex-[2] py-2 px-3 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
          Request Ride
        </button>
      </div>
    </div>
  );
};

export default RideCard;