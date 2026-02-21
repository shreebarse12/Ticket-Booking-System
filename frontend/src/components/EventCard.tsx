"use client";

import Link from "next/link";
import { Users } from "lucide-react";

export default function EventCard({ event }: { event: any }) {
  // BookMyShow uses a portrait aspect ratio for posters
  const imageUrl = event.image || `https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQqse_XSnkijWzY_FQrPgTiclx516ebb8npng8GBgTGiUBtJdth`;

  return (
    <div className="group flex flex-col h-full bg-transparent transition-all duration-300">
      
      {/* Photo Section - Portrait Aspect Ratio (2:3) */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-gray-200">
        <img 
          src={imageUrl} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        
        {/* Availability Badge - Subtle overlay like the reference */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm px-3 py-2 text-[11px] font-bold text-white flex justify-between items-center">
          <span className="flex items-center gap-1 uppercase tracking-wider">
             {event.date || "Mar 2026"}
          </span>
          <span className="text-pink-400 uppercase tracking-tighter">
            {event.available_seats} Seats Left
          </span>
        </div>
      </div>

      {/* Content Section - Simplified & Clean */}
      <div className="pt-3 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 leading-tight line-clamp-1 group-hover:text-[#F84464] transition-colors">
          {event.title}
        </h3>
        
        <p className="text-gray-500 text-sm mt-1 truncate">
          {event.venue || "MGM Cricket Stadium, Aurangabad"}
        </p>

        {/* Action Section */}
        <div className="mt-auto pt-3">
          <Link
            href={`/events/${event.id}`}
            className="block w-full text-center text-sm font-bold bg-[#F84464] hover:bg-[#d63955] text-white py-2 rounded-md transition-all active:scale-[0.98]"
          >
            BOOK NOW
          </Link>
        </div>
      </div>
    </div>
  );
}