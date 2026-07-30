import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHeader } from "@/components/layout";
import { Link } from "@/router";
import { cn } from "@/lib/utils";
import {
  COMPETITIONS,
  MEETINGS,
  MEETING_INFO,
  type Competition,
  formatDate,
  weekday,
} from "@/data/schedule";

const REGISTRATION_STYLES: Record<Competition["registration"], string> = {
  Open: "border-transparent bg-foreground text-background",
  "Opens soon": "border-border text-muted-foreground",
  Waitlist: "border-border text-muted-foreground",
  Closed: "border-border text-muted-foreground line-through",
};

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium", className)}>
      {children}
    </span>
  );
}

/** Left rail showing the date, shared by both timelines. */
function DateBlock({ date, endDate, sub }: { date: string; endDate?: string; sub: string }) {
  return (
    <div className="sm:w-44 sm:shrink-0">
      <div className="font-medium">{formatDate(date, endDate)}</div>
      <div className="text-sm text-muted-foreground">{sub}</div>
    </div>
  );
}

export function SchedulePage() {
  return (
    <>
      <PageHeader eyebrow="Schedule" title="Meetings & upcoming competitions">
        Everything on this page is kept current by the officer team. Meetings are drop-in — show up to any of them.
        Competition dates come from the WCA calendar and can shift, so always confirm on the official listing before
        you register.
      </PageHeader>

      <section className="container mx-auto pb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">When we meet</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-3">
            <div>
              <div className="text-sm text-muted-foreground">Day</div>
              <div className="mt-1 text-lg font-medium">{MEETING_INFO.day}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Time</div>
              <div className="mt-1 text-lg font-medium">{MEETING_INFO.time}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Where</div>
              <div className="mt-1 text-lg font-medium">{MEETING_INFO.room}</div>
            </div>
            <p className="text-muted-foreground sm:col-span-3">{MEETING_INFO.note}</p>
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Upcoming meetings</h2>
        <ul className="mt-8 divide-y border-y">
          {MEETINGS.map(meeting => (
            <li key={meeting.date} className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8">
              <DateBlock date={meeting.date} sub={weekday(meeting.date)} />
              <div className="min-w-0">
                <div className="text-lg font-medium">{meeting.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {meeting.time} · {meeting.room}
                </div>
                <p className="mt-2 text-pretty text-muted-foreground">{meeting.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Dates past this list are announced at meetings and posted here once they're confirmed.{" "}
          <Link to="/contact" className="font-medium text-foreground underline underline-offset-4">
            Ask us
          </Link>{" "}
          if you need to know further out.
        </p>
      </section>

      <Separator className="container mx-auto" />

      <section className="container mx-auto pt-16 pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Upcoming competitions</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Official World Cube Association competitions we're planning to attend as a club. We organize carpools for
          each one and help first-timers through registration.
        </p>

        <div className="mt-8 grid gap-6">
          {COMPETITIONS.map(comp => (
            <Card key={comp.name}>
              <CardContent className="flex flex-col gap-6 sm:flex-row">
                <ImagePlaceholder className="aspect-video sm:w-56 sm:shrink-0" label="Venue photo" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-medium">{comp.name}</h3>
                    <Badge className={REGISTRATION_STYLES[comp.registration]}>{comp.registration}</Badge>
                  </div>
                  <div className="mt-2 text-muted-foreground">
                    {formatDate(comp.date, comp.endDate)} · {comp.location}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {comp.events.map(event => (
                      <Badge key={event} className="border-border text-muted-foreground">
                        {event}
                      </Badge>
                    ))}
                  </div>
                  {comp.url ? (
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-block text-sm font-medium underline underline-offset-4"
                    >
                      WCA competition page
                    </a>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto pb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Going to your first competition</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p>
              You don't need to be fast to compete — every competition has people finishing well over a minute, and the
              cutoff times are generous. What you do need is to register early, since Bay Area competitions fill up
              within days of opening.
            </p>
            <p>
              Tell an officer which competition you're eyeing and we'll walk you through creating a WCA account,
              registering, what to bring, and how the rounds actually run. We'll also sort out a carpool.
            </p>
            <Link to="/contact" className="inline-block font-medium text-foreground underline underline-offset-4">
              Message the club
            </Link>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
