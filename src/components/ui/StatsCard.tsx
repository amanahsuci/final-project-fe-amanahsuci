import React from 'react';
import { LucideIcon, TrendingUp } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    change: number;
    icon: LucideIcon;
    color: string;
    bgColor: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
    title, 
    value, 
    change, 
    icon: Icon, 
    color, 
    bgColor 
    }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-600">{title}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{value}</p>
                <p className={`text-sm mt-1 ${color}`}>
                <TrendingUp className="w-4 h-4 inline mr-1" />
                {change}% from last month
                </p>
            </div>
            <div className={`${bgColor} rounded-lg p-3`}>
                <Icon className={`w-6 h-6 ${color.replace('text-', 'text-')}`} />
            </div>
        </div>
    </div>
);