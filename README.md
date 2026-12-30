# معلّمي DZ — MVP

Arabic RTL AI tutor prototype with a touch-enabled drawing board.

## Backend status — action required before live use

The frontend in this repository still references Supabase project `edyyyglhzkuoiiwhusxw`. This is the legacy **ابتدائي Kids DZ (Français Kids DZ)** project, not a verified, dedicated active backend for معلّمي DZ. It is paused/inactive. Do not treat database, authentication, guardian, admin, enrollment, or AI-tutor features as live or production-ready while this reference remains in place.

No database migrations, Edge Function deployments, or live backend checks should be attempted against that paused project. Before enabling backend features, provision or identify the correct dedicated معلّمي DZ Supabase project, update every frontend and function configuration reference, then apply and test the schema, RLS policies, secrets, and Edge Functions there. Never place a service-role key or provider API key in frontend code or GitHub.

The repository keeps the AI tutor source at `supabase/functions/ai-tutor/index.ts`; its source is not proof that the function is currently deployed or reachable. Configure `AI_API_KEY` only as a Supabase Edge Function secret after the correct backend is ready. Optional secrets: `AI_MODEL` (default `gpt-4o-mini`) and `AI_BASE_URL` (default OpenAI-compatible API URL).

The AI tutor can be inaccurate and is not certified to match the official Algerian curriculum.



## AI tutor endpoint security — not production-ready

The current AI tutor Edge Function is invoked from public browser pages with a publishable API key. That key is intended to be public and is not an authentication credential. The function currently has no per-user authentication, durable rate limit, quota enforcement, or abuse monitoring. Its wildcard CORS setting is not an access-control boundary: non-browser clients can call the endpoint directly. Consequently, an exposed endpoint could consume the configured AI provider quota. Do not enable this endpoint for public production use until it has server-side caller authorization appropriate to the product, durable rate limiting and per-account usage quotas, request-size controls, and monitoring/alerts. Keep AI_API_KEY only in Edge Function secrets; never put it in HTML or GitHub.

