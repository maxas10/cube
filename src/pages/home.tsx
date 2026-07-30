import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Link } from "@/router";
import { COMPETITIONS, MEETING_INFO, MEETINGS, formatDate } from "@/data/schedule";

const HIGHLIGHTS = [
  {
    title: "Learn to solve",
    body: "Never touched a cube? We teach the beginner's method from zero, and we keep loaner cubes on hand so you can start the same day you show up.",
  },
  {
    title: "Get faster",
    body: "Already sub-minute? Weekly sessions cover F2L, OLL/PLL, lookahead, finger tricks, and the other puzzles — 4x4, Pyraminx, Megaminx, Square-1.",
  },
  {
    title: "Compete",
    body: "We run mock competitions with real WCA scrambles and judging, and carpool to official competitions around the Bay Area as a group.",
  },
];

export function HomePage() {
  const nextMeeting = MEETINGS[0];
  const nextComp = COMPETITIONS[0];

  return (
    <>
      <section className="container mx-auto grid gap-10 pt-16 pb-20 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-4 text-sm font-medium tracking-widest text-muted-foreground uppercase">
            Dougherty Valley High School
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            The DVHS Speedcubing Club
          </h1>
          <p className="mt-5 text-lg text-pretty text-muted-foreground">
            We meet every week to solve twisty puzzles as fast as we can — and to teach anyone who wants to learn. All
            skill levels welcome, from your very first solve to sub-10 averages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/schedule">See meeting dates</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/about">What we do</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            {MEETING_INFO.day} · {MEETING_INFO.time} · {MEETING_INFO.room}
          </p>
        </div>
        <ImagePlaceholder className="aspect-[4/3]" label="Club photo" />
      </section>

      <section className="container mx-auto pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map(item => (
            <Card key={item.title}>
              <CardHeader>
                <ImagePlaceholder className="mb-2 aspect-video" label="Image" />
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{item.body}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {nextMeeting ? (
            <Card>
              <CardHeader>
                <div className="text-sm font-medium tracking-widest text-muted-foreground uppercase">Next meeting</div>
                <CardTitle className="text-2xl">{nextMeeting.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>
                  {formatDate(nextMeeting.date)} · {nextMeeting.time} · {nextMeeting.room}
                </p>
                <p>{nextMeeting.description}</p>
                <Link to="/schedule" className="inline-block font-medium text-foreground underline underline-offset-4">
                  Full meeting schedule
                </Link>
              </CardContent>
            </Card>
          ) : null}

          {nextComp ? (
            <Card>
              <CardHeader>
                <div className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
                  Next competition
                </div>
                <CardTitle className="text-2xl">{nextComp.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground">
                <p>
                  {formatDate(nextComp.date, nextComp.endDate)} · {nextComp.location}
                </p>
                <p>Events: {nextComp.events.join(", ")}</p>
                <Link to="/schedule" className="inline-block font-medium text-foreground underline underline-offset-4">
                  All upcoming competitions
                </Link>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </section>

      <section className="container mx-auto pb-4">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Have a question?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="mx-auto max-w-xl text-muted-foreground">
              Whether you're a student thinking about joining, a parent, or a teacher who wants to collaborate — send us
              a message and an officer will get back to you.
            </p>
            <Button asChild size="lg">
              <Link to="/contact">Contact the club</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
