"use client";

import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";

export default function SettingsPage() {
  const supabase = getSupabaseBrowserClient();

  const deleteAccount = async () => {
    alert("Contact support to delete account");
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="space-y-6">

        <div>
          <h3 className="font-semibold">Notifications</h3>
          <p className="text-sm text-gray-500">
            Email & SMS alerts for session updates
          </p>
        </div>

        <div className="pt-6 border-t">
          <button
            onClick={deleteAccount}
            className="px-6 py-3 border border-red-400 text-red-600 rounded-xl"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
