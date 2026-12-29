# معلّمي DZ — AI Tutor MVP
This repository hosts the first mobile-friendly Arabic RTL prototype.

## Current connected infrastructure
- Supabase project: Français Kids DZ (`edyyyglhzkuoiiwhusxw`)
- Existing learning schema has subjects, courses, units, lessons, assessments and learner progress tables. Existing data was inspected and left unchanged.
- `index.html` calls Supabase Edge Function `ai-tutor`.
- AI provider key is kept server-side in Supabase Function Secrets, never in this file.

## Activate AI responses
In Supabase Dashboard > Edge Functions > Secrets, add:
- `AI_API_KEY` (provider API key; keep private)
- `AI_MODEL` (optional, default `gpt-4o-mini`)
- `AI_BASE_URL` (optional, default OpenAI-compatible API base `https://api.openai.com/v1`)

The Edge Function is deployed separately and returns a clear error until `AI_API_KEY` is configured. Provider usage may cost money. Add quota/rate limiting before public commercial launch.

## Roadmap
1. Add verified curriculum lesson lookup before tutor prompt construction.
2. Authentication and guardian/student profiles, with strict Row Level Security.
3. Save chats, activity scores and progress.
4. Interactive board content and lesson-linked exercises.
5. Teacher virtual rooms, live quizzes, homework and attendance.
6. Monetization/payment flows after pilot and safety testing.

The current AI answers are generative and may be inaccurate; they are not certified as an exact match to Algerian official curriculum.
