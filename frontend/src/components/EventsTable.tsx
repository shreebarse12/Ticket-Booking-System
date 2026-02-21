"use client";

import api from "@/lib/api";

interface EventSummary {
  event_title: string;
  bookings: number;
}

interface EventsTableProps {
  events: EventSummary[];
  refresh: () => void;
}

export default function EventsTable({ events, refresh }: EventsTableProps) {
  return (
    <div className="bg-white shadow p-5 rounded mt-6">
      <h2 className="text-xl font-bold mb-3">Event Summary</h2>

      <table className="w-full text-left border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Event Title</th>
            <th className="p-2">Total Bookings</th>
          </tr>
        </thead>

        <tbody>
          {events.map((e, index) => (
            <tr key={`${e.event_title}-${index}`} className="border-b">
              <td className="p-2">{e.event_title}</td>
              <td className="p-2">{e.bookings}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
