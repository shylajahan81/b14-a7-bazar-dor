"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/app/lib/firebase"; 

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const categories = [
    { name: "চাল", href: "/category/rice", icon: "🍚" },
    { name: "ডাল", href: "/category/lentils", icon: "🫘" },
    { name: "তেল", href: "/category/oil", icon: "🛢️" },
    { name: "মসলা", href: "/category/spices", icon: "🧄" },
    { name: "সবজি", href: "/category/vegetables", icon: "🥦" },
    { name: "মাছ-মাংস", href: "/category/meat", icon: "🐟" },
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
        {/* Top Row: Brand Logo & Auth */}
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl flex items-center justify-center text-white shadow-sm">
              <img
                src="/logo-icon.png"
                alt="Logo"
                className="w-5 h-5 object-contain filter brightness-0 invert"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-gray-900 leading-tight">
                বাজার দর
              </span>
              <span className="text-[11px] text-gray-500">
                মঙ্গলবার, ৬ অক্টোবর, ২০২৬
              </span>
            </div>
          </Link>

          {/* Right Side: Auth Section */}
          <div className="flex items-center gap-3">
            {loading ? null : user ? (
              <>
                <span className="text-xs text-gray-600 hidden sm:inline">
                  {user.displayName || user.email}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-xs font-medium bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition cursor-pointer"
                >
                  logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-xs font-medium text-gray-700 hover:text-emerald-600 transition"
                >
                  login
                </Link>
                <Link
                  href="/register"
                  className="text-xs font-medium bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition"
                >
                  register
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Bottom Row: Category Nav Links with Icons */}
        <nav className="flex items-center gap-6 overflow-x-auto whitespace-nowrap py-1 text-sm text-gray-600 scrollbar-none">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={cat.href}
              className="flex items-center gap-1.5 hover:text-emerald-600 transition font-medium"
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}