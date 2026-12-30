import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const candidate = searchParams.get("next") ?? "/";
  const nextPath =
    candidate.startsWith("/") && !candidate.startsWith("//") && !candidate.includes("\\")
      ? candidate
      : "/";

  if (code) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        const trustedOrigin = process.env.NEXT_PUBLIC_SITE_URL || origin;
        return NextResponse.redirect(new URL(nextPath, trustedOrigin));
      }
    }
  }

  return NextResponse.redirect(new URL("/auth?error=callback", origin));
}
