import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" } });
  if (req.method !== "POST") return json({ error: "استخدم POST فقط." }, 405);

  const apiKey = Deno.env.get("AI_API_KEY");
  const model = Deno.env.get("AI_MODEL") || "gpt-4o-mini";
  const baseUrl = (Deno.env.get("AI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  if (!apiKey) return json({ error: "لم تُضبط AI_API_KEY في أسرار Supabase بعد." }, 503);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "صيغة الطلب غير صحيحة." }, 400); }
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question || question.length > 3500) return json({ error: "اكتب سؤالًا واضحًا لا يتجاوز 3500 حرف." }, 400);
  const level = typeof body.level === "string" ? body.level.slice(0, 100) : "غير محدد";
  const subject = typeof body.subject === "string" ? body.subject.slice(0, 100) : "غير محددة";

  const system = `أنت معلّم تربوي جزائري صبور ضمن معلّمي DZ.
المستوى: ${level}. المادة: ${subject}.
اشرح بالعربية المبسطة ويمكن تقريب الفكرة بالدارجة الجزائرية عند الحاجة.
راعِ العمر والمستوى، واشرح خطوة بخطوة بمثال واضح. في المسائل، علّم طريقة الحل ولا تكتف بالنتيجة؛ شجّع التلميذ على تجربة خطوة ثم صحح بلطف. لا تدّع مطابقة المنهاج الرسمي إذا لم تتوفر لديك وثيقة الدرس. اجعل الإجابة منظمة وقصيرة ومفيدة.`;
  const history = Array.isArray(body.history) ? body.history.slice(-6).filter((m) => m && ["user","assistant"].includes(m.role) && typeof m.content === "string").map((m) => ({ role: m.role, content: m.content.slice(0, 1800) })) : [];
  try {
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages: [{ role: "system", content: system }, ...history, { role: "user", content: question }], temperature: 0.45, max_tokens: 850 }),
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("AI provider returned", upstream.status);
      return json({ error: "تعذر الرد من خدمة الذكاء الاصطناعي. راجع إعدادات النموذج والمفتاح." }, 502);
    }
    const answer = data?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer) return json({ error: "وصل رد فارغ، حاول مرة أخرى." }, 502);
    return json({ answer });
  } catch (e) {
    console.error("ai-tutor request failed", e);
    return json({ error: "تعذر الاتصال بالخدمة حاليًا." }, 500);
  }
});