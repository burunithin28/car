"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Moon,
  Sun,
  Users,
  User,
  LogOut,
  CreditCard,
  CalendarCheck,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";
import { useTheme } from "@/hooks/useTheme";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();
  const { theme, toggleTheme } = useTheme();

  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  /* =========================
     PAGE TYPE DETECTION
  ========================= */

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/verify-otp";

  const isAppPage =
    pathname.startsWith("/mental-wellness") ||
    pathname.startsWith("/second-opinion") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/transactions");

  /* =========================
     AUTH STATE
  ========================= */

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", user.id)
          .single();

        setProfile(data);
      }
    };

    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      () => loadUser()
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  /* =========================
     AUTH NAVBAR (Login/Signup/OTP)
  ========================= */

  if (isAuthPage) {
    return (
      <header className="fixed top-0 w-full bg-white dark:bg-slate-900 border-b z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/">
            <Image
              src={theme === "dark" ? "/logowhite.png" : "/logo.png"}
              alt="CareSaathi"
              width={150}
              height={40}
            />
          </Link>

          <Button variant="ghost" onClick={() => router.push("/")}>
            Back to Home
          </Button>
        </div>
      </header>
    );
  }

  /* =========================
     APP NAVBAR (LOGGED IN)
  ========================= */

  if (user && isAppPage) {
    return (
      <header className="fixed top-0 w-full bg-white dark:bg-slate-900 border-b shadow-sm z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">

          <Link href="/">
            <Image
              src={theme === "dark" ? "/logowhite.png" : "/logo.png"}
              alt="CareSaathi"
              width={150}
              height={40}
            />
          </Link>

          <nav className="hidden lg:flex gap-8 font-medium">
            <Link href="/mental-wellness/postbooking">Mental Wellness</Link>
            <Link href="/second-opinion/postbooking">Second Opinion</Link>
            <Link href="/mental-wellness/postbooking">My Sessions</Link>
          </nav>

          <div className="flex items-center gap-3">

            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>

            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold"
              >
                {profile?.full_name?.charAt(0) || "U"}
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-lg border z-50">

                  <MenuItem
                    icon={<User size={16} />}
                    label="Profile"
                    onClick={() => router.push("/profile")}
                  />

                  <MenuItem
                    icon={<CalendarCheck size={16} />}
                    label="My Sessions"
                    onClick={() =>
                      router.push("/mental-wellness/my-sessions")
                    }
                  />

                  <MenuItem
                    icon={<CreditCard size={16} />}
                    label="Transactions"
                    onClick={() => router.push("/transactions")}
                  />

                  <MenuItem
                    icon={<Settings size={16} />}
                    label="Settings"
                    onClick={() => router.push("/settings")}
                  />

                  <hr className="my-2" />

                  <MenuItem
                    icon={<LogOut size={16} />}
                    label="Logout"
                    danger
                    onClick={() => router.push("/mental-wellness")}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  }

  /* =========================
     PUBLIC NAVBAR
  ========================= */

  return (
    <header className="fixed top-0 w-full bg-white dark:bg-slate-900 border-b shadow-sm z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">

        <Link href="/">
          <Image
            src={theme === "dark" ? "/logowhite.png" : "/logo.png"}
            alt="CareSaathi"
            width={150}
            height={40}
          />
        </Link>

        <nav className="hidden lg:flex gap-8 font-medium">

          <Link href="/mental-wellness">
            Mental Wellness
            <span className="ml-2 text-green-600 text-xs font-semibold">
              LIVE
            </span>
          </Link>

          <Link href="/second-opinion">
            2nd Opinion
            <span className="ml-2 text-green-600 text-xs font-semibold">
              LIVE
            </span>
          </Link>

          <Link href="/about">About</Link>
          <Link href="/support">Support</Link>
        </nav>

        <div className="flex items-center gap-3">

          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </Button>

          <Button
            onClick={() => router.push("/login")}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white"
          >
            <Users className="w-4 h-4 mr-2" />
            Login
          </Button>
        </div>
      </div>
    </header>
  );
}

/* =========================
   MENU ITEM COMPONENT
========================= */

function MenuItem({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left hover:bg-gray-50 dark:hover:bg-slate-700 transition ${
        danger ? "text-red-600" : ""
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
