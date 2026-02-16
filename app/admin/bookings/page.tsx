"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

type Booking = {
  id: string;
  user_id: string;
  mentor_phone: string | null;
  description: string;
  mode: string;
  status: string;
  created_at: string;
};

type Mentor = {
  phone: string;
  full_name: string;
};

export default function AdminBookingsPage() {
  const supabase = getSupabaseBrowserClient();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);

  /* ---------------- FETCH DATA ---------------- */

  const loadBookings = async () => {
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    setBookings(data || []);
  };

  const loadMentors = async () => {
    const { data } = await supabase
      .from("profiles")
      .select("phone, full_name")
      .eq("role", "mentor");

    setMentors(data || []);
  };

  /* ---------------- ASSIGN MENTOR ---------------- */
const assignMentor = async (bookingId: string, mentorPhone: string) => {
  if (!mentorPhone) return;

  // 1️⃣ Get mentor profile
  const { data: mentorProfile, error: profileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("phone", mentorPhone)
    .eq("role", "mentor")
    .single();
 

  if (profileError || !mentorProfile) {
    console.error("Mentor profile not found");
    return;
  }

  // 2️⃣ Update booking with mentor_id + mentor_phone
  const { error: updateError } = await supabase
    .from("bookings")
    .update({
      mentor_id: mentorProfile.id,
      mentor_phone: mentorPhone,
      status: "assigned",
    })
    .eq("id", bookingId);

  if (updateError) {
    console.error("Failed to assign mentor:", updateError);
    return;
  }

  loadBookings();
};



  /* ---------------- INIT ---------------- */

  useEffect(() => {
    loadBookings();
    loadMentors();

    const channel = supabase
      .channel("admin-bookings")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookings" },
        () => loadBookings()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  /* ---------------- UI ---------------- */

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Admin • Bookings</h1>

      {bookings.map((b) => (
        <div key={b.id} className="bg-white p-4 rounded border">
          <p className="text-sm text-gray-500">ID: {b.id}</p>
          <p className="mt-1">{b.description}</p>
          <p className="text-sm">Mode: {b.mode}</p>

          <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-gray-100">
            {b.status}
          </span>

          {b.status === "pending" && (
            <select
              className="mt-3 border p-2 rounded w-full"
              onChange={(e) => assignMentor(b.id, e.target.value)}
            >
              <option value="">Assign mentor</option>
              {mentors.map((m) => (
                <option key={m.phone} value={m.phone}>
                  {m.full_name}
                </option>
              ))}
            </select>
          )}

          {b.status === "assigned" && (
            <p className="mt-2 text-blue-600 text-sm">
              Mentor assigned ({b.mentor_phone})
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
