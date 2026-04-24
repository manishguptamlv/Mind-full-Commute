import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Bell, LogOut, User as UserIcon, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { useNavigation, View } from '../contexts/NavigationContext';
import NotificationDropdown from './NotificationDropdown';
import ProfileModal from './ProfileModal';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const { user, logout } = useAuth();
  const { unreadCount } = useNotification();
  const { currentView, navigate } = useNavigation();
  
  const notifRef = useRef<HTMLDivElement>(null);

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const getLinkClass = (view: View) => {
    const isActive = currentView === view;
    return isActive 
      ? "border-b-2 border-primary text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors cursor-pointer"
      : "border-b-2 border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors cursor-pointer";
  };

  const handleNav = (view: View) => {
    navigate(view);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo Section */}
            <div className="flex items-center">
              <div 
                className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
                onClick={() => handleNav('dashboard')}
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="font-display font-semibold text-xl text-primary tracking-tight">
                  Mindful<span className="text-secondary">Commute</span>
                </span>
              </div>
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                <button onClick={() => handleNav('dashboard')} className={getLinkClass('dashboard')}>
                  Dashboard
                </button>
                <button onClick={() => handleNav('find-ride')} className={getLinkClass('find-ride')}>
                  Find a Ride
                </button>
                <button onClick={() => handleNav('offer-ride')} className={getLinkClass('offer-ride')}>
                  Offer Ride
                </button>
                <button onClick={() => handleNav('leaderboard')} className={getLinkClass('leaderboard')}>
                  Leaderboard
                </button>
              </div>
            </div>

            {/* Right User Section */}
            <div className="hidden md:ml-6 md:flex md:items-center gap-6">
              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button 
                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                    className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none relative"
                >
                  <Bell className="h-6 w-6" />
                  {unreadCount > 0 && (
                      <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
                  )}
                </button>
                {isNotifOpen && <NotificationDropdown onClose={() => setIsNotifOpen(false)} />}
              </div>

              {/* Profile Dropdown Trigger */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer group" onClick={() => setIsProfileModalOpen(true)}>
                 <div className="flex flex-col items-end">
                      <span className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">{user.name}</span>
                      <span className="text-xs text-secondary font-semibold">{user.greenPoints} Green Pts</span>
                 </div>
                 <img className="h-9 w-9 rounded-full border border-gray-200 group-hover:border-primary transition-colors" src={user.avatarUrl} alt="" />
              </div>
              
              <button onClick={logout} className="text-gray-400 hover:text-red-500" title="Sign Out">
                 <LogOut className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="-mr-2 flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
              >
                {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="pt-2 pb-3 space-y-1">
              <button onClick={() => handleNav('dashboard')} className={`w-full text-left block pl-3 pr-4 py-2 text-base font-medium cursor-pointer ${currentView === 'dashboard' ? 'bg-blue-50 border-l-4 border-primary text-primary' : 'border-l-4 border-transparent text-gray-500 hover:bg-gray-50'}`}>Dashboard</button>
              <button onClick={() => handleNav('find-ride')} className={`w-full text-left block pl-3 pr-4 py-2 text-base font-medium cursor-pointer ${currentView === 'find-ride' ? 'bg-blue-50 border-l-4 border-primary text-primary' : 'border-l-4 border-transparent text-gray-500 hover:bg-gray-50'}`}>Find a Ride</button>
              <button onClick={() => handleNav('offer-ride')} className={`w-full text-left block pl-3 pr-4 py-2 text-base font-medium cursor-pointer ${currentView === 'offer-ride' ? 'bg-blue-50 border-l-4 border-primary text-primary' : 'border-l-4 border-transparent text-gray-500 hover:bg-gray-50'}`}>Offer Ride</button>
              <button onClick={() => handleNav('leaderboard')} className={`w-full text-left block pl-3 pr-4 py-2 text-base font-medium cursor-pointer ${currentView === 'leaderboard' ? 'bg-blue-50 border-l-4 border-primary text-primary' : 'border-l-4 border-transparent text-gray-500 hover:bg-gray-50'}`}>Leaderboard</button>
            </div>
          </div>
        )}
      </nav>

      {/* Profile Modal */}
      <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
    </>
  );
};

export default Navbar;