"use client";

import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import EventsChart from "@/components/EventsChart";
import CreateEventForm from "@/components/CreateEventForm";
import EventsTable from "@/components/EventsTable";

interface DashboardStats {
  total_bookings: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [events, setEvents] = useState<any[]>([]);

  const loadData = async () => {
    const total = await api.get("/reports/total-bookings");
    const summary = await api.get("/reports/event-summary");

    setStats(total.data);
    setEvents(summary.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <ProtectedRoute adminOnly>
      <Navbar />

      <div className="p-6 space-y-8">
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white shadow p-4 rounded">
              <h3>Total Bookings</h3>
              <p className="text-3xl font-bold">{stats.total_bookings}</p>
            </div>

            <div className="bg-white shadow p-4 rounded">
              <h3>Total Events</h3>
              <p className="text-3xl font-bold">{events.length}</p>
            </div>

            <div className="bg-white shadow p-4 rounded">
              <h3>Total Users</h3>
              <p className="text-3xl font-bold">Coming Soon</p>
            </div>
          </div>
        )}

        <EventsChart events={events} />

        <CreateEventForm refresh={loadData} />

        <EventsTable events={events} refresh={loadData} />
      </div>
    </ProtectedRoute>
  );
}
