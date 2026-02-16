"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

/* ======================
   TYPES
====================== */

type Booking = {
  id: string;
  user_id: string;
  mentor_id: string | null;
  status: string;
  description: string;
  mode: string;
  created_at: string;
};

type Mentor = {
  id: string;
  full_name: string;
};

/* ======================
   PAGE
====================== */

export default function AdminBookingsPage() {
  
  const supabase = getSupabaseBrowserClient();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  console.log("MENTORS:", mentors);

  const loadBookings = async () => {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });


    if (error) {
      console.error("Bookings fetch error:", error);
      setBookings([]);
      return;
    }

    setBookings(data || []);
  };

  /* ======================
     LOAD MENTORS
  ====================== */
  const loadMentors = async () => {
  console.log("🔥 loadMentors CALLED");

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("role", "mentor");

  console.log("MENTORS DATA:", data);
  console.log("MENTORS ERROR:", error);

  if (error) {
    setMentors([]);
    return;
  }

  setMentors(data || []);
};


  /* ======================
     ASSIGN MENTOR
  ====================== */
  const assignMentor = async (bookingId: string, mentorId: string) => {
    if (!mentorId) return;

    const { error } = await supabase
      .from("bookings")
      .update({
        mentor_id: mentorId,
        status: "assigned",
      })
      .eq("id", bookingId);

    if (error) {
      console.error("Assign mentor error:", error);
      alert("Failed to assign mentor");
      return;
    }

    loadBookings(); // refresh list
  };

  /* ======================
     INIT
  ====================== */
  useEffect(() => {
    loadBookings();
    loadMentors();
  }, []);

  console.log("MENTORS:", mentors);

  /* ======================
     UI
  ====================== */

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Mental Wellness Bookings
      </h1>

      {bookings.length === 0 && (
        <p className="text-gray-500">No bookings found</p>
      )}

      <div className="grid gap-4">
        {bookings.map((b) => {
          const assignedMentor = mentors.find(
            (m) => m.id === b.mentor_id
          );

          return (
            <div
              key={b.id}
              className="bg-white border rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between gap-4">
                <div>
                  <p className="font-semibold">Booking ID</p>
                  <p className="text-sm text-gray-600 break-all">
                    {b.id}
                  </p>

                  <p className="mt-2 text-sm">
                    <strong>Mode:</strong> {b.mode}
                  </p>

                  <p className="text-sm mt-1 text-gray-700">
                    {b.description}
                  </p>
                </div>

                <span
                  className={`text-xs px-3 py-1 rounded-full h-fit ${
                    b.status === "assigned"
                      ? "bg-blue-100 text-blue-700"
                      : b.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {b.status || "pending"}
                </span>
              </div>

              {/* ASSIGN / SHOW MENTOR */}
              <div className="mt-2">
                {assignedMentor ? (
                  <p className="text-sm text-blue-600 font-medium">
                    Mentor Assigned: {assignedMentor.full_name}
                  </p>
                ) : (
                  <select
                    className="border p-2 rounded w-full"
                    defaultValue=""
                    onChange={(e) =>
                      assignMentor(b.id, e.target.value)
                    }
                  >
                    <option value="">Assign Mentor</option>
                    {mentors.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.full_name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
