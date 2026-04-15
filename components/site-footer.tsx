import { siteData } from "@/data/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        Minimal & Clean
        <li>Designed. Developed. Delivered.</li>
        Less noise, more impact. Simple code. Strong products. Built for
        performance and clarity.
      </p>
      <p>
        {siteData.name} • {siteData.contact.location}
      </p>
    </footer>
  );
}
