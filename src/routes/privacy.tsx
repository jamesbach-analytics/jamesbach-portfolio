import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy policy — James Bach" },
    { name: "description", content: "How James Bach's portfolio uses analytics and your privacy choices." },
    { property: "og:title", content: "Privacy policy — James Bach" },
    { property: "og:description", content: "Analytics and privacy choices on James Bach's portfolio." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <main className="mx-auto max-w-3xl px-6 py-16">
    <Link to="/" className="text-sm text-primary underline">Back to portfolio</Link>
    <h1 className="mt-8 text-4xl font-bold">Privacy policy</h1>
    <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
      <p>This portfolio is operated by James Bach. For privacy questions, contact <a className="underline" href="mailto:jamesbach.tg@gmail.com">jamesbach.tg@gmail.com</a>.</p>
      <h2 className="text-xl font-bold text-foreground">Visits and analytics</h2>
      <p>Lovable provides hosting and visitor analytics, including visit counts. With your analytics permission, the site also uses Google Analytics to measure page visits and interactions. Google Analytics may use cookies and process technical information about your browser, device and activity on this site.</p>
      <h2 className="text-xl font-bold text-foreground">Your choices</h2>
      <p>Use Cookie settings at the bottom of the page to accept or reject analytics and change your choice later. Your choice is stored on your browser. Google Analytics is loaded only when analytics is permitted. Browser Global Privacy Control signals are treated as rejection.</p>
      <h2 className="text-xl font-bold text-foreground">External links</h2>
      <p>LinkedIn and other external destinations have their own privacy practices. The downloadable CV and project reports are provided for reviewing James's experience and work.</p>
    </div>
  </main>;
}