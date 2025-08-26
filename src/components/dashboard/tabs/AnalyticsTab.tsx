'use client';

import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function AnalyticsTab() {
    const genreData = [
        { name: "Action", value: 400 },
        { name: "Drama", value: 300 },
        { name: "Comedy", value: 300 },
        { name: "Sci-Fi", value: 200 },
    ];

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardContent className="p-4 h-[300px]">
            <h3 className="mb-4 font-semibold">Bookings by Genre</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                <Pie data={genreData} dataKey="value" label>
                    {genreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                </PieChart>
            </ResponsiveContainer>
            </CardContent>
        </Card>
        </div>
    );
}
