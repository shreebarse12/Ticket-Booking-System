"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, AlertCircle, ChevronDown, Filter } from "lucide-react";
import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import EventCard from "@/components/EventCard";

// Mock categories like BookMyShow
const CATEGORIES = ["Music Shows", "Kids", "Comedy Shows", "Performances", "Workshops"];

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />
      
      {/* Background changed to light gray/white for that "Pro" feel */}
      <div className="min-h-screen bg-[#f5f5f5] text-gray-900">
        
        <div className="max-w-[1240px] mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
            
            {/* LEFT SIDEBAR - FILTERS */}
            <aside className="w-full md:w-1/4 space-y-4">
              <h2 className="text-2xl font-bold mb-6">Filters</h2>
              
              {["Date", "Languages", "Categories", "Price"].map((filter) => (
                <div key={filter} className="bg-white rounded-md border border-gray-200 p-4 flex justify-between items-center cursor-pointer hover:shadow-sm transition-shadow">
                  <span className="text-gray-700 font-medium">{filter}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
              ))}
              
              <button className="w-full py-2 mt-4 border border-pink-500 text-pink-500 rounded-md font-medium hover:bg-pink-50 transition-colors">
                Browse by Venues
              </button>
            </aside>

            {/* RIGHT MAIN CONTENT */}
            <main className="w-full md:w-3/4">
              
              {/* Category Chips */}
              <div className="flex gap-3 overflow-x-auto pb-6 scrollbar-hide">
                {CATEGORIES.map((cat) => (
                  <button key={cat} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-gray-300 bg-white text-pink-500 text-sm font-medium hover:border-pink-400">
                    {cat}
                  </button>
                ))}
              </div>

              <h1 className="text-2xl font-bold mb-6">Events in Your City</h1>

              {/* Loading & Empty States */}
              {loading && (
                <div className="flex flex-col items-center py-20">
                  <RefreshCw className="w-8 h-8 text-pink-500 animate-spin" />
                </div>
              )}

              {/* Event Grid - 4 Columns like BMS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <EventCard event={event} />
                  </motion.div>
                ))}
              </div>
            </main>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}