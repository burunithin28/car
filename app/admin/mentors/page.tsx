"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

/* ======================
   TYPES
====================== */
type Mentor = {
  id: string;
  phone: string;
  full_name: string;
  specialization: string | null;
  experience: string | null;
  availability: string | null;
  created_at: string;
};

export default function AdminMentorsPage() {
  const supabase = getSupabaseBrowserClient();

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mentors, setMentors] = useState<Mentor[]>([]);

  const [form, setForm] = useState({
    phone: "",
    full_name: "",
    specialization: "",
    experience: "",
    availability: "",
  });

  /* ======================
     LOAD MENTORS
  ====================== */
  const loadMentors = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select(
        `
        id,
        phone,
        full_name,
        specialization,
        experience,
        availability,
        created_at
        `
      )
      .eq("role", "mentor")
      .order("created_at", { ascending: false });

    if (!error) {
      setMentors((data as Mentor[]) || []);
    }
  };

  useEffect(() => {
    loadMentors();
  }, []);

  /* ======================
     FORM HANDLERS
  ====================== */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleAddMentor = async () => {
  setError("");

  if (!form.phone || !form.full_name) {
    setError("Phone and Full Name are required");
    return;
  }

  setLoading(true);

  const { error } = await supabase.from("profiles").insert({
    phone: form.phone,
    full_name: form.full_name,
    role: "mentor",
    specialization: form.specialization || null,
    experience: form.experience || null,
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
    availability: "",
  });

  await loadMentors();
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
          Mentors{" "}
          <span className="text-sm bg-gray-200 px-2 py-1 rounded ml-2">
            {mentors.length}
          </span>
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Mentor
        </button>
      </div>

      {/* ADD MENTOR FORM */}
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
            placeholder="Experience"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />
          <input
            name="availability"
            placeholder="Availability (e.g. Mon–Fri 6–9 PM)"
            className="border p-2 w-full rounded"
            onChange={handleChange}
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div className="flex gap-2">
            <button
              onClick={handleAddMentor}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
              {loading ? "Adding..." : "Add Mentor"}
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

      {/* MENTOR LIST */}
      <div className="grid gap-4">
        {mentors.length === 0 && (
          <p className="text-gray-500">No mentors added yet.</p>
        )}

        {mentors.map((m) => (
          <div
            key={m.id}
            className="bg-white p-4 rounded-xl shadow border"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{m.full_name}</p>
                <p className="text-sm text-gray-600">{m.phone}</p>
                <p className="text-sm mt-1">
                  <strong>Specialization:</strong>{" "}
                  {m.specialization || "—"}
                </p>
                <p className="text-sm">
                  <strong>Experience:</strong>{" "}
                  {m.experience || "—"}
                </p>
                <p className="text-sm">
                  <strong>Availability:</strong>{" "}
                  {m.availability || "—"}
                </p>
              </div>

              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full h-fit">
                Mentor
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