The current frontend sends the publishable key in apikey, which is the correct header for a publishable key. Do not move that key into Authorization: Bearer. Supabase documents that publishable keys are not JWTs and that the verify_jwt compatibility check does not authenticate a caller who sends only an API key; authorization must be enforced separately. See [Supabase Authorization headers](https://supabase.com/docs/guides/functions/auth-headers) and [Securing Edge Functions](https://supabase.com/docs/guides/functions/auth).

## Exercise answer-key security — not production-ready

The current `exercises.html` client requests the full `learning_activities.content` field and extracts answer fields such as `correct_answer`, `correctAnswer`, `answer_key`, `correct`, or `solution` in the browser. Any answer key included in that response can therefore be inspected by a learner through browser developer tools or network traffic; hiding the answer in the interface does not protect it. Do not use this client-side grading flow for high-stakes or live assessments. Before launch, move answer-key storage and grading to a server-side Supabase Edge Function, return only the correctness result and approved feedback, and ensure public RLS/API responses never expose answer keys. This change must be tested against the correct active معلّمي DZ backend before deployment.
 Before a public launch, add curriculum source retrieval, usage limits, guardian/student auth, content safety and progress tracking.


## School levels

The shared grade code used by the database and student-facing pages is:

- `0`: Preparatory
- `1–5`: Primary years 1–5
- `6–9`: Middle years 1–4
- `10–12`: Secondary years 1–3

Database grade checks and the admin student-creation function accept values from 0 through 12. The database contains verified preparatory and primary catalogs. A preliminary 14-subject-per-grade middle-school index (grades 6–9) is retained as draft data only: all 56 entries are inactive and hidden from public users until checked against current official subject lists. No middle-school units, lessons, activities or assessments have been imported or published.

Secondary education is modeled separately from grade numbers. The `education_tracks` table supports common cores, streams and specialties, source references, review status and parent pathways. `subject_track_links` maps subjects to tracks. Students, courses, curriculum units, learning skills and assessments can carry a `track_id`; composite foreign keys prevent assigning a track from a different grade, and track-specific content must be linked to a subject assigned to that track. A null course or unit track means shared content for all pathways in that grade. Guardian enrollment policies enforce track compatibility. No secondary track or subject records have been seeded: they must be entered from verified sources and approved before becoming public. The AI tutor now parses preparatory, primary, middle and secondary grade labels; its curriculum retrieval uses only active, approved subjects and published, approved lessons. For secondary grades it retrieves shared courses only until a valid approved pathway is selected, then permits shared plus matching pathway courses.


## Official curriculum references

- Ministry of National Education, 2016 general curriculum framework for middle school: https://education.gov.dz/wp-content/uploads/2016/09/Cadre-g%C3%A9n%C3%A9ral-des-prog-Moyen.pdf
- Ministry of National Education, 30 July 2026 back-to-school 2026–2027 briefing: https://www.education.gov.dz/2026/07/30/وزير-التربية-الوطنية-ينشّط-ندوة-صحفية-يقدّم-فيها-توضيحات-حول-الترتيبات-البيداغوجية-الجديدة-الخاصة-بالدخول-المدرسي-2026-2027/
- Ministry of National Education, Decision No. 36 of 9 September 2026 cancelling Decision No. 20 on secondary timetables and coefficients: https://www.education.gov.dz/2026/09/10/قرار-رقم-36-مؤرخ-في-27-ربيع-الأول-عام-1448-الموافق-9-سبتمبر-سنة-2026-يتضمن-إلغاء-القرار-رقم-20-المؤرخ-في-13-صفر-عام-1448-الموافق-28-جويلية-سنة-2026-المتضمن-المواقيت-والمعاملات-لمرحلة-التعليم-الثانوي-العام-والتكنولوجي/


## Pathway catalog audit — 29 December 2026

The Ministry's official 30 July 2026 briefing confirms that common-core organization continues in 2026–2027 and describes the secondary-school restructuring, including changes to the distribution of some subjects and the introduction of computer science in the third-year mathematics and engineering streams. The briefing is not, by itself, a complete subject-by-stream catalogue with the exact official names and requirements. Therefore, this repository deliberately does not seed guessed stream or subject records.

Decision No. 36 dated 9 September 2026 officially cancels Decision No. 20 dated 28 July 2026 on secondary timetables and coefficients. Do not use the cancelled Decision No. 20 as a source for the live catalogue. Enter each pathway and subject from an official ministry circular, programme, or published legal instrument, retain the exact source URL, and keep it in draft until checked.

The official 2016 middle-school curriculum framework is retained as a foundational reference, but it does not by itself validate every current 2026–2027 subject label, schedule, or coefficient. The 56 provisional middle-school subject rows remain inactive drafts and must be reconciled against current official ministry documents before activation.

Student-facing subject selectors now follow pathway mappings: unmapped subjects are treated as shared; a subject mapped to one or more pathways is shown only when the selected pathway has a matching link. With no pathway selected in secondary grades, only shared subjects are shown. The mapping endpoint's public RLS policy requires both the pathway and subject to be active and approved.

A syntax regression was found and corrected in the progress and lesson-flow pages: their secondary-grade pathway checks now read the selected grade from the page control rather than an undefined variable.

## Secondary pathway administration

The administrator-only workflow is available at `admin-pathways.html`. It creates track and subject records as hidden drafts, requires source title and URL before approval, and supports linking a subject to a track. The student-management screen lists only approved active tracks for grades 10–12. Guardians see only published courses compatible with the student's assigned track.

## Official curriculum and legal references

- Algerian Education Orientation Law No. 08-04, Article 55: secondary general and technological education is organized in streams and may use common cores in year one and streams from year two: https://www.algerialawlibrary.com/laws/القانون-التوجيهي-للتربيه-الوطنيه-القانون-08-04-127
- APS report of the Ministry's 2026 pedagogical arrangements, including continued use of common cores: https://www.aps.dz/algerie/education-et-technologie/ms7szdaf-وزير-التربية-يستعرض-أهم-ما-تضمنته-الترتيبات-البيداغوجية-الجديدة
- Decision No. 36 dated 9 September 2026 cancelling Decision No. 20 dated 28 July 2026 and retaining Decision No. 186 dated 23 March 2006: https://www.echoroukonline.com/رسميا-إلغاء-قرار-28-جويلية-الخاص-بالمواقيت-والمعاملات-في-التعليم-الثانوي
