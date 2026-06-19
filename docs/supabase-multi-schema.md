# Supabase 단일 인스턴스 다중 프로젝트 스키마 분리 운영 가이드

단일 Supabase 프로젝트의 PostgreSQL 인스턴스에 **Git 프로젝트별 스키마를 분리**하여 독립적으로 운영하는 방법을 설명한다.

---

## 운영 프로젝트

| 프로젝트명 | 리전 | URL |
|-----------|------|-----|
| PSL_Project | AWS ap-southeast-1 (싱가포르) | https://tujlbxzioeogyittcnbl.supabase.co |
| PSL2_project | AWS ap-northeast-1 (도쿄) | https://scvgpyptlrtnjbweofte.supabase.co |

Git 프로젝트를 어느 Supabase 인스턴스에 연결할지는 관리자가 결정하여 개발자에게 전달한다.

---

## 개념

```
PSL_Project (또는 PSL2_project)
└── PostgreSQL
    ├── public              ← 기본 스키마
    ├── skypulse            ← skypulse Git 프로젝트 전용
    ├── tour_editor_lite    ← tour-editor-lite Git 프로젝트 전용
    └── another-app         ← 그 외 Git 프로젝트 전용 (예시)
```

- URL과 publishable key는 같은 인스턴스에 연결된 프로젝트끼리 **동일**하게 사용
- 스키마 이름만 프로젝트별로 다르게 설정
- 스키마 간 테이블명 충돌 없음, RLS 정책도 독립

---

## 공통 환경변수

### Pro 플랜 (운영 기준)

Pro 플랜은 JWT 방식 anon key 대신 **publishable key**를 발급한다.  
대시보드 **Connect to your project** 화면의 `.env.local` 탭에서 확인할 수 있다.

**PSL_Project (ap-southeast-1)**
```env
NEXT_PUBLIC_SUPABASE_URL=https://tujlbxzioeogyittcnbl.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_5...
```

**PSL2_project (ap-northeast-1)**
```env
NEXT_PUBLIC_SUPABASE_URL=https://scvgpyptlrtnjbweofte.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_h...
```

### Free 플랜 (참고)

Free 플랜은 JWT 형식의 anon key를 사용한다.

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 두 키의 차이

| | publishable key (Pro) | anon key (Free·레거시) |
|---|---|---|
| **포맷** | `sb_publishable_...` | `eyJhbGci...` (JWT) |
| **독립 rotate** | ✅ 단독 교체 가능 | ❌ JWT secret 변경 시 전체 영향 |
| **클라이언트 노출** | 안전 (설계상 공개용) | 안전 (RLS로 제어) |
| **PostgREST 동작** | 동일 | 동일 |

역할과 동작 방식은 완전히 동일하다. publishable key가 보안상 더 유연한 신형 방식이다.

> **공통 주의사항:** 두 키 모두 클라이언트에 노출되므로 **RLS 정책으로 반드시 접근을 제어**해야 한다.  
> `service_role` key는 어떤 경우에도 `NEXT_PUBLIC_` 접두사로 노출하지 않는다.

---

## 관리자 업무 — 스키마 및 테이블 준비

개발자로부터 스키마 생성 요청을 받으면 아래 절차를 수행한다.

### 1단계 — 스키마 생성 (마이그레이션)

Supabase 대시보드 > **SQL Editor**에서 실행하거나, MCP/CLI로 마이그레이션을 적용한다.  
`[프로젝트명]`을 실제 스키마 이름으로 교체한다.

```sql
-- 스키마 생성
CREATE SCHEMA IF NOT EXISTS [프로젝트명];

-- PostgREST 롤에 스키마 입장권 부여
GRANT USAGE ON SCHEMA [프로젝트명] TO anon, authenticated;

-- 이후 생성되는 모든 테이블에 자동으로 CRUD 권한 부여
ALTER DEFAULT PRIVILEGES IN SCHEMA [프로젝트명]
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO anon, authenticated;

-- 자동 증가 ID(시퀀스) 사용 권한 부여
ALTER DEFAULT PRIVILEGES IN SCHEMA [프로젝트명]
  GRANT USAGE, SELECT ON SEQUENCES TO anon, authenticated;
```

### 2단계 — Exposed schemas 등록

Supabase 대시보드에서 스키마를 PostgREST에 노출한다.

```
Integrations → Data API → Settings 탭
→ Exposed schemas → [프로젝트명] 체크 → Save
```

