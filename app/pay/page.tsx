"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Script from "next/script";

export default function PaymentPage() {
  const params = useSearchParams();
  const bookingId = params.get("bookingId");
  const amount = 10;

  const openRazorpay = async () => {
    const res = await fetch("http://localhost:5000/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, amount }),
    });

    const order = await res.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "CareSaathi",
      description: "Session Booking",
      order_id: order.id,
      handler: async function (response: any) {
        await fetch("http://localhost:5000/api/payment/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingId,
            ...response,
          }),
        });

        window.location.href = "/success";
      },
      theme: { color: "#ef4444" },
    };

    // ✅ Razorpay is now guaranteed to exist
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <>
      {/* ✅ Load Razorpay SDK */}
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={openRazorpay}
      />

      <p className="text-center mt-20">
        Redirecting to payment…
      </p>
    </>
  );
}
