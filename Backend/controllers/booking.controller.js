import { createClient } from "@supabase/supabase-js";

export const booking = async (req, res) => {
  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const {
      whoFor,
      name,
      age,
      contact,
      description,
      date,
      time,
      mode,
      user_id, // 👈 MUST COME FROM FRONTEND
    } = req.body;

    if (!user_id || !description || !date || !time || !mode) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        user_id,                 // 🔥 THIS FIXES EVERYTHING
        who_for: whoFor,
        name,
        age,
        contact,
        description,
        date,
        time,
        mode,
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error(error);
      return res.status(500).json({ message: "Booking failed" });
    }

    res.status(201).json({ booking: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
