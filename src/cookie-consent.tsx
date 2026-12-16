import { useEffect, useRef, useState } from "react";
import { useRouterState, Link } from "@tanstack/react-router";
import { canTrack, needsAnswer, onConsentChange, readChoice, saveChoices } from "./lib/consent";

// The connector explicitly makes this measurement ID public; project secrets stay server-only.
const measurementId = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY;
let initialized = false;

export async function startGoogleAnalytics() {
  if (!measurementId || !(await canTrack("analytics")) || initialized) return;
  initialized = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
  w.gtag("set", "developer_id.dZjgwMW", true);
  w.gtag("js", new Date());
  w.gtag("config", measurementId);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset["gaTracking"] = "true";
  document.head.appendChild(script);
}

export function CookieConsent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const policy = pathname === "/privacy";
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    const sync = () => {
      if (!active) return;
      setAnalytics(readChoice("analytics") === "granted");
      void startGoogleAnalytics();
    };
    setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    void needsAnswer(["analytics"]).then((needed) => { if (active) setOpen(needed); });
    sync();
    const unsubscribe = onConsentChange(sync);
    return () => { active = false; unsubscribe(); };
  }, []);
  useEffect(() => {
    if (!open || policy) { dialog.current?.close(); return; }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { dialog.current?.close(); document.body.style.overflow = previous; };
  }, [open, policy]);
  useEffect(() => {
    if (!open || !policy || !panel.current) return;
    const previous = document.body.style.paddingBottom;
    const observer = new ResizeObserver(() => { document.body.style.paddingBottom = `${panel.current?.offsetHeight ?? 0}px`; });
    observer.observe(panel.current);
    return () => { observer.disconnect(); document.body.style.paddingBottom = previous; };
  }, [open, policy, settings]);
  const save = (granted: boolean) => { saveChoices({ analytics: granted ? "granted" : "denied" }); setOpen(false); setSettings(false); };
  const button = "rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold hover:bg-accent";
  const content = <>
    <h2 id="cookie-title" className="text-2xl font-bold">{settings ? "Cookie settings" : "Your privacy choices"}</h2>
    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">We count visits without identifying you. If you accept, we also use analytics cookies to measure visits, clicks and other actions. This helps us improve the site.</p>
    <Link to="/privacy" className="mt-3 inline-block text-sm underline" onClick={() => { dialog.current?.close(); }}>Privacy policy</Link>
    {settings ? <div className="mt-5 space-y-4 text-sm">
      <p className="flex justify-between"><strong>Necessary</strong><span>Always on</span></p>
      {gpc && <p>Your browser's privacy signal applies. Analytics is off.</p>}
      <label className="flex items-center justify-between gap-4"><span>Analytics, provided by Lovable and Google</span><input type="checkbox" checked={analytics && !gpc} disabled={gpc} onChange={(e) => setAnalytics(e.target.checked)} /></label>
      <button type="button" className={button} onClick={() => save(analytics)}>Save choices</button>
    </div> : <div className="mt-6 flex flex-wrap gap-3">
      <button type="button" className={button} onClick={() => save(false)}>Reject all</button>
      <button type="button" className={button} onClick={() => save(true)}>Accept all</button>
      <button type="button" className="px-2 text-sm underline" onClick={() => setSettings(true)}>Cookie settings</button>
    </div>}
  </>;
  return <>
    <div className="mx-auto max-w-6xl px-6 pb-8"><button type="button" className="text-xs text-muted-foreground underline" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); setOpen(true); }}>Cookie settings</button></div>
    {policy ? open && <div ref={panel} className="fixed inset-x-0 bottom-0 z-50 border-t bg-background p-6 shadow-lg"><div className="mx-auto max-w-2xl">{content}</div></div> :
      <dialog ref={dialog} aria-labelledby="cookie-title" aria-modal="true" onCancel={(e) => e.preventDefault()} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border bg-background p-7 text-foreground shadow-xl backdrop:bg-foreground/40">{content}</dialog>}
  </>;
}