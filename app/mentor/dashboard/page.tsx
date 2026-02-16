
"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";
import SessionChat from "@/components/chat/SessionChat";

type Booking = {
  id: string;
  description: string;
  mode: string;
  date: string;
  time: string;
  status: string;
  name: string;
  who_for: string;
  started_at: string | null;
  mentor_id: string | null;
};

export default function MentorDashboard() {
  const supabase = getSupabaseBrowserClient();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- LOAD BOOKINGS ---------------- */

  const loadBookings = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("mentor_id", user.id) // 🔥 UUID BASED FILTER
      .order("date", { ascending: true });

    if (error) {
      console.error("Load bookings error:", error);
    }

    setBookings(data || []);
    setLoading(false);
  };

  /* ---------------- REALTIME ---------------- */

  useEffect(() => {
    loadBookings();

    const channel = supabase
      .channel("mentor-bookings")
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

  /* ---------------- ACCEPT (AUTO ASSIGN) ---------------- */

 const acceptBooking = async (bookingId: string) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("bookings")
    .update({
      mentor_id: user.id,      // 🔥 assign mentor
      status: "confirmed",
    })
    .eq("id", bookingId)
    .is("mentor_id", null);    // 🛡 prevent double accept

  if (error) {
    console.error("Accept failed:", error);
    return;
  }

  loadBookings();
};



  /* ---------------- DECLINE ---------------- */

  const declineBooking = async (bookingId: string) => {
    await supabase
      .from("bookings")
      .update({ status: "cancelled" })
      .eq("id", bookingId);

    loadBookings();
  };

  /* ---------------- START SESSION ---------------- */

  const startSession = async (bookingId: string) => {
    await supabase
      .from("bookings")
      .update({
        status: "in_progress",
        started_at: new Date().toISOString(),
      })
      .eq("id", bookingId);

    loadBookings();
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Mentor Dashboard</h1>

      {loading && (
        <p className="text-gray-500">Loading sessions...</p>
      )}

      {!loading && bookings.length === 0 && (
        <p className="text-gray-500">No assigned sessions.</p>
      )}

      {bookings.map((b) => (
        <div
          key={b.id}
          className="bg-white border rounded-xl p-5 shadow-sm space-y-3"
        >
          <div className="flex justify-between">
            <div>
              <p className="font-semibold text-lg">
                Client: {b.name}
              </p>
              <p className="text-sm text-gray-500">
                For: {b.who_for}
              </p>
            </div>

            <span className="text-xs px-3 py-1 bg-gray-100 rounded-full">
              {b.status}
            </span>
          </div>

          <p>{b.description}</p>

          <p className="text-sm">
            🗓 {new Date(b.date).toLocaleDateString()} at {b.time}
          </p>

          {/* ACTIONS */}

          {b.status === "assigned" && (
            <div className="flex gap-3">
              <button
                onClick={() => acceptBooking(b.id)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Accept
              </button>

              <button
                onClick={() => declineBooking(b.id)}
                className="px-4 py-2 border border-red-400 text-red-600 rounded-lg"
              >
                Decline
              </button>
            </div>
          )}

          {b.status === "confirmed" && (
            <button
              onClick={() => startSession(b.id)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Start Session
            </button>
          )}

          {/* CHAT */}

          {b.status === "in_progress" && (
            <SessionChat
              bookingId={b.id}
              isActive={true}
            />
          )}
        </div>
      ))}
    </div>
  );
}
