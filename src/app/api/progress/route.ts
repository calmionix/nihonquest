import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb, isMongoConfigured } from "@/lib/mongodb";
import { UserProgressState } from "@/lib/storage";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "MongoDB belum dikonfigurasi." }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database tidak tersedia." }, { status: 503 });
    }

    const doc = await db.collection("progress").findOne({ userId: user.id });
    if (!doc) {
      return NextResponse.json({ state: null });
    }

    return NextResponse.json({ state: doc.state as UserProgressState });
  } catch {
    return NextResponse.json({ error: "Gagal memuat progres dari MongoDB." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "MongoDB belum dikonfigurasi." }, { status: 503 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { state?: UserProgressState };
    if (!body.state) {
      return NextResponse.json({ error: "Data state kosong." }, { status: 400 });
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "Database tidak tersedia." }, { status: 503 });
    }

    await db.collection("progress").updateOne(
      { userId: user.id },
      {
        $set: {
          userId: user.id,
          state: body.state,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan progres ke MongoDB." }, { status: 500 });
  }
}
