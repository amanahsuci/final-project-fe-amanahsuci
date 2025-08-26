'use client'

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsTab() {
    return (
        <div className="space-y-6">
        <Card>
            <CardContent className="p-4 space-y-2">
            <h3 className="font-semibold">System Settings</h3>
            <Button>Backup Database</Button>
            <Button variant="destructive">Reset System</Button>
            </CardContent>
        </Card>
        </div>
    );
}
