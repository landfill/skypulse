import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// kids 프로젝트의 skypulse 스키마만 바라보는 클라이언트
export const supabase = createClient(url, publishableKey, {
  db: { schema: "skypulse" },
});
