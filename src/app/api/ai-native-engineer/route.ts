import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

const filename = "The-five-levels-of-an-AI-native-engineer.pdf";
const guide = "https://www.oleg.ae/ai-native-engineer/" + filename;
const subject = "Your PDF from Quala | The five levels of an AI-native engineer";
const tip = "Start on page 2. Find the row that sounds like your team, then open that level to see what to try next.";
const reason = "You requested this guide from Quala on oleg.ae. Boldane sent this one email to deliver it.";
const text = [
  "Here’s your copy of The five levels of an AI-native engineer by Anastasia Koroleva, founder of Quala.",
  "The PDF is attached. You can also read it here: " + guide, tip, reason,
].join("\n\n");
const html = `<div style="max-width:520px;margin:0 auto;padding:28px 22px;background:#f8f8f1;color:#123f34;font:16px/1.55 Arial,sans-serif">
  <b style="font-size:22px">quala</b>
  <h1 style="font:normal 34px/1.12 Georgia,serif;margin:26px 0 16px">The five levels of an <em>AI-native engineer</em></h1>
  <p>Your PDF by Anastasia Koroleva, founder of Quala, is attached.</p>
  <p style="margin:24px 0"><a style="display:inline-block;background:#103f34;color:white;padding:12px 22px;border-radius:10px;text-decoration:none" href="${guide}">Open the PDF</a></p>
  <p>${tip}</p>
  <p style="border-top:1px solid #cad6ca;padding-top:18px;margin-top:28px;font-size:13px;color:#485e54">${reason}</p>
</div>`;

function reply(status: number) {
  return Response.json({ok: status === 200}, {status, headers: {"Cache-Control":"no-store"}});
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return reply(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return reply(415);
  if (Number(req.headers.get("content-length")) > 1024) return reply(413);
  const body = await req.json().catch(() => null);
  if (body?.website) return reply(200);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const valid = /^[a-z0-9_+%-]+(\.[a-z0-9_+%-]+)*@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;
  if (email.length > 254 || email.indexOf("@") > 64 || !valid.test(email)) return reply(400);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const sendKey = process.env.QUALA_RESEND_KEY;
  if (!url || !key || !sendKey) return reply(503);

  const digest = createHmac("sha256",sendKey).update(email).digest("hex");
  if (!checkRateLimit(getClientIp(req),{bucket:"native-guide",limit:20}).allowed ||
      !checkRateLimit(digest,{bucket:"native-recipient",limit:6}).allowed) return reply(429);
  // Concurrent requests share one private record and one provider idempotency key.
  const now = new Date();
  const id = Math.floor(now.getTime()/900000) + "-" + digest;
  const file = now.toISOString().slice(0,10) + "/ai-native-" + id + ".json";
  const src = typeof body.src === "string" && /^[a-z0-9_-]{1,24}$/i.test(body.src) ? body.src : "direct";
  const record = {email, step:"email", at:now.toISOString(), src:"ai-native-"+src};
  const bucket = createClient(url,key,{auth:{persistSession:false}}).storage.from("vibe-coder-filter-leads");
  const options = {contentType:"application/json"};
  try {
    const pdf = await readFile(path.join(process.cwd(),"public/ai-native-engineer/The-five-levels-of-an-AI-native-engineer.pdf"));
    const saved = await bucket.upload(file,JSON.stringify({...record,status:"pending"}),options);
    if (saved.error) {
      const existing = await bucket.download(file);
      if (!existing.data) return reply(503);
      const previous = JSON.parse(await existing.data.text());
      if (previous.status === "accepted") return reply(200);
      record.at = previous.at;
      record.src = previous.src;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method:"POST",
      headers:{Authorization:"Bearer "+sendKey,"Content-Type":"application/json","Idempotency-Key":"quala-ai-native/"+id},
      signal:AbortSignal.timeout(12500),
      body:JSON.stringify({
        from:"Boldane <oleg@boldane.com>",to:[email],subject,html,text,
        attachments:[{filename,content:pdf.toString("base64")}],
        tags:[{name:"resource",value:"quala_ai_native"}]
      })
    });
    const messageId = res.ok ? (await res.json()).id : null;
    // A concurrent send can return 409. Never overwrite its success.
    if (!messageId) {
      console.error("Quala guide submission failed",res.status);
      return reply(502);
    }
    const updated = await bucket.update(file,JSON.stringify({...record,status:"accepted",messageId}),options);
    if(updated.error) console.error("Quala guide status update failed");
    return reply(200);
  } catch {
    console.error("Quala guide delivery unavailable");
    return reply(503);
  }
}
