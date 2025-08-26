'use client'

import { Card, CardContent } from "@/components/ui/card";
import { DashboardStats } from "@/types";
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    Tooltip, 
    ResponsiveContainer, 
    LineChart, 
    Line, 
    Legend 
} from "recharts";

interface DashboardTabProps {
    stats: DashboardStats; 
}

export default function DashboardTab({ stats }: DashboardTabProps) {
    const revenueData = [
        { name: "Jan", revenue: 10000, bookings: 300 },
        { name: "Feb", revenue: 12000, bookings: 350 },
        { name: "Mar", revenue: 9000, bookings: 280 },
        { name: "Apr", revenue: 15000, bookings: 400 },
    ];

    return (
        <div className="space-y-6   ">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4">
                        <h3 className="text-sm font-medium">Total Revenue</h3>
                        <p className="text-xl font-bold">Rp {stats.totalRevenue.toLocaleString()}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <h3 className="text-sm font-medium">Total Bookings</h3>
                        <p className="text-xl font-bold">{stats.totalBookings}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <h3 className="text-sm font-medium">Active Movies</h3>
                        <p className="text-xl font-bold">{stats.activeMovies}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <h3 className="text-sm font-medium">Total Customers</h3>
                        <p className="text-xl font-bold">{stats.totalCustomers}</p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardContent className="p-4 h-[300px]">
                        <h3 className="mb-4 font-semibold">Revenue Growth</h3>
                        <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={revenueData}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
                            <Line type="monotone" dataKey="bookings" stroke="#82ca9d" />
                        </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 h-[300px]">
                        <h3 className="mb-4 font-semibold">Monthly Bookings</h3>
                        <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="bookings" fill="#8884d8" />
                        </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
