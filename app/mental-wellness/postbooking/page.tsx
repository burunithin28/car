"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/ui/navbar";
import PostBookingDashboard from "@/components/custom/PostBookingDashboard";
import SessionChat from "@/components/chat/SessionChat";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function Page() {
  const supabase = getSupabaseBrowserClient();

  const [bookings, setBookings] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .single();

    setUserProfile(profile);

    const { data } = await supabase
      .from("bookings")
      .select(`
        id,
        mode,
        date,
        time,
        status,
        created_at,
        mentor:mentor_id(
          full_name,
          specialization,
          experience
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setBookings(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="pt-20 flex justify-center">
          Loading...
        </main>
      </>
    );
  }

  const activeSession = bookings.find(
    (b) =>
      b.status === "pending" ||
      b.status === "assigned" ||
      b.status === "confirmed" ||
      b.status === "in_progress"
  );

  const pastSessions = bookings.filter(
    (b) =>
      b.status === "completed" ||
      b.status === "cancelled"
  );

  return (
    <>
      <Navbar />
      <main className="pt-20 max-w-6xl mx-auto px-4 space-y-10">

        {activeSession && (
          <>
            <div className="flex justify-end">
              <button
                onClick={() =>
                  (window.location.href = "/booking")
                }
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                + Book New Session
              </button>
            </div>

           <PostBookingDashboard
  type="mentor"
  userName="Rahul"
  service="Mental Wellness"
  mode="audio"
  date="26 Nov 2025"
  time="6:00 PM"
  phone="+91 9876543210"
  concern="Anxiety"
  professional={{
    name: "Dr. Sharma",
    specialization: "Emotional Wellbeing",
    experience: "8+ Years"
  }}
  status="confirmed"
/>


            {(activeSession.status === "confirmed" ||
              activeSession.status === "in_progress") && (
              <SessionChat
                bookingId={activeSession.id}
                isActive={
                  activeSession.status ===
                  "in_progress"
                }
              />
            )}
          </>
        )}

        {pastSessions.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Previous Sessions
            </h2>

            <div className="space-y-3">
              {pastSessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-gray-50 border p-4 rounded-xl flex justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {session.date} • {session.time}
                    </p>
                    <p className="text-sm text-gray-500">
                      {session.status}
                    </p>
                  </div>

                  <span className="text-xs px-3 py-1 bg-gray-200 rounded-full">
                    {session.mode}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
