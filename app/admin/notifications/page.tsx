"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function AdminNotifications() {
  const supabase = getSupabaseBrowserClient();
  const [items, setItems] = useState<any[]>([]);
  const [calling, setCalling] = useState(false);

  useEffect(() => {
    supabase
      .from("notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => setItems(data || []));
  }, []);

  const testCall = async () => {
  const res = await fetch("/api/exotel/test-call", {
    method: "POST",
  });

  const data = await res.json();

  if (data.success) {
    alert("Call initiated successfully!");
  } else {
    alert("Call failed ❌");
  }
};


  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Notifications</h2>

      {/* 🔥 TEST CALL BUTTON */}
      <div className="mb-6">
        <button
          onClick={testCall}
          disabled={calling}
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
        >
          {calling ? "Calling..." : "📞 Test Exotel Call (9951142053))"}
        </button>
      </div>

      {items.map((n) => (
        <div key={n.id} className="bg-white p-3 border mb-2 rounded">
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
}
