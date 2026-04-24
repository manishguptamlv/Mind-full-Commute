import React from 'react';
import { Car, Calendar, Clock, MapPin } from 'lucide-react';

const OfferRideView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/30">
                <h2 className="text-xl font-display font-semibold text-gray-900">Offer a Ride</h2>
                <p className="text-sm text-gray-500 mt-1">Share your commute and earn Green Points.</p>
            </div>
            
            <form className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Origin</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input type="text" defaultValue="Sector 78, Noida" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input type="text" defaultValue="Noida Corporate Park (Sec 62)" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input type="date" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Departure Time</label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <input type="time" defaultValue="09:00" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Seats Available</label>
                        <div className="relative">
                            <Car className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <select className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary bg-white">
                                <option>1 Seat</option>
                                <option>2 Seats</option>
                                <option>3 Seats</option>
                                <option>4 Seats</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferences</label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                            <span className="text-sm text-gray-700">Music Allowed</span>
                        </label>
                        <label className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                            <span className="text-sm text-gray-700">Pets Allowed</span>
                        </label>
                        <label className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                            <span className="text-sm text-gray-700">Smoking Allowed</span>
                        </label>
                    </div>
                </div>

                <div className="pt-4">
                    <button type="submit" className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition-colors shadow-md">
                        Publish Ride Offer
                    </button>
                </div>
            </form>
        </div>
    </div>
  );
};

export default OfferRideView;