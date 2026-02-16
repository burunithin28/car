"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

/* ======================
   TYPES
====================== */
type Doctor = {
  id: string;
  phone: string;
  full_name: string;
  specialization: string | null;
  experience: string | null;
  hospital: string | null;
  availability: string | null;
  created_at: string;
};

export default function AdminDoctorsPage() {
  const supabase = getSupabaseBrowserClient();

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  const [form, setForm] = useState({
    phone: "",
    full_name: "",
    specialization: "",
    experience: "",
    hospital: "",
    availability: "",
  });

  /* ======================
     LOAD DOCTORS
  ====================== */
  const loadDoctors = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select(`
        id,
        phone,
        full_name,
        specialization,
        experience,
        hospital,
        availability,
        created_at
      `)
      .eq("role", "doctor")
      .order("created_at", { ascending: false });

    if (!error) {
      setDoctors((data as Doctor[]) || []);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  /* ======================
     FORM HANDLERS
  ====================== */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddDoctor = async () => {
    setError("");

    if (!form.phone || !form.full_name) {
      setError("Phone and Full Name are required");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("profiles").insert({
      phone: form.phone,
      full_name: form.full_name,
      role: "doctor",
      specialization: form.specialization || null,
      experience: form.experience || null,
      hospital: form.hospital || null,
      availability: form.availability || null,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setShowForm(false);
    setForm({
      phone: "",
      full_name: "",
      specialization: "",
      experience: "",
      hospital: "",
      availability: "",
    });

    await loadDoctors();
    setLoading(false);
  };

  /* ======================
     UI
  ====================== */

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Doctors{" "}
          <span className="text-sm bg-gray-200 px-2 py-1 rounded ml-2">
            {doctors.length}
          </span>
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Doctor
        </button>
      </div>

      {/* ADD DOCTOR FORM */}
      {showForm && (
        <div className="bg-white p-4 rounded-xl shadow space-y-3 max-w-md">
          <input
            name="phone"
            placeholder="Phone (+91...)"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          <input
            name="full_name"
            placeholder="Full Name"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          <input
            name="specialization"
            placeholder="Specialization"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          <input
            name="experience"
            placeholder="Experience (e.g. 10+ Years)"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          <input
            name="hospital"
            placeholder="Hospital Name"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          <input
            name="availability"
            placeholder="Availability (e.g. Mon–Fri 5–9 PM)"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div className="flex gap-2">
            <button
              onClick={handleAddDoctor}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              {loading ? "Adding..." : "Add Doctor"}
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="border px-4 py-2 rounded w-full"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* DOCTOR LIST */}
      <div className="grid gap-4">
        {doctors.length === 0 && (
          <p className="text-gray-500">No doctors added yet.</p>
        )}

        {doctors.map((d) => (
          <div
            key={d.id}
            className="bg-white p-4 rounded-xl shadow border"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{d.full_name}</p>
                <p className="text-sm text-gray-600">{d.phone}</p>

                <p className="text-sm mt-1">
                  <strong>Specialization:</strong>{" "}
                  {d.specialization || "—"}
                </p>

                <p className="text-sm">
                  <strong>Experience:</strong>{" "}
                  {d.experience || "—"}
                </p>

                <p className="text-sm">
                  <strong>Hospital:</strong>{" "}
                  {d.hospital || "—"}
                </p>

                <p className="text-sm">
                  <strong>Availability:</strong>{" "}
                  {d.availability || "—"}
                </p>
              </div>

              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full h-fit">
                Doctor
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
