"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, MapPin, Share2, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";
import api from "@/lib/api";
import Navbar from "@/components/Navbar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function EventDetails() {
  const params = useParams();
  const eventId = params.id;
  const [event, setEvent] = useState<any>(null);
  const [seat, setSeat] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    api.get(`/events/${eventId}`)
      .then((res) => setEvent(res.data))
      .catch((err) => console.error(err));
  }, [eventId]);

  const handleBooking = async () => {
    try {
      await api.post(`/bookings/${eventId}/${seat}`);
      setMessage("Ticket booked successfully!");
      setIsSuccess(true);
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Booking failed.");
      setIsSuccess(false);
    }
  };

  const imageUrl = event?.image || `https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400,h-600,ot-Sat,%207%20Mar,ots-29,otc-FFFFFF,oy-512,ox-24:q-80/et00431320-vllmubshre-portrait.jpg`;

  return (
    <ProtectedRoute>
      <Navbar />
      
      {event ? (
        <div className="min-h-screen bg-[#F5F5F5]">
          {/* HERO SECTION - Dark blurred background */}
          <div className="relative w-full h-[450px] overflow-hidden bg-black">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 blur-xl scale-110"
              style={{ backgroundImage: `url(${imageUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            
            <div className="relative max-w-[1240px] mx-auto h-full px-4 flex items-center gap-8">
              {/* Poster */}
              <div className="hidden md:block w-[260px] aspect-[2/3] rounded-lg overflow-hidden shadow-2xl border border-white/10">
                <img src={'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQqse_XSnkijWzY_FQrPgTiclx516ebb8npng8GBgTGiUBtJdth'} alt={event.title} className="w-full h-full object-cover" />
              </div>
              
              {/* Event Quick Info */}
              <div className="text-white flex-1">
                <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
                <div className="flex flex-col gap-3 text-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#F84464]" />
                    <span>{event.date || "Sat, 07 Mar, 2026"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#F84464]" />
                    <span>MGM Stadium, Aurangabad</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 bg-[#F84464] hover:bg-[#d63955] text-white px-12 py-3 rounded-md font-bold text-lg transition-all"
                >
                  Book tickets
                </button>
              </div>
            </div>
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="max-w-[1240px] mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
            
            {/* Left: Description */}
            <div className="flex-[2] space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Event</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {event.description || "Experience the magic live! Join thousands of fans for this spectacular performance."}
                </p>
              </section>

              <div className="h-[1px] bg-gray-200" />
              
              <section className="flex gap-12">
                <div>
                  <h4 className="text-gray-400 font-bold text-xs uppercase mb-1">Capacity</h4>
                  <p className="font-semibold">{event.seat_capacity} Total</p>
                </div>
                <div>
                  <h4 className="text-gray-400 font-bold text-xs uppercase mb-1">Availability</h4>
                  <p className="font-semibold text-green-600">{event.available_seats} Left</p>
                </div>
              </section>
            </div>

            {/* Right: Booking Sidebar */}
            <aside id="booking-section" className="flex-1">
              <div className="sticky top-24 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold mb-4 text-gray-800">Select Seat</h3>
                
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Enter Seat (e.g., A1, B5)"
                    className="w-full border border-gray-300 text-black rounded px-4 py-3 focus:outline-none focus:border-[#F84464]"
                    value={seat}
                    onChange={(e) => setSeat(e.target.value)}
                  />
                  
                  <button
                    onClick={handleBooking}
                    disabled={!seat}
                    className="w-full bg-[#F84464] disabled:bg-gray-300 text-black font-bold py-3 rounded uppercase tracking-wider transition-all"
                  >
                    Confirm Selection
                  </button>

                  <AnimatePresence>
                    {message && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded text-sm flex gap-2 ${isSuccess ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}
                      >
                        {isSuccess ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        {message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <p className="text-[10px] text-gray-400 mt-4 text-center">
                  By clicking Confirm, you agree to our Terms & Conditions.
                </p>
              </div>
            </aside>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center h-[60vh]">
          <div className="w-10 h-10 border-4 border-[#F84464] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </ProtectedRoute>
  );
}