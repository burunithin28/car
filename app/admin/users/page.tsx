"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function AdminUsers() {
  const supabase = getSupabaseBrowserClient();
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    supabase
      .from("profiles")
      .select("full_name, phone, role")
      .then(({ data }) => setUsers(data || []));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Users</h2>

      {users.map((u, i) => (
        <div key={i} className="bg-white p-3 border mb-2">
          <p>{u.full_name || "Unnamed"}</p>
          <p className="text-sm">{u.phone}</p>
          <p className="text-xs text-gray-500">{u.role}</p>
        </div>
      ))}
    </div>
  );
}
