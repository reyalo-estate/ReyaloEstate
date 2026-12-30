import { absolute, origin, isPlaceholder } from "@/lib/seo";
import type { PropertyRecord } from "@/lib/demo-properties";

export function StructuredData({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", ...data
  }).replace(/</g, "\\u003c") }} />;
}

export function PageGraph({ path, name, type = "WebPage", items, parent, extra }: {
  path: string; name: string; type?: string; items?: PropertyRecord[];
  parent?: [string,string]; extra?: object;
}) {
  const url = absolute(path);
  items = items?.filter(p => !isPlaceholder(p.locality));
  const trail = [["/", "Home"], ...(parent ? [parent] : []), ...(path === "/" ? [] : [[path,name]])];
  return <StructuredData data={{
    "@type": type, "@id": url + "#page", url, name, inLanguage: "en-IN",
    isPartOf: {"@id": origin + "/#website"},
    ...(path !== "/" && { breadcrumb: { "@type": "BreadcrumbList", itemListElement: trail.map(([href,label],i) =>
      ({ "@type":"ListItem", position:i+1, name:label, item:absolute(href) })) } }),
    ...(items?.length && { mainEntity: { "@type": "ItemList", itemListElement: items.map((p,i) =>
      ({ "@type":"ListItem", position:i+1, name:p.title, url:absolute("/property/"+p._id) })) } }),
    ...extra
  }} />;
}
