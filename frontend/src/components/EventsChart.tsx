"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import React from "react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface EventSummary {
  event_title: string;
  bookings: number;
}

interface EventsChartProps {
  events: EventSummary[];
}

export default function EventsChart({ events }: EventsChartProps) {
  const labels = events.map((e) => e.event_title);
  const counts = events.map((e) => e.bookings);

  const data = {
    labels,
    datasets: [
      {
        label: "Bookings Per Event",
        data: counts,
        backgroundColor: "rgba(54, 162, 235, 0.5)",
      },
    ],
  };

  return (
    <div className="bg-white p-5 rounded shadow">
      <h2 className="text-xl mb-3 font-bold">Bookings Chart</h2>
      <Bar data={data} />
    </div>
  );
}
