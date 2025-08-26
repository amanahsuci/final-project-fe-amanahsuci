'use client'

import { Card, CardContent } from "@/components/ui/card";

export default function CustomersTab() {
  // Dummy data
    const customers = [
        { id: "1", name: "John Doe", email: "john@email.com", totalBookings: 5, totalSpent: 500000 },
        { id: "2", name: "Jane Smith", email: "jane@email.com", totalBookings: 3, totalSpent: 250000 },
    ];

    return (
        <div className="space-y-4">
        {customers.map((c) => (
            <Card key={c.id}>
            <CardContent className="p-4">
                <h3 className="font-semibold">{c.name}</h3>
                <p>{c.email}</p>
                <p>Bookings: {c.totalBookings} | Spent: Rp {c.totalSpent.toLocaleString()}</p>
            </CardContent>
            </Card>
        ))}
        </div>
    );
}
