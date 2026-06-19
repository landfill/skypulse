import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function POST() {
  // 보안 조치: 개발 환경에서만 테스트 라우트 허용
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ ok: false, error: "Forbidden in production" }, { status: 403 });
  }

  const { data, error } = await supabase
    .from("radar_events")
    .insert({ event_type: "test", payload: { source: "app-api-test" } })
    .select()
    .single();

  if (error) {
    // 보안 조치: DB 에러를 클라이언트에 직접 노출하지 않음
    console.error("Supabase insert error:", error);
    return NextResponse.json({ ok: false, error: "Internal Server Error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, data });
}
