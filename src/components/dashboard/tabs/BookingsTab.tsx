'use client'

import { Booking } from "@/types";
import { Card, CardContent } from "@/components/ui/card";

interface BookingsTabProps {
    bookings: Booking[];
}

export default function BookingsTab({ bookings }: BookingsTabProps) {
    return (
        <div className="space-y-4">
            {bookings.map((b) => (
                <Card key={b.id}>
                    <CardContent className="p-4">
                        <h3 className="font-semibold">{b.customer.name}</h3>
                        <p>{b.movie} - {b.date} {b.time}</p>
                        <p>Seats: {b.seats.join(", ")}</p>
                        <p>Status: {b.paymentStatus}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
