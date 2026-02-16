"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function PhoneOtpLogin() {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const supabase = getSupabaseBrowserClient();
  const router = useRouter();

  /* =====================
     SEND OTP
  ====================== */
  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    const formattedPhone = phone.startsWith("+91") ? phone : `+91${phone}`;

    if (!/^\+91\d{10}$/.test(formattedPhone)) {
      Swal.fire("Invalid Number", "Enter valid Indian number", "warning");
      return;
    }

    Swal.fire({ title: "Sending OTP...", didOpen: () => Swal.showLoading() });

    const { error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    if (error) {
      Swal.fire("Error", error.message, "error");
      return;
    }

    Swal.fire("OTP Sent", "Check your phone", "success");
    setOtpSent(true);
    setPhone(formattedPhone);
  };

  /* =====================
     VERIFY OTP
  ====================== */
type Profile = {
  id: string | null;
  role: "admin" | "mentor" | "doctor" | "user";
};

const verifyOtp = async (e: React.FormEvent) => {
  e.preventDefault();

  const { data, error } = await supabase.auth.verifyOtp({
    phone,
    token: otp,
    type: "sms",
  });

  if (error || !data?.user) {
    Swal.fire("Invalid OTP", error?.message || "", "error");
    return;
  }

  const authUserId = data.user.id;

  let authPhone = data.user.phone || "";
  authPhone = authPhone.replace(/\s+/g, "");
  if (!authPhone.startsWith("+")) authPhone = "+" + authPhone;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("phone", authPhone)
    .maybeSingle();

  if (!profile) {
    router.replace("/signup");
    return;
  }

  if (!profile.role) {
    Swal.fire("Access Error", "Role not assigned", "error");
    return;
  }

  if (!profile.id || profile.id !== authUserId) {
    await supabase
      .from("profiles")
      .update({ id: authUserId })
      .eq("phone", authPhone);
  }

  switch (profile.role) {
    case "admin":
      router.replace("/admin/dashboard");
      break;
    case "mentor":
      router.replace("/mentor/dashboard");
      break;
    case "doctor":
      router.replace("/doctor/dashboard");
      break;
    default:
      router.replace("/mental-wellness/postbooking");
  }
};






  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center">Login with Phone OTP</CardTitle>
        </CardHeader>

        <CardContent>
          {!otpSent ? (
            <form onSubmit={sendOtp} className="space-y-4">
              <Input
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Button className="w-full">Send OTP</Button>
            </form>
          ) : (
            <form onSubmit={verifyOtp} className="space-y-4">
              <Input
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
              />
              <Button className="w-full">Verify OTP</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
