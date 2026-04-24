import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { X, MapPin, Building, Clock, Save } from 'lucide-react';
import { OfficeLocation } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();
  const [address, setAddress] = useState(user?.homeAddress || '');
  const [office, setOffice] = useState(user?.officeLocation || OfficeLocation.BANGALORE_HQ);
  const [time, setTime] = useState(user?.preferredTime || '09:00 AM');

  if (!isOpen || !user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
        homeAddress: address,
        officeLocation: office,
        preferredTime: time
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-primary px-6 py-4 flex justify-between items-center text-white">
            <h3 className="font-display font-semibold text-lg">My Profile</h3>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                <X className="w-5 h-5" />
            </button>
        </div>
        
        <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
                <img src={user.avatarUrl} alt={user.name} className="w-20 h-20 rounded-full border-4 border-gray-50 shadow-md" />
                <div>
                    <h4 className="text-xl font-bold text-gray-900">{user.name}</h4>
                    <p className="text-gray-500 text-sm">{user.role} • {user.department}</p>
                    <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                        {user.greenPoints} Green Points
                    </div>
                </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Home Address <span className="text-xs text-gray-400 font-normal">(Private)</span></label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input 
                            type="text" 
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Office Location</label>
                    <div className="relative">
                        <Building className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select 
                            value={office}
                            onChange={(e) => setOffice(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary bg-white appearance-none"
                        >
                            {Object.values(OfficeLocation).map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Pickup Time</label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select 
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary bg-white appearance-none"
                        >
                            <option>08:00 AM</option>
                            <option>08:30 AM</option>
                            <option>09:00 AM</option>
                            <option>09:30 AM</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-200">Cancel</button>
                    <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-blue-800 rounded-lg flex items-center gap-2 shadow-sm">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;