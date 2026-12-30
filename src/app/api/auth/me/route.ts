import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isMongoConfigured } from "@/lib/mongodb";

export async function GET() {
  const configured = isMongoConfigured();
  if (!configured) {
    return NextResponse.json({ configured: false, user: null });
  }

  try {
    const user = await getCurrentUser();
    return NextResponse.json({ configured: true, user });
  } catch {
    return NextResponse.json(
      { configured: true, user: null, error: "Gagal menghubungi MongoDB Atlas." },
      { status: 500 }
    );
  }
}
