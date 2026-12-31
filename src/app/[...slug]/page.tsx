import Page from "../../components/Page";
import { meta, pages } from "../../lib/pages";
export function generateStaticParams() {
  return pages.slice(1).map(([s]) => ({ slug: s.split("/") }));
}
type Props = { params: Promise<{ slug: string[] }> };
async function index({ params }: Props) {
  let path = (await params).slug.join("/");
  return pages.findIndex(([s]) => s === path);
}
export async function generateMetadata(p: Props) {
  return meta(await index(p));
}
export default async function Route(p: Props) {
  return <Page i={await index(p)} />;
}
