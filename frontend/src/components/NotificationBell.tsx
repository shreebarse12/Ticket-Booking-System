"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import api from "@/lib/api";

export default function NotificationBell() {
  const [unread, setUnread] = useState(0);

  const loadNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      const data = Array.isArray(res.data) ? res.data : [];
      const unreadCount = data.filter((n: any) => !n.is_read).length;
      setUnread(unreadCount);
    } catch (err) {
      console.error("Failed to load notifications");
    }
  };

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Link 
      href="/notifications" 
      className="relative p-2 rounded-xl transition-all hover:bg-white/5 group flex items-center justify-center"
    >
      {/* Icon */}
      <Bell className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-all" />
      
      {unread > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1">
          {/* Pulsing background effect */}
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-40"></span>
          
          {/* The Actual Count Badge */}
          <span className="relative inline-flex items-center justify-center rounded-full h-5 w-full bg-red-600 border-2 border-gray-900 text-[10px] font-bold text-white px-1 shadow-lg">
            {unread > 99 ? "99+" : unread}
          </span>
        </span>
      )}
    </Link>
  );
}