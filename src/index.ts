import { serve } from "bun";
import index from "./index.html";
import { CONTACT_TO, sendContactEmail } from "./lib/mail";

/** Simple in-memory rate limit: 3 contact submissions per IP per 10 minutes. */
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };
const submissions = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(t => now - t < RATE_LIMIT.windowMs);

  if (recent.length >= RATE_LIMIT.max) {
    submissions.set(ip, recent);
    return true;
  }

  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/contact": {
      async POST(req) {
        let body: Record<string, unknown>;
        try {
          body = await req.json();
        } catch {
          return Response.json({ error: "Expected a JSON body." }, { status: 400 });
        }

        // Honeypot field — only bots fill this in. Report success so they don't retry.
        if (typeof body.website === "string" && body.website.trim() !== "") {
          return Response.json({ ok: true });
        }

        const name = String(body.name ?? "").trim();
        const email = String(body.email ?? "").trim();
        const topic = String(body.topic ?? "General").trim();
        const message = String(body.message ?? "").trim();

        if (!name || !email || !message) {
          return Response.json({ error: "Name, email, and message are all required." }, { status: 400 });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return Response.json({ error: "That email address doesn't look right." }, { status: 400 });
        }
        if (name.length > 100 || email.length > 200 || topic.length > 100 || message.length > 5000) {
          return Response.json({ error: "That message is too long — please shorten it." }, { status: 400 });
        }

        const ip = server.requestIP(req)?.address ?? "unknown";
        if (rateLimited(ip)) {
          return Response.json(
            { error: "You've sent several messages already. Please try again later." },
            { status: 429 },
          );
        }

        try {
          await sendContactEmail({ name, email, topic, message });
          return Response.json({ ok: true, to: CONTACT_TO });
        } catch (error) {
          console.error("[contact] failed to send:", error);
          return Response.json(
            { error: `Couldn't send your message. Please email ${CONTACT_TO} directly.` },
            { status: 502 },
          );
        }
      },
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
