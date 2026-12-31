import { pages, meta } from "../lib/pages";
import { guides } from "../lib/guides";
import Studio from "./SeatingChartStudio";
import AdSlot from "./AdSlot";
export default function Page({ i }: { i: number }) {
  const [s, h, d, k, t] = pages[i],
    guide = guides[s];
  const faq = guide?.faq ?? [];
  const schema = {
    "@context": "https://schema.org",
    "@type": guide ? "FAQPage" : "WebPage",
    name: h,
    url: meta(i).alternates.canonical,
    description: d,
    mainEntity: guide
      ? faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        }))
      : undefined,
  };
  return (
    <>
      <h1>{h}</h1>
      <p>{d}</p>
      {k >= 0 && <Studio initial={k} />}
      <article>
        {guide ? (
          <>
            <section className="guide">
              <h2>{guide.heading}</h2>
              <p>{guide.plan}</p>
              <p>{guide.check}</p>
              <h3>{guide.workflow}</h3>
              <ol>
                {guide.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p>{guide.privacy}</p>
              <h2>Frequently asked questions</h2>

              {faq.map(([q, a]) => (
                <details open key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </section>
            <h2 id="templates">Room templates</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {pages.slice(4, 14).map(([s, h]) => (
                <a key={s} href={"/" + s}>
                  {h}
                </a>
              ))}
            </div>
          </>
        ) : (
          <>
            <p>{t}</p>
            {s === "contact" && (
              <a href="mailto:hello@fastseatingchart.com">Email support</a>
            )}
          </>
        )}
      </article>
      {k < 0 && <AdSlot />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
