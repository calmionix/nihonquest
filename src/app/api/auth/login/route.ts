import { NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { createSession, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MongoDB belum dikonfigurasi di server." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database tidak tersedia." }, { status: 503 });
    }

    const userDoc = await db.collection("users").findOne({ email });
    if (!userDoc || !verifyPassword(password, String(userDoc.passwordHash ?? ""))) {
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const userId = userDoc._id.toString();
    await createSession(userId);

    return NextResponse.json({
      user: {
        id: userId,
        email: String(userDoc.email),
        displayName: String(userDoc.displayName || "Pelajar NihonQuest"),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal masuk ke akun. Coba lagi sebentar." },
      { status: 500 }
    );
  }
}
