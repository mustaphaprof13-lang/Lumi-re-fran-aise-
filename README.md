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

Database grade checks and the admin student-creation function accept values from 0 through 12. The database contains preparatory and primary subject catalogs, plus a 14-subject-per-grade middle-school catalog for grades 6–9. The middle-school catalog is only a subject index: no middle-school units, lessons, activities or assessments have been imported or published yet. Informatics and Amazigh are marked as non-generalized/optional in that index, following the Ministry's 2016 curriculum framework; confirm local applicability before assigning learners.

For 2026–2027, the Ministry stated that the general organization of middle school remains in place while English teaching is reinforced. Secondary subject mapping must remain separate from simple grade mapping: verify the current branch/trunk structure and latest decisions before adding subjects or branch-specific content. Do not rely on the cancelled July 2026 secondary timetable/coefficient decision.


## Official curriculum references

- Ministry of National Education, 2016 general curriculum framework for middle school: https://education.gov.dz/wp-content/uploads/2016/09/Cadre-g%C3%A9n%C3%A9ral-des-prog-Moyen.pdf
- Ministry of National Education, 30 July 2026 back-to-school 2026–2027 briefing: https://www.education.gov.dz/2026/07/30/وزير-التربية-الوطنية-ينشّط-ندوة-صحفية-يقدّم-فيها-توضيحات-حول-الترتيبات-البيداغوجية-الجديدة-الخاصة-بالدخول-المدرسي-2026-2027/
- Ministry of National Education, Decision No. 36 of 9 September 2026 cancelling Decision No. 20 on secondary timetables and coefficients: https://www.education.gov.dz/2026/09/10/قرار-رقم-36-مؤرخ-في-27-ربيع-الأول-عام-1448-الموافق-9-سبتمبر-سنة-2026-يتضمن-إلغاء-القرار-رقم-20-المؤرخ-في-13-صفر-عام-1448-الموافق-28-جويلية-سنة-2026-المتضمن-المواقيت-والمعاملات-لمرحلة-التعليم-الثانوي-العام-والتكنولوجي/
