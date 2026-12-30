import { NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { createSession, hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: "MongoDB belum dikonfigurasi di server." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };

    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";
    const displayName = (body.displayName ?? "").trim() || email.split("@")[0] || "Pelajar NihonQuest";

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database tidak tersedia." }, { status: 503 });
    }

    const users = db.collection("users");
    const existing = await users.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk dengan akun tersebut." },
        { status: 409 }
      );
    }

    const inserted = await users.insertOne({
      email,
      displayName,
      passwordHash: hashPassword(password),
      createdAt: new Date(),
    });

    const userId = inserted.insertedId.toString();
    await createSession(userId);

    return NextResponse.json({
      user: { id: userId, email, displayName },
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mendaftarkan akun. Pastikan cluster MongoDB Atlas sudah aktif." },
      { status: 500 }
    );
  }
}
