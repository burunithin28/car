"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";
import { User, Mail, Phone } from "lucide-react";

/* =========================
   TYPES
========================= */

interface Profile {
  id: string;
  full_name: string;
  email: string | null;
  phone: string;
  role: string;
}

export default function ProfilePage() {
  const supabase = getSupabaseBrowserClient();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [cooldownMessage, setCooldownMessage] = useState("");

  const TEN_MINUTES = 10 * 60 * 1000;

  /* ---------------- LOAD PROFILE ---------------- */

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!error) {
        setProfile(data as Profile);
      }

      setLoading(false);
    };

    loadProfile();
  }, []);

  /* ---------------- UPDATE PROFILE ---------------- */

  const updateProfile = async () => {
    if (!profile) return;

    // 🔒 Cooldown check
    if (lastSavedAt && Date.now() - lastSavedAt < TEN_MINUTES) {
      const remaining =
        Math.ceil(
          (TEN_MINUTES - (Date.now() - lastSavedAt)) / 60000
        );

      setCooldownMessage(
        `You can change again after ${remaining} minute(s)`
      );
      return;
    }

    setSaving(true);
    setCooldownMessage("");

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        email: profile.email,
      })
      .eq("id", profile.id);

    setSaving(false);

    if (error) {
      alert("Failed to update profile ❌");
      return;
    }

    setLastSavedAt(Date.now());
  };

  /* ---------------- UI ---------------- */

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-8 text-center text-red-500">
        Profile not found.
      </div>
    );
  }

  const isCooldown =
    lastSavedAt &&
    Date.now() - lastSavedAt < TEN_MINUTES;

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      <div className="space-y-6">
        <InputField
          icon={<User size={16} />}
          label="Full Name"
          value={profile.full_name}
          onChange={(value: string) =>
            setProfile({ ...profile, full_name: value })
          }
        />

        <InputField
          icon={<Mail size={16} />}
          label="Email"
          value={profile.email || ""}
          onChange={(value: string) =>
            setProfile({ ...profile, email: value })
          }
        />

        <InputField
          icon={<Phone size={16} />}
          label="Phone"
          value={profile.phone}
          disabled
        />

        {cooldownMessage && (
          <p className="text-sm text-red-500">
            {cooldownMessage}
          </p>
        )}

        <div className="flex justify-end">
          <button
            onClick={updateProfile}
            disabled={saving}
            className={`px-6 py-3 rounded-xl transition text-white ${
              isCooldown
                ? "bg-green-600"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {saving
              ? "Saving..."
              : isCooldown
              ? "Saved"
              : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================
   INPUT FIELD COMPONENT
========================= */

interface InputFieldProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  icon?: React.ReactNode;
}

function InputField({
  label,
  value,
  onChange,
  disabled = false,
  icon,
}: InputFieldProps) {
  return (
    <div>
      <label className="text-sm text-gray-500">
        {label}
      </label>

      <div className="flex items-center gap-2 border rounded-xl px-4 py-3 mt-1">
        {icon}
        <input
          className="w-full bg-transparent outline-none"
          value={value}
          disabled={disabled}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange?.(e.target.value)
          }
        />
      </div>
    </div>
  );
}
