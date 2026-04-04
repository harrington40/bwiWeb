# WhatApp Translator

A cross-platform real-time chat app that automatically translates messages between users in their own languages.

## Architecture

```
Mobile App (React Native + Expo)
    ↓  REST + Socket.IO
Backend (Node.js + Express + TypeScript)
    ↓  DeepSeek API (primary)   ↓  OpenAI API (fallback)
Supabase (Auth + PostgreSQL + Realtime)
```

**Security rule:** The mobile app never touches AI provider APIs directly. All translation happens on the backend so API keys stay server-side.

---

## Folder structure

```
whatApp-translator/
├── apps/
│   ├── backend/               # Node.js + Express API
│   │   └── src/
│   │       ├── config/        # env validation (Zod)
│   │       ├── db/            # Supabase service-role client
│   │       ├── middleware/    # auth, error handler
│   │       ├── realtime/      # Socket.IO initialisation
│   │       ├── routes/        # conversations, messages, users
│   │       ├── services/
│   │       │   ├── logger.ts
│   │       │   └── translation/
│   │       │       ├── deepseek.ts   # primary provider
│   │       │       ├── openai.ts     # fallback provider
│   │       │       └── index.ts      # router / fallback logic
│   │       └── index.ts       # Express app + HTTP server
│   └── mobile/                # React Native + Expo Router
│       ├── app/
│       │   ├── (auth)/        # sign-in, sign-up
│       │   ├── (tabs)/        # conversations list, settings
│       │   └── chat/[id].tsx  # chat screen
│       ├── components/        # MessageBubble, ConversationItem, LanguagePicker
│       ├── hooks/             # useAuth, useConversations, useMessages
│       ├── lib/               # supabase client, api client, socket client
│       ├── store/             # zustand auth store
│       └── types/             # shared TS types + language list
└── supabase/
    └── schema.sql             # tables, RLS policies, auth trigger
```

---

## Quick start

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Copy your project URL, anon key, service role key, and JWT secret.

### 2. Backend

```bash
cd apps/backend
cp .env.example .env          # fill in your keys
yarn install
yarn dev                      # starts on http://localhost:4000
```

Required `.env` values:

| Variable | Where to find it |
|---|---|
| `SUPABASE_URL` | Supabase project → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase project → Settings → API |
| `SUPABASE_JWT_SECRET` | Supabase project → Settings → API |
| `DEEPSEEK_API_KEY` | [platform.deepseek.com](https://platform.deepseek.com) |
| `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com) |

### 3. Mobile

```bash
cd apps/mobile
cp .env.example .env          # fill in Supabase public keys + backend URL
yarn install
yarn start                    # opens Expo Dev Tools
```

Scan the QR code with **Expo Go** on Android or iPhone.

---

## Message flow

```
User A types message
  → App sends POST /api/messages to backend
  → Backend saves original (status: "sent")
  → Backend responds 202 immediately (optimistic bubble shown)
  → Backend calls DeepSeek
      ✓ success → save translation, emit "message:translated" via Socket.IO
      ✗ fail    → fall back to OpenAI
          ✓ success → save translation with provider="openai"
          ✗ fail    → mark status="translation_failed", emit "message:failed"
User B receives translated message via Socket.IO
  → "Show original" toggle available
```

---

## Translation providers

| Provider | Role | Model |
|---|---|---|
| DeepSeek | Primary | `deepseek-chat` |
| OpenAI | Fallback | `gpt-4o-mini` |

Switching providers is a one-line change in `apps/backend/src/config/env.ts`. The translation service layer (`services/translation/`) is fully provider-agnostic.

---

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/users/me` | Current user profile |
| PATCH | `/api/users/me` | Update profile / language |
| GET | `/api/users/search?email=` | Search contacts |
| GET | `/api/conversations` | List conversations |
| POST | `/api/conversations` | Create conversation |
| GET | `/api/conversations/:id` | Get single conversation |
| GET | `/api/messages?conversationId=` | List messages |
| POST | `/api/messages` | Send + translate message |
| POST | `/api/messages/:id/retry` | Retry failed translation |

All endpoints require `Authorization: Bearer <supabase_access_token>`.

---

## Socket.IO events

| Event | Direction | Payload |
|---|---|---|
| `join:conversation` | client → server | `conversationId` |
| `leave:conversation` | client → server | `conversationId` |
| `message:translated` | server → client | `{ messageId, translatedText, provider, status }` |
| `message:failed` | server → client | `{ messageId }` |

---

## Phase roadmap

| Phase | Features |
|---|---|
| **1 – MVP** | Auth, conversations, send & receive translated messages |
| **2 – UX** | Show original toggle, retry button, delivery states, typing indicator |
| **3 – Advanced** | Auto language detection, speech-to-text, voice messages, admin metrics |
