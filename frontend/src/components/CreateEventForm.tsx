"use client";

import { useState } from "react";
import api from "@/lib/api";

interface CreateEventFormProps {
  refresh: () => void;
}

export default function CreateEventForm({ refresh }: CreateEventFormProps) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    seat_capacity: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createEvent = async () => {
    await api.post("/events", {
      title: form.title,
      description: form.description,
      seat_capacity: Number(form.seat_capacity),
    });

    refresh();

    setForm({
      title: "",
      description: "",
      seat_capacity: "",
    });
  };

  return (
    <div className="bg-white p-5 rounded shadow mt-6">
      <h2 className="text-xl font-bold mb-3">Create Event</h2>

      <div className="flex flex-col gap-3">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Event Title"
          className="border p-2 rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 rounded"
        />
        <input
          name="seat_capacity"
          value={form.seat_capacity}
          onChange={handleChange}
          placeholder="Total Seats"
          className="border p-2 rounded"
          type="number"
        />

        <button
          onClick={createEvent}
          className="bg-blue-600 text-white py-2 rounded"
        >
          Create Event
        </button>
      </div>
    </div>
  );
}
