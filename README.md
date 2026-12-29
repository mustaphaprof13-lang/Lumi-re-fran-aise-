# معلّمي DZ — MVP

Arabic RTL AI tutor prototype with a touch-enabled drawing board.

Supabase project: `edyyyglhzkuoiiwhusxw` (Français Kids DZ). Function `ai-tutor` is deployed with JWT verification enabled.

The source of the deployed tutor function is maintained at `supabase/functions/ai-tutor/index.ts`. The repository source has been synchronized with the currently deployed curriculum-aware function and now includes child privacy and prompt-injection guardrails; these prompt changes are staged but not deployed yet. The Supabase project is currently paused, so deployment and live database checks must wait until the project can be restored.

Set `AI_API_KEY` in Supabase Edge Function Secrets. Optional secrets: `AI_MODEL` (default `gpt-4o-mini`) and `AI_BASE_URL` (default OpenAI-compatible API URL). Do not store provider API keys in frontend or GitHub.

The AI tutor can be inaccurate and is not certified to match the official Algerian curriculum. Before a public launch, add curriculum source retrieval, usage limits, guardian/student auth, content safety and progress tracking.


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
