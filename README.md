# Reflct

**A journaling app where you write or speak your entries, tag your mood, and see how it changes over time.**

🔗 **Live demo:** https://journal-app-kappa-nine.vercel.app

> Based on the [journal app tutorial](https://github.com/piyush-eon/journal-app) by Piyush Agarwal (Roadside Coder). I extended it with AI voice journaling and deployed it to production.

## What I added

- **AI voice journaling.** Record in the browser, and Gemini turns the audio into text and adds it to your entry.
- **Production deployment on Vercel.** I fixed dependency conflicts, upgraded Next.js and pinned package versions that broke the build.
- **Smaller middleware.** I moved Arcjet out of the middleware to reduce the edge bundle size. Rate limiting still runs when users create entries and collections.
- **Bug fixes.** I repaired collection navigation and entry card date alignment.

## Features

- Rich text editor with draft saving
- Mood tagging, with a matching image from Pixabay
- Dashboard with a mood chart for the last 7, 15 or 30 days
- Collections to organise entries
- Search, plus filters for mood and date
- Daily writing prompt
- Sign-in with Clerk

## Tech stack

| Area | Tools |
|---|---|
| Frontend | Next.js 15, React 19, Tailwind CSS, shadcn/ui, Recharts |
| Backend | Next.js server actions, Prisma, PostgreSQL (Neon) |
| AI | Gemini API |
| Auth and rate limiting | Clerk, Arcjet |
| Deployment | Vercel |

## How voice journaling works

```mermaid
flowchart LR
  A[Record in browser] --> B[Send audio to the API route]
  B --> C[Gemini transcribes it]
  C --> D[Text is added to the editor]
  D --> E[User edits and publishes]
```

## Getting started

1. Clone the repo and install the packages:

   ```bash
   git clone https://github.com/Himanshi0665/journal-app.git
   cd journal-app
   npm install
   ```

2. Create a `.env` file:

   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

   DATABASE_URL=
   GEMINI_API_KEY=
   PIXABAY_API_KEY=
   ARCJET_KEY=
   ```

3. Create the database tables and start the app:

   ```bash
   npx prisma db push
   npm run dev
   ```

4. Open http://localhost:3000

## Credits

Original app and tutorial: [Piyush Agarwal (Roadside Coder)](https://github.com/piyush-eon/journal-app)

Extended and deployed by [Himanshi Sharma](https://github.com/Himanshi0665)
