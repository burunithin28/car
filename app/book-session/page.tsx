"use client";

export default function BookSession() {
  const submit = async () => {
    const res = await fetch("http://localhost:5000/api/session/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({
        issue: "Stress & anxiety",
        mode: "VIDEO",
        scheduledAt: new Date().toISOString()
      })
    });

    const data = await res.json();
    window.location.href = "/payment?sessionId=" + data.sessionId;
  };

  return <button onClick={submit}>Continue to Payment</button>;
}
