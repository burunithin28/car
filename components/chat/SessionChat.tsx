"use client";

import { useEffect, useState, useRef } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser-client";
import { Button } from "@/components/ui/button";

type Message = {
  id: string;
  booking_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
};

export default function SessionChat({
  bookingId,
  isActive,
}: {
  bookingId: string;
  isActive: boolean;
}) {
  const supabase = getSupabaseBrowserClient();

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [user, setUser] = useState<any>(null);
  const [bookingData, setBookingData] = useState<any>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  /* ================= LOAD SESSION (FIX LOGOUT ISSUE) ================= */

  useEffect(() => {
    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user || null);
    };

    loadSession();
  }, []);

  /* ================= LOAD BOOKING ONCE ================= */

  useEffect(() => {
    if (!bookingId) return;

    const loadBooking = async () => {
      const { data } = await supabase
        .from("bookings")
        .select("user_id, mentor_id")
        .eq("id", bookingId)
        .single();

      setBookingData(data);
    };

    loadBooking();
  }, [bookingId]);

  /* ================= INITIAL LOAD ================= */

  useEffect(() => {
    if (!bookingId) return;

    const loadInitialMessages = async () => {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .eq("booking_id", bookingId)
        .order("created_at", { ascending: true });

      setMessages(data || []);
    };

    loadInitialMessages();
  }, [bookingId]);

  /* ================= REALTIME (NO FULL REFRESH) ================= */

  useEffect(() => {
    if (!bookingId) return;

    const channel = supabase
      .channel(`chat-${bookingId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `booking_id=eq.${bookingId}`,
        },
        (payload) => {
          const newMsg = payload.new as Message;

          setMessages((prev) => [...prev, newMsg]);

          // Mark as read ONLY if I am receiver
          if (newMsg.receiver_id === user?.id) {
            supabase
              .from("messages")
              .update({ is_read: true })
              .eq("id", newMsg.id);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [bookingId, user]);

  /* ================= SEND MESSAGE ================= */

  const sendMessage = async () => {
    if (!newMessage.trim() || !user || !isActive) return;
    if (!bookingData?.mentor_id) {
      alert("Mentor not assigned yet.");
      return;
    }

    const receiverId =
      user.id === bookingData.user_id
        ? bookingData.mentor_id
        : bookingData.user_id;

    if (!receiverId) return;

    // 🔥 Optimistic UI
    const tempMessage: Message = {
      id: crypto.randomUUID(),
      booking_id: bookingId,
      sender_id: user.id,
      receiver_id: receiverId,
      content: newMessage,
      is_read: false,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, tempMessage]);
    setNewMessage("");

    const { error } = await supabase.from("messages").insert({
      booking_id: bookingId,
      sender_id: user.id,
      receiver_id: receiverId,
      content: tempMessage.content,
      is_read: false,
    });

    if (error) {
      console.error("Message send failed:", error);
    }
  };

  /* ================= AUTO SCROLL ================= */

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ================= UI ================= */

  return (
    <div className="bg-white rounded-xl shadow p-4 mt-6">
      <h3 className="font-semibold mb-4">Session Chat</h3>

      <div className="h-80 overflow-y-auto space-y-3 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender_id === user?.id
                ? "bg-blue-600 text-white ml-auto"
                : "bg-gray-200"
            }`}
          >
            <p>{msg.content}</p>

            {msg.sender_id === user?.id && (
              <p className="text-xs mt-1 opacity-70">
                {msg.is_read ? "Seen" : "Delivered"}
              </p>
            )}
          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      {!isActive && (
        <p className="text-sm text-gray-500">
          Chat available only during active session.
        </p>
      )}

      {isActive && (
        <div className="flex gap-2">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2"
            placeholder="Type a message..."
          />
          <Button onClick={sendMessage}>Send</Button>
        </div>
      )}
    </div>
  );
}
