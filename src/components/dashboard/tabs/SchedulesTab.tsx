'use client'

import { Schedule } from "@/types";
import { Card, CardContent } from "@/components/ui/card";

interface SchedulesTabProps {
    schedules: Schedule[];
}

export default function SchedulesTab({ schedules }: SchedulesTabProps) {
    return (
        <div className="space-y-4">
            {schedules.map((s) => (
                <Card key={s.id}>
                <CardContent className="p-4">
                    <h3 className="font-semibold">{s.movie}</h3>
                    <p>{s.theater} - {s.date} {s.time}</p>
                    <p>{s.booked}/{s.capacity} booked</p>
                </CardContent>
                </Card>
            ))}
        </div>
    );
}
