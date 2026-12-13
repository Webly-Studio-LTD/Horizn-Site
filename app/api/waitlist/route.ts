import { NextRequest } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let payload: { email?: unknown; source?: unknown };
  try {
    payload = await req.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const source = typeof payload.source === "string" ? payload.source : "website";

  if (!email || !EMAIL_RE.test(email) || email.length > 320) {
    return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json(
      { message: "Waitlist is temporarily unavailable. Try again shortly." },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("waitlist").insert({ email, source });

  if (error?.code === "23505") {
    return Response.json({ message: "You're already on the list!", duplicate: true }, { status: 200 });
  }

  if (error) {
    console.error("waitlist insert error", error);
    return Response.json({ message: "Something went wrong. Try again." }, { status: 500 });
  }

  return Response.json({ message: "You're on the list! We'll be in touch." }, { status: 200 });
}

export async function GET() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return Response.json({ count: 0 }, { status: 200 });
  }
  const { count } = await supabase
    .from("waitlist")
    .select("*", { count: "exact", head: true });
  return Response.json({ count: count ?? 0 }, { status: 200 });
}
