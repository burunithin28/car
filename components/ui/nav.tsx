'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, ChevronDown, LogOut, User } from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase/browser-client';

type NavbarVariant = 'public' | 'auth' | 'dashboard';

export default function Navbar({ variant }: { variant: NavbarVariant }) {
  const supabase = getSupabaseBrowserClient();
  const [profile, setProfile] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (variant === 'dashboard') {
      loadProfile();
    }
  }, []);

  const loadProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from('profiles')
      .select('full_name, avatar_url')
      .eq('id', user.id)
      .single();

    setProfile(data);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/mental-wellness';
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          <span className="text-blue-600">Care</span>
          <span className="text-purple-600">Saathi</span>
        </Link>

        {/* PUBLIC NAVBAR */}
        {variant === 'public' && (
          <div className="flex items-center gap-6">
            <Link href="/mental-wellness">Mental Wellness</Link>
            <Link href="/about">About</Link>
            <Link
              href="/signup"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg"
            >
              Login / Signup
            </Link>
          </div>
        )}

        {/* AUTH NAVBAR */}
        {variant === 'auth' && (
          <Link href="/" className="text-sm text-gray-600 hover:underline">
            ← Back to Home
          </Link>
        )}

        {/* DASHBOARD NAVBAR */}
        {variant === 'dashboard' && (
          <div className="flex items-center gap-4 relative">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Bell className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white flex items-center justify-center font-bold">
                {profile?.full_name?.[0] || 'U'}
              </div>
              <ChevronDown className="w-4 h-4" />
            </button>

            {open && (
              <div className="absolute right-0 top-14 w-48 bg-white shadow-lg rounded-xl overflow-hidden">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-4 py-3 hover:bg-gray-100"
                >
                  <User className="w-4 h-4" />
                  Edit Profile
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left flex items-center gap-2 px-4 py-3 hover:bg-gray-100 text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
