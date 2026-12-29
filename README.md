# معلّمي DZ — MVP

Arabic RTL AI tutor prototype with a touch-enabled drawing board.

Supabase project: `edyyyglhzkuoiiwhusxw` (Français Kids DZ). Function `ai-tutor` is deployed with JWT verification enabled.

Set `AI_API_KEY` in Supabase Edge Function Secrets. Optional secrets: `AI_MODEL` (default `gpt-4o-mini`) and `AI_BASE_URL` (default OpenAI-compatible API URL). Do not store provider API keys in frontend or GitHub.

The AI tutor can be inaccurate and is not certified to match the official Algerian curriculum. Before a public launch, add curriculum source retrieval, usage limits, guardian/student auth, content safety and progress tracking.


## School levels

The shared grade code used by the database and student-facing pages is:

- `0`: Preparatory
- `1–5`: Primary years 1–5
- `6–9`: Middle years 1–4
- `10–12`: Secondary years 1–3

Database grade checks and the admin student-creation function accept values from 0 through 12. This is structural support only: the current curriculum data is populated for preparatory and primary levels; middle and secondary subjects, units, lessons and assessments must be imported from verified Ministry sources and reviewed before publication.

For the 2026–2027 school year, do not assume secondary branch schedules or subject coefficients from older documents. Check the latest Ministry decisions before encoding them.
