"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function AdminDashboard() {
  const supabase = getSupabaseBrowserClient();
  const [stats, setStats] = useState({
    users: 0,
    mentors: 0,
    bookings: 0,
  });

  const loadStats = async () => {
    const [{ count: users }, { count: mentors }, { count: bookings }] =
      await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase
          .from("profiles")
          .select("*", { count: "exact", head: true })
          .eq("role", "mentor"),
        supabase.from("bookings").select("*", { count: "exact", head: true }),
      ]);

    setStats({
      users: users || 0,
      mentors: mentors || 0,
      bookings: bookings || 0,
    });
  };

  useEffect(() => {
    loadStats();

    const channel = supabase
      .channel("admin-dashboard")
      .on(
        "postgres_changes",
        { event: "*", schema: "public" },
        loadStats
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Admin Overview</h2>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Total Users" value={stats.users} />
        <Card title="Mentors" value={stats.mentors} />
        <Card title="Bookings" value={stats.bookings} />
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded-xl border">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
