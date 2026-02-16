"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { HeartPulse } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

const BookingForm = () => {
  const supabase = getSupabaseBrowserClient();

  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    whoFor: "",
    name: "",
    age: "",
    contact: "",
    description: "",
    date: "",
    time: "",
    mode: "" as "chat" | "audio" | "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ======================
     Convert to 12 Hour
  ====================== */
  const convertTo12Hour = (time24: string) => {
    const [hours, minutes] = time24.split(":");
    const hourNum = parseInt(hours);
    const suffix = hourNum >= 12 ? "PM" : "AM";
    const hour12 = hourNum % 12 || 12;
    return `${hour12}:${minutes} ${suffix}`;
  };

  /* ======================
     SUBMIT
  ====================== */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Please login again");
      return;
    }

    if (
      !form.whoFor ||
      !form.name ||
      !form.age ||
      !form.description ||
      !form.date ||
      !form.time ||
      !form.mode
    ) {
      setError("Please fill all required fields");
      return;
    }

    if (form.description.length < 20) {
      setError("Description must be at least 20 characters");
      return;
    }

    if (form.mode === "audio" && !form.contact) {
      setError("Phone number is required for audio sessions");
      return;
    }

    setLoading(true);

    try {
      const formattedTime = convertTo12Hour(form.time);

      const res = await fetch("http://localhost:5000/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          whoFor: form.whoFor,
          name: form.name,
          age: Number(form.age),
          contact: form.contact || null,
          description: form.description,
          date: form.date,
          time: formattedTime, // ✅ Save as 12-hour
          mode: form.mode,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Booking failed");
        return;
      }

      window.location.href = `/pay?bookingId=${data.booking.id}`;
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex bg-white dark:bg-gray-900">
      {/* LEFT */}
    <div className="hidden lg:flex lg:w-1/2 relative"> <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-red-900/70 to-blue-900/90" /> <div className="relative z-10 flex items-center justify-center text-white px-12 text-center"> <div className="space-y-4"> <HeartPulse className="w-14 h-14 mx-auto text-red-400" /> <h1 className="text-3xl font-bold">Book Your Session</h1> <p className="text-white/80"> Tell us a bit more so we can help you better. </p> </div> </div> </div>

      {/* RIGHT */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <CardTitle>Booking Details</CardTitle>
            <CardDescription>
              Select date and time 
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              <select
                name="whoFor"
                className="w-full border rounded-md p-2"
                value={form.whoFor}
                onChange={handleChange}
              >
                <option value="">Who is this for?</option>
                <option value="self">Self</option>
                <option value="other">Someone Else</option>
              </select>

              <Input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
              <Input type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} />
              <Input name="contact" placeholder="Phone (required for audio)" value={form.contact} onChange={handleChange} />

              <textarea
                name="description"
                placeholder="Describe the issue (min 20 characters)"
                className="w-full border rounded-md p-2 min-h-[80px]"
                value={form.description}
                onChange={handleChange}
              />

              {/* DATE (No past allowed) */}
              <Input
                type="date"
                name="date"
                min={today}   // 🔥 No past dates
                value={form.date}
                onChange={handleChange}
              />

              {/* TIME */}
              <Input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
              />

              <select
                name="mode"
                className="w-full border rounded-md p-2"
                value={form.mode}
                onChange={handleChange}
              >
                <option value="">Select Session Mode</option>
                <option value="chat">Chat Session</option>
                <option value="audio">Audio Call</option>
              </select>

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-red-500 to-blue-600"
              >
                {loading ? "Submitting..." : "Proceed to Payment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookingForm;
