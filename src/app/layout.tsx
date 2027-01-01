import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/fraunces/index.css";
import "./style.css";
import { Blocks } from "lucide-react";
import AnalyticsScripts from "../components/AnalyticsScripts";
import { pages } from "../lib/pages";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <a href="/">
            <Blocks />
            FastSeatingChart
          </a>
          <a href={"/" + pages[1][0]}>Classroom</a>
          <a href={"/" + pages[2][0]}>Wedding</a>
          <a href={"/" + pages[3][0]}>Randomizer</a>
          <a href="/#templates">Templates</a>
        </header>
        <main>{children}</main>
        <footer>
          <span>© {new Date().getUTCFullYear()} FastSeatingChart</span>
          {pages.slice(14).map(([s, h]) => (
            <a key={s} href={"/" + s}>
              {h}
            </a>
          ))}
        </footer>
        <AnalyticsScripts
          clarityProjectId={
            process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ??
            (process.env.NODE_ENV === "production" ? "1020cal91mx" : "")
          }
          measurementId={
            process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ??
            (process.env.NODE_ENV === "production" ? "G-0GEDEK0ZKG" : "")
          }
        />
      </body>
    </html>
  );
}
