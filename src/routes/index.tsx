import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Download, Mail, Linkedin, Pause, Play } from "lucide-react";
import ofx from "@/assets/clients/ofx.png.asset.json";
import flightCentre from "@/assets/clients/flight-centre.webp.asset.json";
import lornaJane from "@/assets/clients/lorna-jane.svg.asset.json";
import sunhouse from "@/assets/clients/sunhouse-wordmark.png.asset.json";
import gamuda from "@/assets/clients/gamuda-land.png.asset.json";
import bon from "@/assets/clients/bon-loyalty.svg.asset.json";
import moosedesk from "@/assets/clients/moosedesk.png.asset.json";
import moosewa from "@/assets/clients/moosewhatsapp.svg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "James Bach — Performance Marketing, Calgary" },
      { name: "description", content: "Performance marketer in Calgary. Paid acquisition, GA4 measurement and revenue growth for SaaS products." },
      { property: "og:title", content: "James Bach — Performance Marketing, Calgary" },
      { property: "og:description", content: "Paid acquisition, measurement and revenue growth. Open to Digital Performance Marketing and Media Strategy roles in Alberta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "jamesbach.tg@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/jamesbachtg/";

const results = [
  { n: "+22.2%", label: "Monthly recurring revenue", note: "Over six months, at BON Loyalty" },
  { n: "15,000+", label: "App installs", note: "At roughly 20% listing-to-install conversion" },
  { n: "+15%", label: "Return on ad spend", note: "Average lift after rebuilding client budget allocation" },
];

const capabilities = [
  { t: "Acquisition", d: "Paid social, paid search, display and app-store search. Campaign structure, audience and exclusion lists, budget pacing, creative testing, day-to-day bidding." },
  { t: "Measurement", d: "GA4 implementation, tracking schemas and custom dimensions tied to business KPIs, Tag Manager, reporting rebuilt in Looker Studio and Power BI." },
  { t: "Activation and revenue", d: "Onboarding and trial-to-paid, retention, and moving the revenue mix toward higher-value plans." },
];

const clients: { name: string; src?: string; h: string }[] = [
  { name: "OFX", src: ofx.url, h: "h-10" },
  { name: "Flight Centre", src: flightCentre.url, h: "h-20" },
  { name: "Lorna Jane", src: lornaJane.url, h: "h-7" },
  { name: "Sunhouse", src: sunhouse.url, h: "h-7" },
  { name: "Gamuda Land", src: gamuda.url, h: "h-6" },
  { name: "BON Loyalty", src: bon.url, h: "h-8" },
  { name: "MooseDesk", src: moosedesk.url, h: "h-7" },
  { name: "MooseWhatsApp", src: moosewa.url, h: "h-6" },
];

function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16">
      {clients.map((c) => (
        <li key={c.name} className="flex h-14 shrink-0 items-center">
          {c.src ? (
            <img src={c.src} alt={hidden ? "" : c.name} loading="lazy"
              className={`${c.h} w-auto max-w-[180px] object-contain opacity-60 brightness-0`} />
          ) : (
            <span className="text-xl font-bold tracking-tight opacity-60">{c.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="clients-heading" className="mx-auto max-w-6xl px-6 pt-20">
      <div className="flex items-center justify-between gap-4">
        <h2 id="clients-heading" className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Brands I have worked with
        </h2>
        <button type="button" onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play logo scroll" : "Pause logo scroll"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border text-muted-foreground hover:text-foreground">
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee" style={{ animationPlayState: paused ? "paused" : "running" }}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}

const platforms = ["Meta Ads", "Google Ads", "Google Analytics 4", "Google Tag Manager", "Looker Studio", "Power BI"];

const employers = [
  { org: "NestUp Technology", role: "Growth Marketing Lead", industry: "SaaS", place: "Calgary", years: "2025 – present" },
  { org: "Self-employed", role: "Performance Marketing Consultant", industry: "Client ad accounts", place: "Hanoi", years: "2023 – 2025" },
  { org: "XPON Technologies Group", role: "Marketing Analytics Specialist", industry: "Marketing technology", place: "Sydney", years: "2021 – 2023" },
  { org: "Sunhouse Group", role: "Digital Marketing Specialist", industry: "Consumer goods", place: "Hanoi", years: "2019 – 2021" },
  { org: "Gamuda Land", role: "Marketing Communications Specialist", industry: "Real estate", place: "Hanoi", years: "2017 – 2019" },
];

const education = [
  { s: "University of Lethbridge, Dhillon School of Business", d: "MSc, Business Analytics", y: "2025 – 2026" },
  { s: "University of Greenwich", d: "Bachelor's, Marketing Management", y: "2013 – 2016" },
];

const pill = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{children}</p>;
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="text-base font-bold tracking-tight">James Bach</a>
        <nav className="hidden gap-8 text-sm text-muted-foreground sm:flex">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#capabilities" className="hover:text-foreground">What I do</a>
          <a href="#credentials" className="hover:text-foreground">Credentials</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pt-24">
          <Eyebrow>Performance marketing · Calgary, Alberta</Eyebrow>
          <h1 className="mt-6 max-w-5xl text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] md:text-7xl lg:text-[5.5rem]">
            I run performance marketing, and build the{" "}
            <span className="font-serif font-normal italic text-primary">measurement</span> it is judged on.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Growth Marketing Lead at NestUp Technology, working across acquisition, activation and retention for
            BON Loyalty and three other SaaS products. Before that, analytics and paid media for clients in
            Australia and Vietnam.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="/james-bach-cv.pdf" download className={`${pill} bg-primary text-primary-foreground hover:bg-primary/90`}>
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a href="#contact" className={`${pill} border border-foreground/15 hover:bg-accent`}>Get in touch</a>
          </div>
        </section>

        {/* Results */}
        <section aria-label="Results" className="border-y bg-accent-soft">
          <div className="mx-auto grid max-w-6xl divide-y px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
            {results.map((r) => (
              <div key={r.label} className="py-10 md:px-8 md:first:pl-0">
                <p className="text-5xl font-extrabold tracking-tight text-primary md:text-6xl">{r.n}</p>
                <p className="mt-3 font-semibold">{r.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.note}</p>
              </div>
            ))}
          </div>
        </section>

        <ClientMarquee />

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Two pieces of recent work</h2>

          <article className="mt-14 overflow-hidden rounded-3xl bg-case-a-soft">
            <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
              <div>
                <img src={bon.url} alt="BON Loyalty" className="mb-6 h-9 w-auto" />
                <Tags color="text-case-a" items={["SaaS", "App store optimization", "Six months"]} />
                <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Moving BON Loyalty from fifth to second in its category
                </h3>
                <Block title="Challenge" color="text-case-a">
                  BON Loyalty sat fifth in the loyalty category on the Shopify App Store. Category rank decides how
                  much of the store's own search traffic an app sees, so position was capping acquisition before any
                  campaign could help.
                </Block>
                <Block title="Approach" color="text-case-a">
                  Treat store search as the primary acquisition channel rather than a side effect of paid media, and
                  work the listing and the retention numbers that feed ranking.
                </Block>
                <Block title="Result" color="text-case-a">
                  Second in category within six months, organic traffic up 25%, and retention improved with churn
                  down over the same period.
                </Block>
              </div>
              <BonResults />
            </div>
          </article>

          <article className="mt-8 overflow-hidden rounded-3xl bg-case-b-soft">
            <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
              <div>
                <Tags color="text-case-b" items={["SaaS", "Website", "Live"]} />
                <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">Rebuilding bonloyalty.com</h3>
                <Block title="What it needed to do" color="text-case-b">
                  Carry the product from app-store listing to signup — explain points, referrals and VIP tiers to a
                  Shopify merchant in one scroll, and give enterprise buyers the security and integration answers they
                  ask for before a demo.
                </Block>
                <Block title="What is there now" color="text-case-b">
                  A single scrolling page — hero, feature tabs, customization, a why-us grid, integrations, security,
                  merchant testimonials and a closing call to action. Still live.
                </Block>
                <a href="https://bonloyalty.com/" target="_blank" rel="noreferrer"
                  className={`${pill} mt-8 bg-case-b text-primary-foreground hover:opacity-90`}>
                  Visit bonloyalty.com <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <PageOutline />
            </div>
          </article>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="border-t">
          <div className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
            <Eyebrow>What I do</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
              Finding customers, measuring what works, and growing revenue from them
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {capabilities.map((c, i) => (
                <div key={c.t} className="rounded-3xl border p-8">
                  <p className="font-serif text-4xl italic text-primary">0{i + 1}</p>
                  <h3 className="mt-6 text-xl font-bold">{c.t}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section id="credentials" className="border-t">
          <div className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
            <Eyebrow>Credentials</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Tools, teams and training</h2>

            <div className="mt-14 grid gap-14 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-bold">Platforms</h3>
              <ul className="flex flex-wrap gap-2">
                {platforms.map((p) => (
                  <li key={p} className="rounded-full border px-4 py-2 text-sm font-medium">{p}</li>
                ))}
              </ul>

              <h3 className="text-lg font-bold">Experience</h3>
              <ul className="divide-y border-y">
                {employers.map((e) => (
                  <li key={e.org} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                    <div className="min-w-0">
                      <p className="font-semibold">{e.org} <span className="font-normal text-muted-foreground">· {e.industry}</span></p>
                      <p className="text-sm text-muted-foreground">{e.role}, {e.place}</p>
                    </div>
                    <p className="text-sm tabular-nums text-muted-foreground">{e.years}</p>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-bold">Education</h3>
              <ul className="divide-y border-y">
                {education.map((e) => (
                  <li key={e.s} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                    <div className="min-w-0">
                      <p className="font-semibold">{e.d}</p>
                      <p className="text-sm text-muted-foreground">{e.s}</p>
                    </div>
                    <p className="text-sm tabular-nums text-muted-foreground">{e.y}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-8 px-6 pb-16">
          <div className="rounded-[2.5rem] bg-primary px-8 py-16 text-primary-foreground md:px-16 md:py-20">
            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Open to Digital Performance Marketing and Media Strategy roles
            </h2>
            <p className="mt-5 text-lg opacity-80">Based in Calgary, applying across Alberta.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className={`${pill} bg-background text-foreground hover:bg-background/90`}>
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className={`${pill} border border-primary-foreground/30 hover:bg-primary-foreground/10`}>
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <footer className="flex flex-wrap justify-between gap-4 pt-10 text-sm text-muted-foreground">
            <p>James Bach</p>
            <a href="/james-bach-cv.pdf" download className="hover:text-foreground">Download CV</a>
          </footer>
        </section>
      </main>
    </div>
  );
}

function Tags({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-3 text-xs font-semibold uppercase tracking-[0.16em] ${color}`}>
      {items.map((t, i) => (
        <li key={t}>{i > 0 && <span className="mr-3 opacity-40">/</span>}{t}</li>
      ))}
    </ul>
  );
}

function Block({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="mt-7">
      <h4 className={`text-sm font-bold ${color}`}>{title}</h4>
      <p className="mt-2 leading-relaxed text-foreground/80">{children}</p>
    </div>
  );
}

const bonLevers = [
  { a: "App store listing optimization", m: "Page view to install conversion", v: "14.7% → 18.3%", d: "+24.5%" },
  { a: "Traffic quality filtering", m: "Churn", v: "6.5% → 5.3%", d: "−18.5%" },
  { a: "Upsell and expansion campaigns", m: "Average revenue per user", v: "$51 → $58.77", d: "+15.3%" },
  { a: "Retention lifecycle campaigns", m: "Active subscribers", v: "Installs fell 93%, subscribers still up", d: "+17%" },
];

function BonResults() {
  const ranks = [1, 2, 3, 4, 5];
  return (
    <figure className="self-center overflow-hidden rounded-2xl bg-background shadow-[0_20px_50px_-25px_var(--case-a)]">
      <div className="bg-gradient-bon px-6 py-5 text-primary-foreground md:px-8">
        <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">
          What changed in six months
        </figcaption>
      </div>
      <div className="p-6 md:p-8">
        <div>
          <p className="text-sm font-semibold">Loyalty category rank, Shopify App Store</p>
          <div className="mt-3 flex items-center gap-2">
            {ranks.map((r) => {
              const before = r === 5;
              const after = r === 2;
              return (
                <span key={r} className={`flex h-10 flex-1 items-center justify-center rounded-full text-sm tabular-nums ${after ? "bg-gradient-bon font-bold text-primary-foreground" : before ? "border-2 border-dashed border-case-a-pink text-case-a" : "bg-muted text-muted-foreground"}`}>
                  #{r}
                </span>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Dashed: starting position. Filled: six months later.</p>
        </div>

        <ul className="mt-7 divide-y border-y">
          {bonLevers.map((l) => (
            <li key={l.a} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{l.a}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{l.m}</p>
                </div>
                <span className="shrink-0 rounded-full bg-case-a-soft px-2.5 py-1 text-xs font-bold tabular-nums text-case-a">
                  {l.d}
                </span>
              </div>
              <p className="mt-2 text-lg font-bold tracking-tight tabular-nums text-case-a">{l.v}</p>
            </li>
          ))}
        </ul>

        <div className="mt-7 rounded-2xl bg-gradient-bon p-5 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">Combined effect</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight tabular-nums">$97.6K → $119.3K</p>
          <p className="mt-1 text-sm opacity-80">Monthly recurring revenue, up 22.2%</p>
        </div>
      </div>
    </figure>
  );
}

function PageOutline() {
  const parts = ["Hero", "Feature tabs", "Customization", "Why-us grid", "Integrations", "Security", "Merchant testimonials", "Closing call to action"];
  return (
    <figure className="self-center rounded-2xl bg-background p-6 md:p-8">
      <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Page structure, top to bottom</figcaption>
      <ol className="mt-6 space-y-2">
        {parts.map((p, i) => (
          <li key={p} className="flex items-center gap-3 rounded-full border px-4 py-2 text-sm">
            <span className="w-5 tabular-nums text-case-b">{i + 1}</span>{p}
          </li>
        ))}
      </ol>
    </figure>
  );
}
