import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET() {
  const { data, error } = await supabase
    .from("radar_events")
    .insert({ event_type: "test", payload: { source: "app-api-test" } })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ ok: false, error: error.message, code: error.code }, { status: 500 });
  }

  return NextResponse.json({ ok: true, data });
}
