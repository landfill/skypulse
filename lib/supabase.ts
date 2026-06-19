import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// kids 프로젝트의 skypulse 스키마만 바라보는 클라이언트
export const supabase = createClient(url, anonKey, {
  db: { schema: "skypulse" },
});
