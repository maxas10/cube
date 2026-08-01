import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHeader } from "@/components/layout";
import { MEETING_INFO } from "@/data/schedule";
import { DISCORD_INVITE } from "@/data/links";

const TOPICS = [
  "Joining the club",
  "Competition questions",
  "Parent or guardian question",
  "Teacher or staff",
  "Outreach / demo request",
  "Something else",
] as const;

type Status = { state: "idle" | "sending" } | { state: "sent" } | { state: "error"; message: string };

export function ContactPage() {
  const [status, setStatus] = React.useState<Status>({ state: "idle" });
  const [topic, setTopic] = React.useState<string>(TOPICS[0]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ state: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          website: data.get("website"),
          topic,
        }),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(body.error ?? "Something went wrong sending your message.");

      form.reset();
      setTopic(TOPICS[0]);
      setStatus({ state: "sent" });
    } catch (error) {
      setStatus({ state: "error", message: error instanceof Error ? error.message : String(error) });
    }
  };

  const sending = status.state === "sending";

  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in touch">
        Questions about joining, competitions, or working with the club? Send a message and it goes straight to the
        officer inbox at <span className="text-foreground">support@mseung.dev</span>. We usually reply within a few
        school days.
      </PageHeader>

      <section className="container mx-auto grid gap-10 pb-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Send us a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Jamie Chen" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="topic">What's this about?</Label>
                <Select value={topic} onValueChange={setTopic}>
                  <SelectTrigger id="topic" className="w-full">
                    <SelectValue placeholder="Pick a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {TOPICS.map(item => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  maxLength={5000}
                  placeholder="Tell us what you'd like to know…"
                  className="min-h-[180px] resize-y"
                />
              </div>

              {/* Honeypot — real people never see or fill this in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" disabled={sending}>
                  {sending ? "Sending…" : "Send message"}
                </Button>

                {status.state === "sent" ? (
                  <p role="status" className="text-sm font-medium">
                    Thanks — your message is on its way. We'll reply by email.
                  </p>
                ) : null}
                {status.state === "error" ? (
                  <p role="alert" className="text-sm font-medium text-destructive">
                    {status.message}
                  </p>
                ) : null}
              </div>

              <p className="text-sm text-muted-foreground">
                We only use your email to reply. If you'd rather not use the form, write to{" "}
                <a href="mailto:support@mseung.dev" className="underline underline-offset-4">
                  support@mseung.dev
                </a>{" "}
                directly.
              </p>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <ImagePlaceholder className="aspect-[4/3]" label="Club room photo" />

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Find us in person</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div>
                <div className="font-medium text-foreground">Meetings</div>
                <div>{MEETING_INFO.when}</div>
                <div>{MEETING_INFO.room}</div>
              </div>
              <div>
                <div className="font-medium text-foreground">School</div>
                <div>Dougherty Valley High School</div>
                <div>10550 Albion Rd, San Ramon, CA 94582</div>
              </div>
              <div>
                <div className="font-medium text-foreground">Email</div>
                <a href="mailto:support@mseung.dev" className="underline underline-offset-4 hover:text-foreground">
                  support@mseung.dev
                </a>
              </div>
              <div>
                <div className="font-medium text-foreground">Discord</div>
                <a
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Join the club server
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
