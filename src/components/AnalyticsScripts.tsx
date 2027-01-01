"use client";
import { useEffect, useState } from "react";
import { event } from "../lib/analytics";
export default function AnalyticsScripts({
  measurementId: ga,
  clarityProjectId: cl,
}: {
  measurementId: string;
  clarityProjectId: string;
}) {
  const [show, set] = useState(false);
  function consent(v: string | null) {
    set(!v);
    if (v) localStorage.setItem("consent", v);
    if (v !== "yes") return;
    function script(src: string) {
      let s = document.createElement("script");
      s.async = true;
      s.src = src;
      document.head.append(s);
    }
    const ad = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
    if (ga && !window.gtag) {
      window.dataLayer ??= [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", ga);
      // The studio can mount before the consent component or before Accept.
      // Start measurement here without replaying earlier user actions.
      if (document.querySelector(".studio"))
        window.gtag("event", "tool_start", {});
      script("https://www.googletagmanager.com/gtag/js?id=" + ga);
    }
    if (cl && !document.querySelector(".studio")) {
      try {
        const src = "https://www.clarity.ms/tag/" + encodeURIComponent(cl);
        if (!document.querySelector(`script[src="${src}"]`)) script(src);
      } catch {
        // Privacy extensions may prevent script insertion.
      }
    }
    if (ad && !document.querySelector(".studio"))
      script(
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          ad,
      );
  }
  useEffect(() => {
    try {
      consent(localStorage.getItem("consent"));
      for (const [k, v] of new URLSearchParams(location.search))
        if (k.startsWith("utm_")) sessionStorage.setItem(k, v);
    } catch {}
    document.addEventListener(
      "toggle",
      (e) => {
        if (e.target instanceof HTMLDetailsElement && e.target.open)
          event("faq_expand");
      },
      true,
    );
    document.addEventListener("click", (e) => {
      if ((e.target as Element).closest("a")) event("cta_click");
    });
  }, []);
  return show ? (
    <aside>
      <span>
        We use optional cookies for analytics and ads.{" "}
        <a href="/privacy-policy">Privacy policy</a>
      </span>
      <button onClick={() => consent("no")}>Essential Only</button>
      <button className="primary" onClick={() => consent("yes")}>
        Accept
      </button>
    </aside>
  ) : null;
}
