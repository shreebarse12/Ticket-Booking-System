"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { parseError } from "@/lib/error";
import { User, Mail, Lock, ShieldCheck, AlertCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    is_admin: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/register", form);
      router.push("/login");
    } catch (err: any) {
      setError(parseError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase">
            Create Account<span className="text-[#F84464]">.</span>
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Join EVENTO to start booking your favorite shows
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded text-gray-800 outline-none focus:border-[#F84464] transition-colors"
                required
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="email@example.com"
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded text-gray-800 outline-none focus:border-[#F84464] transition-colors"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Create Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="Min. 8 characters"
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded text-gray-800 outline-none focus:border-[#F84464] transition-colors"
                required
              />
            </div>
          </div>

          {/* Admin Checkbox - Styled more cleanly */}
          <label className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-gray-100 cursor-pointer group">
            <input
              type="checkbox"
              name="is_admin"
              checked={form.is_admin}
              onChange={handleChange}
              className="w-4 h-4 accent-[#F84464]"
            />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gray-400 group-hover:text-[#F84464] transition-colors" />
              <span className="text-sm font-medium text-gray-600">Register as Administrator</span>
            </div>
          </label>

          {/* Error Alert */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 p-3 rounded text-sm border border-red-100">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* Register Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#F84464] hover:bg-[#d63955] text-white rounded font-bold uppercase tracking-widest text-sm transition-all active:scale-[0.98] disabled:bg-gray-300 mt-2"
          >
            {loading ? "Creating Account..." : "Register Now"}
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-gray-500 text-sm">
            Already have an account?{" "}
            <button
              onClick={() => router.push("/login")}
              className="text-[#F84464] font-bold hover:underline"
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}