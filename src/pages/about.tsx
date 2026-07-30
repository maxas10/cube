import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHeader } from "@/components/layout";
import { MEETING_INFO } from "@/data/schedule";

const ACTIVITIES = [
  {
    title: "Weekly solving sessions",
    body: "The core of the club. Everyone brings their puzzles, pairs up at the timers, and works on whatever they're stuck on. Officers float between tables to help debug bad solves, fix turning habits, and recommend what to learn next.",
  },
  {
    title: "Structured lessons",
    body: "Roughly twice a month we teach a real lesson: the beginner's layer-by-layer method, then F2L, 2-look OLL and PLL, full PLL, lookahead drills, and finger tricks. Slides and algorithm sheets get shared afterward so nobody has to memorize on the spot.",
  },
  {
    title: "Mock competitions",
    body: "We run rounds under actual WCA rules — official scrambles, Stackmat timers, judges, and scorecards. It's low-stakes practice for the parts of competing that trip people up: inspection, the +2 penalty, and cutoff times.",
  },
  {
    title: "Official WCA competitions",
    body: "Several times a year we travel to World Cube Association competitions around the Bay Area. We help members register, organize carpools, and cheer each other on. A number of our members hold official WCA records for their personal bests.",
  },
  {
    title: "Beyond the 3x3",
    body: "Plenty of members specialize elsewhere: 2x2, big cubes (4x4 through 7x7), Pyraminx, Skewb, Megaminx, Square-1, Clock, one-handed, and blindfolded solving. If someone in the club knows an event, they'll teach it.",
  },
  {
    title: "Outreach and service",
    body: "We run cubing demos and beginner workshops at feeder middle and elementary schools, and at DVHS club fairs and spirit events. Members earn community service hours for helping out.",
  },
];

const FAQ = [
  {
    q: "Do I need to know how to solve a cube?",
    a: "No. A large share of the club joined without knowing how to solve anything. Teaching beginners is one of the main things we do, and you can learn a full solve in a single meeting.",
  },
  {
    q: "Do I need to own a cube?",
    a: "No. We keep a set of club cubes you can borrow during meetings. If you decide you want your own, officers will point you at a good speedcube that doesn't cost much.",
  },
  {
    q: "Is there a membership fee?",
    a: "No dues. Official WCA competitions have their own registration fees, but those are optional and paid directly to the competition organizers.",
  },
  {
    q: "Can I show up partway through the year?",
    a: "Yes. Meetings are drop-in and there's no attendance requirement. Come to one, come to all of them, come back in the spring — all fine.",
  },
  {
    q: "How fast is everyone?",
    a: "It ranges from people learning their first solve to members averaging under 10 seconds. The point is to get faster than you were, not faster than the person next to you.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About us" title="What the Speedcubing Club does">
        We're a student club at Dougherty Valley High School built around solving twisty puzzles as fast as possible.
        In practice that means teaching beginners, drilling algorithms, running mock competitions, and taking a group to
        official World Cube Association events around the Bay Area.
      </PageHeader>

      <section className="container mx-auto pb-16">
        <ImagePlaceholder className="aspect-[21/9]" label="Club banner photo" />
      </section>

      <section className="container mx-auto max-w-3xl pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Our mission</h2>
        <div className="mt-4 space-y-4 text-pretty text-muted-foreground">
          <p>
            Speedcubing looks like a party trick from the outside. It's really a puzzle about pattern recognition,
            muscle memory, and being willing to be slow at something in public until you aren't. We started the club to
            give that a home at DVHS — a room where nobody thinks it's strange to spend an hour drilling the same
            algorithm three hundred times.
          </p>
          <p>
            The club is deliberately unintimidating. There's no tryout, no skill floor, and no expectation that you
            attend every week. If you want to learn your first solve, someone will sit down and teach you. If you're
            chasing a sub-10 average, there are people here who can tell you exactly which of your F2L pairs is costing
            you a second.
          </p>
        </div>
      </section>

      <Separator className="container mx-auto max-w-3xl" />

      <section className="container mx-auto max-w-3xl pt-16 pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">What happens at the club</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {ACTIVITIES.map(item => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-pretty text-muted-foreground">{item.body}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-3xl pb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">A typical meeting</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p className="text-foreground">
              {MEETING_INFO.day} · {MEETING_INFO.time} · {MEETING_INFO.room}
            </p>
            <ul className="space-y-3">
              <li>
                <span className="font-medium text-foreground">First 10 minutes</span> — announcements, upcoming
                competition news, and anyone's new personal bests.
              </li>
              <li>
                <span className="font-medium text-foreground">Next 30 minutes</span> — either a taught lesson or open
                solving, depending on the week. Beginners always have a table with an officer at it.
              </li>
              <li>
                <span className="font-medium text-foreground">Last 30 minutes</span> — timed solving, races, and
                whatever informal competition breaks out. On mock-comp weeks this runs long.
              </li>
            </ul>
            <p>{MEETING_INFO.note}</p>
          </CardContent>
        </Card>
      </section>

      <section className="container mx-auto max-w-3xl pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Officers</h2>
        <p className="mt-3 text-muted-foreground">
          The officer team runs meetings, teaches lessons, and coordinates competition trips.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["President", "Vice President", "Treasurer", "Outreach Lead"].map(role => (
            <div key={role}>
              <ImagePlaceholder className="aspect-square" label="Photo" />
              <div className="mt-3 font-medium">{role}</div>
              <div className="text-sm text-muted-foreground">Name TBA</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-3xl pb-16">
        <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
        <dl className="mt-8 space-y-6">
          {FAQ.map(item => (
            <div key={item.q}>
              <dt className="font-medium">{item.q}</dt>
              <dd className="mt-1.5 text-pretty text-muted-foreground">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
