import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Mail, Linkedin, Phone, Pause, Play, Megaphone, Target, MousePointer2, ChartNoAxesCombined, ScanLine, Search, Sprout, Heart, Repeat2, Lightbulb, Activity, SlidersHorizontal, Workflow, ArrowUpRight } from "lucide-react";
import ofx from "@/assets/clients/ofx.png.asset.json";
import flightCentre from "@/assets/clients/flight-centre.webp.asset.json";
import lornaJane from "@/assets/clients/lorna-jane.svg.asset.json";
import sunhouse from "@/assets/clients/sunhouse-wordmark.png.asset.json";
import gamuda from "@/assets/clients/gamuda-land.png.asset.json";
import bon from "@/assets/clients/bon-loyalty.svg.asset.json";
import moosedesk from "@/assets/clients/moosedesk.png.asset.json";
import moosewa from "@/assets/clients/moosewhatsapp.svg.asset.json";
import { platforms, platformCategories } from "@/platform-icons";
import lethbridgeLogo from "@/assets/education/lethbridge-logo.svg.asset.json";
import greenwichLogo from "@/assets/education/greenwich-logo.png.asset.json";
import marketingInsight from "@/assets/marketing-insight.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "James Bach — Performance Marketing, Calgary" },
      { name: "description", content: "Performance marketer in Calgary. Paid acquisition, GA4 measurement and revenue growth for SaaS products." },
      { property: "og:title", content: "James Bach — Performance Marketing, Calgary" },
      { property: "og:description", content: "Paid acquisition, measurement and revenue growth. Open to Digital Performance Marketing and Analytics roles in Alberta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "jamesbach.tg@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/jamesbachtg/";
const PHONE = "+1 368-995-3103";
const PHONE_HREF = "tel:+13689953103";

const capabilities = [
  { t: "Campaign planning and management", d: "Audience targeting, media budgets and creative testing across paid social, search and display.", icon: Megaphone, detail: Target, accent: MousePointer2, theme: "bg-cap-campaign-soft text-cap-campaign", label: "Plan · Test · Optimize" },
  { t: "Measurement and reporting", d: "Analytics, conversion tracking and dashboards that connect marketing activity to business goals.", icon: ChartNoAxesCombined, detail: ScanLine, accent: Search, theme: "bg-cap-insight-soft text-cap-insight", label: "Track · Understand · Decide" },
  { t: "Conversion and retention", d: "Onboarding, lifecycle and upsell campaigns that turn initial interest into ongoing customer value.", icon: Sprout, detail: Heart, accent: Repeat2, theme: "bg-cap-growth-soft text-cap-growth", label: "Convert · Retain · Grow" },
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
    <section aria-labelledby="clients-heading" className="mx-auto max-w-6xl px-6 pt-4">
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

const employers = [
  { org: "NestUp Technology", role: "Growth Marketing Lead", industry: "Shopify Apps", place: "Vietnam · Remote", years: "2025 – present" },
  { org: "Self-employed", role: "Performance Marketing Consultant", industry: "", place: "Vietnam", years: "2023 – 2025" },
  { org: "XPON Technologies Group", role: "Marketing Analytics Specialist", industry: "Marketing technology", place: "Australia · Remote", years: "2021 – 2023" },
  { org: "Sunhouse Group", role: "Digital Marketing Specialist", industry: "Home Appliances", place: "Vietnam", years: "2019 – 2021" },
  { org: "Gamuda Land", role: "Marketing Communications Specialist", industry: "Real estate", place: "Vietnam", years: "2017 – 2019" },
];

const education = [
  { s: "University of Lethbridge, Dhillon School of Business", d: "MSc, Information Systems (Business Analytics)", y: "2025 – 2026", logo: lethbridgeLogo.url, logoStyle: "bg-foreground" },
  { s: "University of Greenwich", d: "Bachelor's, Marketing Management", y: "2013 – 2017", logo: greenwichLogo.url, logoStyle: "bg-background border" },
];

const pill = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{children}</p>;
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" aria-label="James Bach — back to top" className="flex shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <span aria-hidden="true" className="relative flex h-12 w-12 -rotate-6 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <span className="text-xl font-extrabold tracking-[-0.08em]">JB</span>
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-background bg-cap-growth" />
          </span>
          <span className="flex flex-col">
            <span className="text-2xl font-extrabold leading-none tracking-[-0.055em]">James <span className="text-primary">Bach</span><span aria-hidden="true" className="text-cap-growth">.</span></span>
          </span>
        </a>
        <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#analytics-projects" className="hover:text-foreground">Analytics projects</a>
          <a href="#capabilities" className="hover:text-foreground">What I do</a>
          <a href="#credentials" className="hover:text-foreground">Credentials</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-8 pt-8 md:pb-10 md:pt-12">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-intro-surface px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          <div className="relative">
          <div className="relative z-10 min-w-0">
          <h1 className="max-w-3xl text-[2.55rem] font-bold leading-[1.1] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
            <span className="mb-3 block text-xl font-medium tracking-normal text-muted-foreground sm:text-2xl">What interests me is where</span>{" "}
            <span className="block">marketing meets{" "}<span className="text-cap-growth">analytics</span>,</span>{" "}
            <span className="mt-3 block">and insight turns <span className="text-cap-growth">into action.</span></span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            I bring paid media, marketing analytics and customer growth together — connecting campaign decisions
            to business goals, from reaching new audiences to converting and retaining customers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/james-bach-cv.pdf" download className={`${pill} bg-primary text-primary-foreground hover:bg-primary/90`}>
              <Download className="h-4 w-4" /> Download CV
            </a>
            <a href="#contact" className={`${pill} border border-foreground/15 hover:bg-accent`}>Get in touch</a>
          </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 overflow-hidden sm:-inset-x-10 lg:-inset-x-12 lg:-inset-y-14">
            <img src={marketingInsight.url} alt="" width={1152} height={1440} fetchPriority="high" className="intro-artwork absolute -right-20 top-0 h-full w-[65%] object-cover opacity-[0.07] mix-blend-multiply" />
            <Lightbulb className="absolute right-[8%] top-[8%] h-20 w-20 rotate-12 text-cap-growth opacity-[0.12]" strokeWidth={1} />
            <ChartNoAxesCombined className="absolute right-[22%] top-[38%] h-28 w-28 -rotate-12 text-cap-campaign opacity-[0.08]" strokeWidth={1} />
            <Activity className="absolute bottom-[12%] left-[45%] h-20 w-20 -rotate-6 text-cap-insight opacity-[0.08]" strokeWidth={1} />
            <SlidersHorizontal className="absolute bottom-[6%] right-[7%] h-20 w-20 rotate-12 text-cap-growth opacity-[0.12]" strokeWidth={1} />
            <Workflow className="absolute right-[2%] top-[51%] h-24 w-24 -rotate-6 text-cap-insight opacity-[0.1]" strokeWidth={1} />
          </div>
          </div>
          </div>
        </section>

        <ClientMarquee />

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
          <Eyebrow>Case study</Eyebrow>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Growing a SaaS product, from acquisition to retention</h2>

          <article className="mt-14 overflow-hidden rounded-3xl bg-case-a-soft">
            <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
              <div>
                <img src={bon.url} alt="BON Loyalty" className="mb-6 h-9 w-auto" />
                <Tags color="text-case-a" items={["SaaS", "Growth marketing", "2026"]} />
                <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Growing BON Loyalty through conversion, retention and expansion
                </h3>
                <Block title="Challenge" color="text-case-a">
                  The product had healthy user growth but a leaky, low-value core: churn was high, few users
                  converted to paid, and most who did sat on the cheapest plan. The key challenge was turning
                  existing demand into retained, higher-value revenue.
                </Block>
                <Block title="Approach" color="text-case-a">
                  In the first six months, I sharpened the app-store listing to attract better-fit users and
                  filtered low-fit traffic before it entered the funnel. I ran upsell and expansion campaigns
                  to shift users to higher-value plans, and built a retention lifecycle to reduce early
                  churn and increase lifetime value.
                </Block>
                <Block title="Result" color="text-case-a">
                  Key terms now hold rank 1 and 2 in Shopify App Store search.
                  Listing conversion increased, churn fell, and average revenue per user and active subscribers grew.
                  Together, these improvements supported a 22.2% increase in monthly recurring revenue.
                </Block>
              </div>
              <BonResults />
            </div>
          </article>
        </section>

        <section id="analytics-projects" aria-labelledby="analytics-heading" className="border-t scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Eyebrow>Analytics projects</Eyebrow>
            <h2 id="analytics-heading" className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">From data to business decisions</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Independent projects exploring business problems through data analysis, forecasting and practical recommendations.</p>
            <article className="mt-12 overflow-hidden rounded-3xl border bg-cap-insight-soft">
              <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
                <div>
                  <Tags color="text-cap-insight" items={["Retail", "Demand forecasting", "2026"]} />
                  <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">Retail Demand Forecasting &amp; Inventory Optimization</h3>
                  <p className="mt-5 leading-relaxed text-foreground/80">An analysis of public Corporación Favorita sales data to understand weekend stock shortages, forecast demand and compare inventory policies. The report connects data-quality checks and demand patterns to recommendations for replenishment and promotions.</p>
                  <p className="mt-4 text-sm text-muted-foreground">Independent portfolio project using public Kaggle data; not commissioned by Corporación Favorita.</p>
                  <a href="/analytics/retail-demand-forecasting.html" target="_blank" rel="noopener noreferrer" className={`${pill} mt-7 bg-primary text-primary-foreground hover:bg-primary/90`}>
                    View project report <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <div className="self-center rounded-2xl border bg-background p-7">
                  <ChartNoAxesCombined className="h-10 w-10 text-cap-insight" strokeWidth={1.5} aria-hidden="true" />
                  <h4 className="mt-5 text-lg font-bold">Inside the analysis</h4>
                  <ol className="mt-4 divide-y text-sm">
                    {["Understand the stock problem", "Find the root causes", "Forecast demand", "Compare inventory policies"].map((step, i) => (
                      <li key={step} className="flex gap-3 py-3"><span className="font-semibold tabular-nums text-cap-insight">0{i + 1}</span><span>{step}</span></li>
                    ))}
                  </ol>
                  <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">Python · pandas · NumPy · LightGBM · matplotlib · Jupyter</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="border-t">
          <div className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
            <Eyebrow>What I do</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
              Campaigns, insights and <span className="text-primary">customer growth</span>
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {capabilities.map((c, i) => (
                <div key={c.t} className="overflow-hidden rounded-3xl border bg-background">
                  <div className={`relative flex h-52 items-center justify-center overflow-hidden ${c.theme}`} aria-hidden="true">
                    <span className="absolute left-6 top-5 text-xs font-semibold tracking-widest">0{i + 1}</span>
                    <div className="absolute h-40 w-40 rounded-full border border-current opacity-15" />
                    <div className="absolute h-28 w-28 rounded-full border border-current opacity-15" />
                    <div className="relative -rotate-6 rounded-3xl border border-current/10 bg-background p-5 shadow-sm">
                      <c.icon size={60} strokeWidth={1.5} />
                    </div>
                    <div className="absolute right-8 top-8 rotate-12 rounded-2xl bg-background p-3 shadow-sm"><c.detail size={28} strokeWidth={1.5} /></div>
                    <div className="absolute bottom-7 left-9 -rotate-12 rounded-2xl bg-background p-3 shadow-sm"><c.accent size={25} strokeWidth={1.5} /></div>
                  </div>
                  <div className="p-7">
                    <p className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${c.theme}`}>{c.label}</p>
                    <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{c.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials */}
        <section id="credentials" className="border-t">
          <div className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
            <Eyebrow>Credentials</Eyebrow>
            <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Platforms, experience and education</h2>

            <div className="mt-14 grid gap-14 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-bold">Platforms I work with</h3>
              <div className="min-w-0 space-y-6">
                {platformCategories.map((category) => (
                  <div key={category.name}>
                    <h4 className="mb-3 text-sm font-semibold text-primary">{category.name}</h4>
                    <ul aria-label={category.name} className="flex flex-wrap gap-2">
                      {platforms.filter((p) => category.tools.includes(p.name)).map((p) => (
                        <li key={p.name} className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
                          <img
                            src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.viewBox}">${p.body}</svg>`)}`}
                            alt=""
                            width={20}
                            height={20}
                            loading="lazy"
                            className="h-5 w-5 shrink-0 object-contain"
                          />
                          {p.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <h3 className="text-lg font-bold">Experience</h3>
              <ul className="divide-y border-y">
                {employers.map((e) => (
                  <li key={e.org} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6">
                    <div className="min-w-0">
                      <p className="font-semibold">{e.org}{e.industry ? <span className="font-normal text-muted-foreground"> · {e.industry}</span> : null}</p>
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
                    <div className="flex min-w-0 items-center gap-4">
                      <div className={`flex h-16 w-28 shrink-0 items-center justify-center rounded-xl p-3 ${e.logoStyle}`}>
                        <img src={e.logo} alt={`${e.s} logo`} loading="lazy" width={100} height={40} className="h-full w-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold">{e.d}</p>
                        <p className="text-sm text-muted-foreground">{e.s}</p>
                      </div>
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
              Open to Digital Performance Marketing and Analytics roles
            </h2>
            <p className="mt-5 text-lg opacity-80">Based in Calgary, applying across Alberta.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className={`${pill} bg-background text-foreground hover:bg-background/90`}>
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
              <a href={PHONE_HREF} className={`${pill} border border-primary-foreground/30 hover:bg-primary-foreground/10`}>
                <Phone className="h-4 w-4" /> Call me
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className={`${pill} border border-primary-foreground/30 hover:bg-primary-foreground/10`}>
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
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
  { a: "App store listing optimization", m: "Page view to install conversion", v: "+24.5%" },
  { a: "Traffic quality filtering", m: "Churn", v: "−18.5%" },
  { a: "Upsell and expansion campaigns", m: "Average revenue per user", v: "+15.3%" },
  { a: "Retention lifecycle campaigns", m: "Active subscribers", v: "+17%" },
];

function BonResults() {
  return (
    <figure className="self-center overflow-hidden rounded-2xl bg-background shadow-[0_20px_50px_-25px_var(--case-a)]">
      <div className="bg-gradient-bon px-6 py-5 text-primary-foreground md:px-8">
        <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">
          Growth marketing results in 2026
        </figcaption>
      </div>
      <div className="p-6 md:p-8">
        <ul className="divide-y border-y">
          <li className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-4 py-4">
            <p className="min-w-0 text-sm font-semibold">Keyword ranking</p>
            <div className="min-w-0 text-right">
              <p className="text-xs text-muted-foreground">Shopify App Store</p>
              <p className="text-xl font-extrabold leading-tight tracking-tight tabular-nums text-case-a-positive">#4 → #2</p>
            </div>
          </li>
          {bonLevers.map((l) => (
            <li key={l.a} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-4 py-4">
              <p className="min-w-0 text-sm font-semibold">{l.a}</p>
              <div className="min-w-0 text-right">
                <p className="text-xs text-muted-foreground">{l.m}</p>
                <p className="text-xl font-extrabold leading-tight tracking-tight tabular-nums text-case-a-positive">{l.v}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-7 rounded-2xl bg-gradient-bon p-5 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">Overall result</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums">+22.2%</p>
          <p className="mt-1 text-sm opacity-80">Monthly recurring revenue</p>
        </div>
      </div>
    </figure>
  );
}
