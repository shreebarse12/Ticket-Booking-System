"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCheck, Clock, Info, Calendar, Ticket } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.error("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id: number) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const markAllRead = async () => {
    try {
      await Promise.all(notifications.filter(n => !n.is_read).map(n => api.put(`/notifications/${n.id}/read`)));
      loadNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="min-h-screen bg-[#F5F5F5] py-8 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          
          {/* Header Section */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
            
            {notifications.some(n => !n.is_read) && (
              <button 
                onClick={markAllRead}
                className="text-xs font-bold text-[#F84464] hover:underline flex items-center gap-1"
              >
                <CheckCheck className="w-4 h-4" />
                MARK ALL AS READ
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="w-6 h-6 border-2 border-[#F84464] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="py-20 text-center">
                <Bell className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 font-medium">Your inbox is empty</p>
              </div>
            ) : (
              <AnimatePresence>
                {notifications.map((n, index) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`relative p-5 flex gap-4 border-b border-gray-100 last:border-0 transition-colors ${
                      !n.is_read ? "bg-pink-50/30" : "bg-white"
                    }`}
                  >
                    {/* Status Icon Indicator */}
                    <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      !n.is_read ? "bg-[#F84464]/10 text-[#F84464]" : "bg-gray-100 text-gray-400"
                    }`}>
                      {n.type === 'booking' ? <Ticket className="w-5 h-5" /> : <Info className="w-5 h-5" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-4">
                        <p className={`text-sm leading-relaxed ${!n.is_read ? "text-gray-900 font-semibold" : "text-gray-600"}`}>
                          {n.message}
                        </p>
                        {!n.is_read && (
                          <div className="w-2 h-2 rounded-full bg-[#F84464] mt-2 shrink-0" />
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 text-gray-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="text-[11px] font-medium uppercase tracking-wide">
                            {new Date(n.created_at).toLocaleDateString()} • {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        
                        {!n.is_read && (
                          <button 
                            onClick={() => markRead(n.id)}
                            className="text-[10px] font-bold text-[#F84464] hover:bg-pink-50 px-2 py-1 rounded"
                          >
                            MARK READ
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-xs">
            <Info className="w-3 h-3" />
            <p>Notifications are automatically cleared after 30 days.</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}