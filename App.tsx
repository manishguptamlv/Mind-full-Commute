import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import AuthScreen from './components/AuthScreen';
import { Map, Zap, Settings } from 'lucide-react';
import { getSustainabilityTip } from './services/geminiService';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider, useNotification } from './contexts/NotificationContext';
import { NavigationProvider, useNavigation } from './contexts/NavigationContext';

// Views
import DashboardView from './components/views/DashboardView';
import FindRideView from './components/views/FindRideView';
import OfferRideView from './components/views/OfferRideView';
import LeaderboardView from './components/views/LeaderboardView';

const MainApp: React.FC = () => {
  const [tip, setTip] = useState<string>("Loading smart tip...");
  const { user, isAuthenticated } = useAuth();
  const { addNotification } = useNotification();
  const { currentView } = useNavigation();
  const [simulated, setSimulated] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
        getSustainabilityTip().then(setTip);
        
        // Simulate Real-time Match Notification after 5 seconds
        if (!simulated) {
            const timer = setTimeout(() => {
                addNotification(
                    'match',
                    'Perfect Ride Match!',
                    'Sarah is passing your location in 15 mins. 95% match score.',
                    'View Ride',
                    () => alert('Redirecting to Ride #R1 details...')
                );
                setSimulated(true);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }
  }, [isAuthenticated, addNotification, simulated]);

  if (!isAuthenticated || !user) {
      return <AuthScreen />;
  }

  const renderView = () => {
    switch(currentView) {
        case 'dashboard': return <DashboardView />;
        case 'find-ride': return <FindRideView />;
        case 'offer-ride': return <OfferRideView />;
        case 'leaderboard': return <LeaderboardView />;
        default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900 pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Header Section (Visible on all pages) */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-primary">
              {currentView === 'dashboard' ? `Good Morning, ${user.name.split(' ')[0]}!` : 
               currentView === 'find-ride' ? 'Find a Ride' : 
               currentView === 'offer-ride' ? 'Schedule a Drive' : 'Leaderboard'}
            </h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              {tip}
            </p>
          </div>
          <div className="flex gap-3">
             <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2 shadow-sm">
                <Settings className="w-4 h-4" /> Preferences
             </button>
             {currentView !== 'find-ride' && (
                 <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 shadow-md shadow-blue-900/10 flex items-center gap-2 transition-all">
                    <Map className="w-4 h-4" /> Map View
                 </button>
             )}
          </div>
        </div>

        {/* Dynamic Content */}
        {renderView()}

      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
        <NotificationProvider>
            <NavigationProvider>
                <MainApp />
            </NavigationProvider>
        </NotificationProvider>
    </AuthProvider>
  );
}

export default App;