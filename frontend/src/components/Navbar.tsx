"use client";

import Link from "next/link";
import { LogOut, LayoutDashboard, Search, ChevronDown, Menu } from "lucide-react";
import NotificationBell from "./NotificationBell";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      {/* Top Tier: Logo, Search, and Auth */}
      <div className="max-w-[1240px] mx-auto px-4 h-16 flex justify-between items-center gap-4">
        
        {/* Logo & Brand */}
        <div className="flex items-center gap-6">
          <Link href="/events" className="flex items-center gap-2 group">
            <div className="bg-[#F84464] p-1.5 rounded group-hover:scale-105 transition-transform">
              <TicketIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-800">
              EVENTO<span className="text-[#F84464]">.</span>
            </span>
          </Link>
        </div>

        {/* Search Bar - Added to match BMS feel, purely visual for now */}
        <div className="hidden lg:flex flex-1 max-w-xl relative items-center">
          <Search className="absolute left-3 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for Events, Plays, Sports and Activities"
            className="w-full pl-10 pr-4 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 bg-white"
          />
        </div>

        {/* Right Side: Location & User Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-1 text-sm text-gray-600 font-medium hover:text-gray-900">
            Aurangabad <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <NotificationBell />
              <div className="hidden sm:block text-right border-l border-gray-200 pl-4">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Welcome</p>
                <p className="text-sm text-gray-700 font-semibold">{user.is_admin ? "Admin" : user.email?.split('@')[0]}</p>
              </div>
              <button
                onClick={logout}
                className="ml-2 p-2 text-gray-400 hover:text-[#F84464] transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link 
              href="/login" 
              className="bg-[#F84464] hover:bg-[#d63955] text-white px-5 py-1.5 rounded text-xs font-bold uppercase transition-all"
            >
              Sign In
            </Link>
          )}
          
          <button className="lg:hidden text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Bottom Tier: Navigation Links */}
      <div className="bg-[#f5f5f5] hidden md:block">
        <div className="max-w-[1240px] mx-auto px-4 h-10 flex items-center gap-8">
          <Link 
            href="/events" 
            className={`text-[13px] font-medium transition-colors hover:text-gray-900 ${isActive('/events') ? 'text-[#F84464]' : 'text-gray-600'}`}
          >
            All Events
          </Link>
          
          {user && (
            <Link 
              href="/notifications" 
              className={`text-[13px] font-medium transition-colors hover:text-gray-900 ${isActive('/notifications') ? 'text-[#F84464]' : 'text-gray-600'}`}
            >
              My Schedule
            </Link>
          )}

          {user?.is_admin && (
            <Link 
              href="/dashboard" 
              className="flex items-center gap-1 text-[13px] font-medium text-purple-600 hover:text-purple-700"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function TicketIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M2 9V5.2a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2V9" />
      <path d="M2 15v3.8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V15" />
      <path d="M2 12a3 3 0 0 0 3-3" />
      <path d="M2 12a3 3 0 0 1 3 3" />
      <path d="M22 12a3 3 0 0 1-3-3" />
      <path d="M22 12a3 3 0 0 0-3 3" />
    </svg>
  );
}