'use client'

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardTab from './tabs/DashboardTab';
import MoviesTab from './tabs/MoviesTab';
import SchedulesTab from './tabs/SchedulesTab';
import BookingsTab from './tabs/BookingsTab';
import CustomersTab from './tabs/CustomersTab';
import AnalyticsTab from './tabs/AnalyticsTab';
import SettingsTab from './tabs/SettingsTab';
import { useDashboardData } from '@/hooks/useDashboardData';
import { Movie } from '@/types';

const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isCollapsed, setIsCollapsed] = useState(false);
    
    const { stats, movies, schedules, bookings, loading, updateMovieStatus, deleteMovie } = useDashboardData();
    const updateMovie = (id: string, updatedMovie: Movie) => {
        console.log(`Updating movie ${id} with:`, updatedMovie);
        alert(`Movie "${updatedMovie.title}" updated successfully! (This is a placeholder - implement actual update logic)`);
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
                </div>
            );
        }

        switch (activeTab) {
            case 'dashboard':
                return <DashboardTab stats={stats} />;
            case 'movies':
                return <MoviesTab movies={movies} updateMovieStatus={updateMovieStatus} deleteMovie={deleteMovie} />;
            case 'schedules':
                return <SchedulesTab schedules={schedules} />;
            case 'bookings':
                return <BookingsTab bookings={bookings} />;
            case 'customers':
                return <CustomersTab />;
            case 'analytics':
                return <AnalyticsTab />;
            case 'settings':
                return <SettingsTab />;
            default:
                return <DashboardTab stats={stats} />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar 
                activeTab={activeTab} 
                setActiveTab={setActiveTab}
                isCollapsed={isCollapsed}
                setIsCollapsed={setIsCollapsed}
            />
            
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;