> **이 설정을 하지 않으면** supabase-js에서 `db.schema` 옵션을 설정해도  
> `"The schema must be one of the following: public, graphql_public"` 에러가 발생한다.

### 3단계 — 테이블 생성

요청자가 전달한 테이블 구조를 생성한다. 개인정보 등 민감 데이터가 포함된 경우 RLS 정책도 함께 설정한다.

```sql
-- 예시 테이블
CREATE TABLE IF NOT EXISTS [프로젝트명].my_table (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  data        jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- 민감 데이터가 있는 경우 RLS 활성화
ALTER TABLE [프로젝트명].my_table ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_read" ON [프로젝트명].my_table
  FOR SELECT TO anon USING (true);

CREATE POLICY "anon_insert" ON [프로젝트명].my_table
  FOR INSERT TO anon WITH CHECK (true);
```

완료 후 개발자에게 아래 정보를 전달한다.

```
스키마명: [프로젝트명]
NEXT_PUBLIC_SUPABASE_URL: https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: sb_publishable_...
```

---

## 개발자 업무 — 클라이언트 설정

관리자로부터 스키마명, URL, publishable key를 받은 후 각자의 코드베이스에서 진행한다.

### 4단계 — 환경변수 설정

`.env.local`에 관리자로부터 전달받은 값을 추가한다.

**Pro 플랜 (운영 기준)**
```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

**Free 플랜 (참고)**
```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

환경변수 설정 이후 Supabase 연동 방식은 프로젝트의 기술 스택에 따라 각자 선택하여 진행한다.  
(`@supabase/supabase-js`, `@supabase/ssr`, REST 직접 호출, GraphQL, Postgres 직접 연결 등)

---

### supabase-js 연동 예시

가장 일반적인 `@supabase/supabase-js` 방식의 예시다.

```bash
npm install @supabase/supabase-js
```

**Pro 플랜 (운영 기준)**

```ts
// lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(url, key, {
  db: { schema: "[프로젝트명]" },  // ← 관리자가 생성한 스키마명으로 고정
});
```

**Free 플랜 (참고)**

```ts
// lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(url, key, {
  db: { schema: "[프로젝트명]" },
});
```

이후 코드에서는 스키마 prefix 없이 테이블명만 사용한다.

```ts
const { data } = await supabase.from("my_table").select("*");
```

---

## 설정 항목 역할 요약

| 설정 | 위치 | 역할 | 빠지면? |
|------|------|------|---------|
| `GRANT USAGE ON SCHEMA` | PostgreSQL | DB 레벨 스키마 접근 허용 | `permission denied for schema` |
| **Exposed schemas** 체크 | 대시보드 | PostgREST가 해당 스키마 요청 수락 | `PGRST106` 에러 |
| `RLS 정책 (SELECT/INSERT)` | PostgreSQL | 행 단위 읽기·쓰기 제어 | `42501` RLS violation 에러 |
| `ALTER DEFAULT PRIVILEGES` | PostgreSQL | 신규 테이블에 자동 GRANT | 테이블마다 수동 GRANT 필요 |

### Exposed tables (참고)

대시보드의 **Exposed tables** 항목은 테이블별 `GRANT`를 UI로 관리하는 편의 도구다.  
위 절차대로 `ALTER DEFAULT PRIVILEGES`를 SQL로 적용했다면 별도 체크 없이도 동작한다.  
대시보드에서 주황색 경고(⚠️)로 표시되는 것은 "대시보드가 이 권한을 관리하지 않는 상태"를 의미하며 기능 오류가 아니다.

---

## 접근 경로 차이

```
관리자 (MCP / SQL Editor / service_role)
  → PostgreSQL 직접 접속
  → Exposed schemas, RLS 모두 무시

앱 코드 (supabase-js + publishable key 또는 anon key)
  → PostgREST HTTP 서버 경유
  → Exposed schemas + RLS 모두 적용됨
```

SQL Editor에서 테스트가 성공했더라도 앱 코드에서 실패할 수 있는 이유다.

---

## 참고: 현재 스키마 현황

### PSL_Project (ap-southeast-1, tujlbxzioeogyittcnbl)

| 스키마 | Git 프로젝트 | 비고 |
|--------|-------------|------|
| `public` | — | 기본 스키마 |

### PSL2_project (ap-northeast-1, scvgpyptlrtnjbweofte)

| 스키마 | Git 프로젝트 | 비고 |
|--------|-------------|------|
| `public` | — | 기본 스키마 |

> 스키마가 추가될 때마다 위 표를 업데이트한다.
