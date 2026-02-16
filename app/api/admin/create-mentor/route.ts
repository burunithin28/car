import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  if (!body.phone || !body.full_name) {
    return NextResponse.json(
      { error: "Phone and Full Name required" },
      { status: 400 }
    );
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  console.log("service role key:", process.env.SUPABASE_SERVICE_ROLE_KEY);

  // 1️⃣ Create Auth User (Phone OTP login)
  const { data: authData, error: authError } =
    await supabase.auth.admin.createUser({
      phone: body.phone,
      phone_confirm: true,
    });

  if (authError) {
    return NextResponse.json(
      { error: authError.message },
      { status: 400 }
    );
  }

  const userId = authData.user.id;

  // 2️⃣ Create Profile with SAME ID
  const { error: profileError } = await supabase
    .from("profiles")
    .insert({
      id: userId,
      phone: body.phone,
      full_name: body.full_name,
      role: "mentor",
      specialization: body.specialization || null,
      experience: body.experience || null,
      availability: body.availability || null,
    });

  if (profileError) {
    return NextResponse.json(
      { error: profileError.message },
      { status: 400 }
    );
  }

  return NextResponse.json({ success: true });
}
