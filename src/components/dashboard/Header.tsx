import React, { useState } from 'react';
import { 
    Bell, 
    Search, 
    User, 
    LogOut, 
    Settings 
} from 'lucide-react';

const Header: React.FC = () => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const notifications = [
        { id: 1, message: 'New booking from John Doe', time: '5m ago' },
        { id: 2, message: 'Payment failed for booking B002', time: '10m ago' },
        { id: 3, message: 'Daily report is ready', time: '1h ago' }
    ];

    return (
        <div className="bg-stone-300 border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Page Title */}
                <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
                    <p className="text-sm text-gray-500 mt-1">Welcome back, Admin!</p>
                </div>
                
                {/* Header Actions */}
                <div className="flex items-center space-x-4">
                    {/* Search */}
                    <div className="relative hidden md:block">
                        <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
                        />
                    </div>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="p-2 text-stone-500 hover:text-stone-700 relative"
                        >
                        <Bell className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 bg-stone-400 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                3
                            </span>
                        </button>

                        {/* Notifications Dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-stone-300 rounded-lg shadow-lg border border-gray-200 z-50">
                                <div className="p-4 border-b border-stone-200">
                                    <h3 className="text-lg font-medium text-stone-500">Notifications</h3>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {notifications.map(notification => (
                                            <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-stone-400">
                                                <p className="text-sm text-stone-600">{notification.message}</p>
                                                <p className="text-xs text-stone-600 mt-1">{notification.time}</p>
                                            </div>
                                        ))}
                                </div>
                                <div className="p-2">
                                    <button className="w-full text-center text-sm text-neutral-500 hover:text-neutral-600 py-2">
                                        View all notifications
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Profile */}
                    <div className="relative">
                        <button
                            onClick={() => setShowProfile(!showProfile)}
                            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-stone-500"
                        >
                        <div className="w-8 h-8 bg-stone-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">A</span>
                        </div>
                            <span className="text-sm font-medium text-stone-500 hover:text-stone-200 hidden md:block">Admin</span>
                        </button>

                        {/* Profile Dropdown */}
                        {showProfile && (
                            <div className="absolute right-0 mt-2 w-48 bg-stone-300 rounded-lg shadow-lg border border-gray-200 z-50">
                                <div className="p-4 border-b border-gray-200">
                                    <p className="text-sm font-medium text-gray-900">Administrator</p>
                                    <p className="text-xs text-gray-500">admin@cinema.com</p>
                                </div>
                                <div className="p-2">
                                    <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-stone-400 rounded">
                                        <User className="w-4 h-4 mr-2" />
                                        Profile
                                    </button>
                                    <button className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-stone-400 rounded">
                                        <Settings className="w-4 h-4 mr-2" />
                                        Settings
                                    </button>
                                    <hr className="my-2" />
                                    <button className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-stone-400 rounded">
                                        <LogOut className="w-4 h-4 mr-2" />
                                            Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;