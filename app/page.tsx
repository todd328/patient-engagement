// A streamlined SaaS-style React app for a Patient Engagement Platform
// Tailored for practices like dentistry or pediatrics

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { format } from 'date-fns';

export default function PatientEngagementApp() {
  const [appointments, setAppointments] = useState([]);
  const [reminder, setReminder] = useState('');
  const [date, setDate] = useState('');
  const [patientName, setPatientName] = useState('');

  const addAppointment = () => {
    if (patientName && date && reminder) {
      setAppointments([
        ...appointments,
        { name: patientName, date, reminder },
      ]);
      setPatientName('');
      setDate('');
      setReminder('');
    }
  };

  return (
    <main className="p-4 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Patient Engagement Platform</h1>
      <Tabs defaultValue="appointments">
        <TabsList>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="messages">Reminders</TabsTrigger>
        </TabsList>

        <TabsContent value="appointments">
          <Card className="mt-4">
            <CardContent className="space-y-2 p-4">
              <Input
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <Input
                placeholder="Reminder Message"
                value={reminder}
                onChange={(e) => setReminder(e.target.value)}
              />
              <Button onClick={addAppointment}>Add Appointment</Button>
            </CardContent>
          </Card>

          <div className="mt-4 grid gap-2">
            {appointments.map((appt, idx) => (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="font-semibold text-lg">{appt.name}</div>
                  <div className="text-sm">{format(new Date(appt.date), 'PPP')}</div>
                  <div className="text-sm text-muted-foreground">Reminder: {appt.reminder}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="messages">
          <div className="p-4 text-muted-foreground">
            Automatically sends reminders to patients based on appointment date.
            <br /> (SMS/email integration would go here)
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}