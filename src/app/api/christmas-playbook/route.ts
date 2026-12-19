import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

// Same capture and delivery as /api/ai-native-engineer: the lead goes into the
// private vibe-coder-filter-leads bucket, the PDF goes out through Resend.
export const runtime = "nodejs";
export const maxDuration = 30;

const filename = "AI-Christmas-Film-Playbook.pdf";
const subject = "Your AI Christmas film playbook";
const lines = [
  "The playbook is attached.",
  "I'd start with page 3, the quiz. It does most of the selling.",
];
const reason = "You asked for this PDF at oleg.ae/christmas-playbook.";
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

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
  const name = typeof body?.name === "string" ? body.name.trim().normalize("NFC") : "";
  if (!name || name.length > 80 || !/\p{L}/u.test(name) || /[<>\p{Cc}]/u.test(name)) return reply(400);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const valid = /^[a-z0-9_+%-]+(\.[a-z0-9_+%-]+)*@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;
  if (email.length > 254 || email.indexOf("@") > 64 || !valid.test(email)) return reply(400);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const sendKey = process.env.QUALA_RESEND_KEY;
  if (!url || !key || !sendKey) return reply(503);

  const digest = createHmac("sha256",sendKey).update(email).digest("hex");
  if (!checkRateLimit(getClientIp(req),{bucket:"christmas-playbook",limit:20}).allowed ||
      !checkRateLimit(digest,{bucket:"christmas-playbook-recipient",limit:6}).allowed) return reply(429);
  // Concurrent requests share one private record and one provider idempotency key.
  const now = new Date();
  const id = Math.floor(now.getTime()/900000) + "-" + digest;
  const file = now.toISOString().slice(0,10) + "/christmas-playbook-" + id + ".json";
  const src = typeof body.src === "string" && /^[a-z0-9_-]{1,24}$/i.test(body.src) ? body.src : "direct";
  const record = {email, name, step:"email", at:now.toISOString(), src:"christmas-playbook-"+src};
  const greeting = "Hey " + name.split(/\s+/)[0] + ",";
  const text = [greeting, ...lines, "Oleg", reason].join("\n\n");
  const html = '<div style="font:16px/1.55 Arial,sans-serif;max-width:540px"><p>' + escape(greeting) + "</p>" +
    lines.map((l) => "<p>" + escape(l) + "</p>").join("") + "<p>Oleg</p><small>" + reason + "</small></div>";
  try {
    // A missing PDF throws here, before anything is stored or sent, and answers 503.
    const pdf = await readFile(path.join(process.cwd(),"public/christmas-playbook/AI-Christmas-Film-Playbook.pdf"));
    const bucket = createClient(url,key,{auth:{persistSession:false}}).storage.from("vibe-coder-filter-leads");
    const options = {contentType:"application/json"};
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
      headers:{Authorization:"Bearer "+sendKey,"Content-Type":"application/json","Idempotency-Key":"christmas-playbook/"+id},
      signal:AbortSignal.timeout(12500),
      body:JSON.stringify({
        from:"Oleg Melnikov <oleg@boldane.com>",to:[email],subject,html,text,
        attachments:[{filename,content:pdf.toString("base64")}],
        tags:[{name:"resource",value:"christmas_playbook"}]
      })
    });
    const messageId = res.ok ? (await res.json()).id : null;
    // A concurrent send can return 409. Never overwrite its success.
    if (!messageId) {
      console.error("Christmas playbook submission failed",res.status);
      return reply(502);
    }
    const updated = await bucket.update(file,JSON.stringify({...record,status:"accepted",messageId}),options);
    if(updated.error) console.error("Christmas playbook status update failed");
    return reply(200);
  } catch {
    console.error("Christmas playbook delivery unavailable");
    return reply(503);
  }
}
