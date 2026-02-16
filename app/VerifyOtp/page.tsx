"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ShieldCheck } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [signupData, setSignupData] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("signupData");
    if (!data) {
      window.location.href = "/signup";
      return;
    }
    setSignupData(JSON.parse(data));
  }, []);

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    if (!signupData?.phone) {
      setError("Missing phone number. Please restart signup.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = getSupabaseBrowserClient();

      // ✅ VERIFY OTP (SUPABASE + TWILIO)
      const { data, error } = await supabase.auth.verifyOtp({
        phone: signupData.phone,
        token: otp,
        type: "sms",
      });

      if (error || !data.user) {
        setError(error?.message || "Invalid or expired OTP");
        return;
      }

      const user = data.user;

      // 🗄️ CREATE / UPDATE PROFILE
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,                 // Supabase Auth user ID
          phone: signupData.phone,
          full_name: signupData.full_name,
          email: signupData.email,
          state: signupData.state,
          city: signupData.city,
          address: signupData.address,
        } as any);

      if (profileError) {
        console.error(profileError);
        setError("Failed to save profile. Please contact support.");
        return;
      }

      // ✅ CLEANUP + REDIRECT
      sessionStorage.removeItem("signupData");
      window.location.href = "/booking";
    } catch (err) {
      console.error("OTP verification failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex bg-white dark:bg-gray-900">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-red-900/70 to-blue-900/90" />
        <div className="relative z-10 flex flex-col justify-center text-white w-full px-16 text-center">
          <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-green-400" />
          <h1 className="text-3xl font-bold mb-2">Secure Verification</h1>
          <p className="text-white/90">
            We’ve sent a one-time password to your mobile number.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-xl font-bold">Verify OTP</CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              Hi{" "}
              <span className="font-semibold">
                {signupData?.full_name || "User"}
              </span>
              , enter the OTP sent to{" "}
              <span className="font-semibold">
                {signupData?.phone || ""}
              </span>
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <Input
                type="text"
                placeholder="Enter 6-digit OTP"
                value={otp}
                maxLength={6}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                className="text-center tracking-widest text-lg"
              />

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-red-500 to-blue-600"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify OTP"
                )}
              </Button>

              <p className="text-xs text-center text-gray-500">
                Didn’t receive OTP?{" "}
                <span className="text-blue-600 cursor-pointer hover:underline">
                  Resend (coming soon)
                </span>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VerifyOtp;
