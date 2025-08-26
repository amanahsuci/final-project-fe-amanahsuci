import React from 'react'
import { 
    LayoutDashboard, 
    Film, 
    Calendar, 
    Users, 
    Ticket, 
    BarChart3,
    Settings,
    Menu
} from 'lucide-react';
import Images from 'next/image';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    isCollapsed: boolean;
    setIsCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
    activeTab, 
    setActiveTab, 
    isCollapsed, 
    setIsCollapsed 
}) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'movies', label: 'Movies', icon: Film },
        { id: 'schedules', label: 'Schedules', icon: Calendar },
        { id: 'bookings', label: 'Bookings', icon: Ticket },
        { id: 'customers', label: 'Customers', icon: Users },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'settings', label: 'Settings', icon: Settings }
    ];

    return (
        <div className={`bg-neutral-500 text-stone-300 transition-all duration-300 ${
            isCollapsed ? 'w-12' : 'w-64'
            } min-h-screen`}>
            {/* Header */}
            <div className="p-2 border-b border-gray-700">
                <div className="flex items-center justify-between">
                {!isCollapsed && (
                    <Images
                        src="/logo/logo.png"
                        alt="Logo"
                        width={100}
                        height={100}
                    />
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1 rounded hover:bg-neutral-700 transition-colors"
                >
                    <Menu className="w-5 h-5" />
                </button>
                </div>
            </div>
            
            {/* Navigation */}
            <nav className="mt-6">
                {menuItems.map(item => {
                const Icon = item.icon;
                return (
                    <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-left hover:bg-neutral-600 transition-colors ${
                        activeTab === item.id ? 'bg-neutral-700 border-r-2 border-stone-400' : ''
                    }`}
                    title={isCollapsed ? item.label : ''}
                    >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && (
                        <span className="ml-3 truncate">{item.label}</span>
                    )}
                    </button>
                );
                })}
            </nav>

            {/* Footer */}
            {!isCollapsed && (
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
                <div className="text-xs text-stone-400">
                    <p>TICS Management</p>
                    <p>v1.0.0</p>
                </div>
                </div>
            )}
        </div>
    );
};

export default Sidebar;