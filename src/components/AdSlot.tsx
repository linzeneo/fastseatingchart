export default function AdSlot() {
  const id = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return id ? <ins className="adsbygoogle" data-ad-client={id} /> : null;
}
