"use client";

import { useEffect } from "react";

export default function Payment() {
  useEffect(() => {
    fetch("http://localhost:5000/api/payment/create-order", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(order => {
        console.log("Razorpay Order:", order);
      });
  }, []);

  return <h1>Redirecting to Payment...</h1>;
}
