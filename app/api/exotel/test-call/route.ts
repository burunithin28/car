import { NextRequest, NextResponse } from "next/server";
import { makeExotelCall } from "@/lib/exotel";

export async function POST(req: NextRequest) {
  try {
    const { from, to } = await req.json();

    if (!from || !to) {
      return NextResponse.json(
        { success: false, message: "Missing numbers" },
        { status: 400 }
      );
    }

    const result = await makeExotelCall(from, to);

    return NextResponse.json({
      success: true,
      message: "Call initiated",
      data: result,
    });
  } catch (error: any) {
    console.error("Exotel Error:", error.message);

    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
