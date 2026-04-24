import React from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { Bell, Check, X, Info } from 'lucide-react';

interface NotificationDropdownProps {
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onClose }) => {
  const { notifications, markAsRead, clearAll } = useNotification();

  return (
    <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 z-50 overflow-hidden origin-top-right animate-in fade-in slide-in-from-top-2 duration-150">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="font-semibold text-gray-900">Notifications</h3>
        {notifications.length > 0 && (
            <button onClick={clearAll} className="text-xs text-gray-500 hover:text-primary">Clear all</button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
            <div className="p-8 text-center">
                <Bell className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No new notifications</p>
            </div>
        ) : (
            <div className="divide-y divide-gray-50">
                {notifications.map((notif) => (
                    <div 
                        key={notif.id} 
                        className={`p-4 hover:bg-gray-50 transition-colors ${!notif.isRead ? 'bg-blue-50/40' : ''}`}
                        onClick={() => markAsRead(notif.id)}
                    >
                        <div className="flex gap-3">
                            <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center 
                                ${notif.type === 'match' ? 'bg-green-100 text-green-600' : 
                                  notif.type === 'request' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                                {notif.type === 'match' ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                                <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
                                
                                {notif.actionLabel && (
                                    <div className="mt-3 flex gap-2">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                notif.onAction?.();
                                                markAsRead(notif.id);
                                            }}
                                            className="px-3 py-1 bg-primary text-white text-xs font-medium rounded-md hover:bg-blue-700 shadow-sm"
                                        >
                                            {notif.actionLabel}
                                        </button>
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                markAsRead(notif.id);
                                            }}
                                            className="px-3 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded-md hover:bg-gray-50"
                                        >
                                            Dismiss
                                        </button>
                                    </div>
                                )}
                                <p className="text-[10px] text-gray-400 mt-2">
                                    {new Date(notif.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;