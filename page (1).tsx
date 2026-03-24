# MatchAI 💕

AI-powered dating app that rates your face and matches you with people of similar beauty scores.

## Features
- 🤖 **AI Face Rating** — Upload your photo, Claude AI rates hair, eyes, nose, lips, skin, face structure
- 💫 **Smart Matching** — Get matched with people within ±2 of your rating
- 🃏 **Swipe Cards** — Tinder-style swipe left/right
- 💬 **Real-time Chat** — Instant messaging with your matches
- 🔒 **18+ Age Verification** — Built-in age check during signup

---

## Setup Guide (Step by Step)

### 1. Install Node.js
Download from https://nodejs.org (choose LTS version)

### 2. Create a Supabase project (free)
1. Go to https://supabase.com and sign up
2. Click "New Project" — choose any name and region
3. Go to **SQL Editor** and paste the entire contents of `supabase/schema.sql` — click Run
4. Go to **Project Settings → API** and copy:
   - Project URL
   - `anon` public key

### 3. Get Anthropic API key (free credits available)
1. Go to https://console.anthropic.com
2. Sign up and go to API Keys
3. Create a new key

### 4. Set up the project
```bash
# Clone / download this folder, then:
cd matchai

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Now open .env.local and fill in your Supabase URL, anon key, and Anthropic key

# Run the app
npm run dev
```

Open http://localhost:3000 in your browser 🎉

### 5. Deploy to Vercel (free)
1. Push this folder to GitHub
2. Go to https://vercel.com and import your repo
3. Add environment variables (same as .env.local) in Vercel dashboard
4. Deploy!

---

## File Structure

```
matchai/
├── app/
│   ├── page.tsx              ← Landing + auth (sign up / log in)
│   ├── onboarding/page.tsx   ← Upload photo + AI face rating
│   ├── discover/page.tsx     ← Swipe cards
│   ├── matches/page.tsx      ← Your matches list
│   ├── chat/[id]/page.tsx    ← Real-time chat
│   └── api/
│       └── rate-face/        ← Claude AI face rating endpoint
├── lib/
│   ├── supabase.ts           ← Supabase client
│   └── types.ts              ← TypeScript types
├── supabase/
│   └── schema.sql            ← Database tables + policies
└── middleware.ts             ← Auth route protection
```

---

## How It Works

1. User signs up (18+ verified)
2. Fills profile (name, age, bio)
3. Uploads photo → Claude AI analyzes face → gives score 1-10
4. User is matched with others who have similar scores (±2 range)
5. Swipe right to like, left to pass
6. Mutual like = Match! → Start chatting in real time

---

## Tech Stack (all free)
- **Next.js 14** — React framework
- **Supabase** — Auth, database, file storage, real-time
- **Anthropic Claude** — AI face rating (vision)
- **Vercel** — Free hosting

---

## Important Notes
- This app is for adults (18+) only
- Be kind — the AI gives encouraging ratings
- Swipe by dragging cards left/right, or use the buttons
