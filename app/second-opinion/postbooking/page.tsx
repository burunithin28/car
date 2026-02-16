"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/ui/navbar";
import PostBookingDashboard from "@/components/custom/PostBookingDashboard";
import SessionChat from "@/components/chat/SessionChat";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function SecondOpinionPostBookingPage() {
  const supabase = getSupabaseBrowserClient();

  const [bookings, setBookings] = useState<any[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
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

    // Load profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", user.id)
      .single();

    setUserProfile(profile);

    // Load doctor consultations
    const { data } = await supabase
      .from("doctor_bookings")
      .select(`
        id,
        specialty,
        mode,
        date,
        time,
        status,
        prescription_url,
        reports_uploaded,
        created_at,
        doctor:doctor_id(
          full_name,
          specialization,
          experience,
          hospital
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

  const activeConsultation = bookings.find(
    (b) =>
      b.status === "pending" ||
      b.status === "assigned" ||
      b.status === "confirmed" ||
      b.status === "in_progress"
  );

  const pastConsultations = bookings.filter(
    (b) => b.status === "completed" || b.status === "cancelled"
  );

  return (
    <>
      <Navbar />
      <main className="pt-20 max-w-6xl mx-auto px-4 space-y-10">

        {/* ================= ACTIVE CONSULTATION ================= */}

        {activeConsultation && (
          <>
            <div className="flex justify-end">
              <button
                onClick={() =>
                  (window.location.href = "/second-opinion/booking")
                }
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                + Consult Another Doctor
              </button>
            </div>

            <PostBookingDashboard
              type="doctor"
              userName={userProfile?.full_name || "User"}
              specialty={activeConsultation.specialty}
              mode={activeConsultation.mode}
              date={activeConsultation.date}
              time={activeConsultation.time}
              phone={userProfile?.phone}
              reportsUploaded={activeConsultation.reports_uploaded}
              prescriptionUrl={activeConsultation.prescription_url}
              professional={
                activeConsultation.doctor
                  ? {
                      name: activeConsultation.doctor.full_name,
                      specialization:
                        activeConsultation.doctor.specialization,
                      experience:
                        activeConsultation.doctor.experience,
                      hospital:
                        activeConsultation.doctor.hospital,
                    }
                  : undefined
              }
              status={activeConsultation.status}
            />

            {(activeConsultation.status === "confirmed" ||
              activeConsultation.status === "in_progress") && (
              <SessionChat
                bookingId={activeConsultation.id}
                isActive={
                  activeConsultation.status === "in_progress"
                }
              />
            )}
          </>
        )}

        {/* ================= PAST CONSULTATIONS ================= */}

        {pastConsultations.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Previous Consultations
            </h2>

            <div className="space-y-3">
              {pastConsultations.map((consult) => (
                <div
                  key={consult.id}
                  className="bg-gray-50 border p-4 rounded-xl flex justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {consult.date} • {consult.time}
                    </p>
                    <p className="text-sm text-gray-500">
                      {consult.status}
                    </p>
                  </div>

                  <span className="text-xs px-3 py-1 bg-gray-200 rounded-full">
                    {consult.mode}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= EMPTY STATE ================= */}

        {!activeConsultation && pastConsultations.length === 0 && (
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 text-center shadow-sm border">
            <div className="text-6xl mb-4">🩺</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Your Health Deserves a Second Opinion
            </h2>

            <p className="text-gray-600 max-w-xl mx-auto mb-6 leading-relaxed">
              Get expert advice from experienced doctors. Make
              confident decisions with clarity and peace of mind.
            </p>

            <div className="bg-white/70 backdrop-blur p-4 rounded-xl inline-block mb-6">
              <p className="italic text-gray-700 text-sm">
                “The greatest wealth is health.”
              </p>
            </div>

            <button
              onClick={() =>
                (window.location.href = "/booking")
              }
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-sm hover:shadow-lg transition-all hover:scale-105"
            >
              🩺 Consult a Doctor Now
            </button>
          </div>
        )}
      </main>
    </>
  );
}
