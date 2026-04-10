import Link from "next/link";

const navItems = [
  {
    href: "/gallery",
    label: "Gallery",
  },
  {
    href: "/map",
    label: "Map",
  },
  {
    href: "/submit",
    label: "Submit Art",
  },
  {
    href: "/admin",
    label: "Admin",
  },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-brand" href="/">
        <span className="site-brand__eyebrow">Saskatoon Public Street Art</span>
        <span className="site-brand__name">Painted Prairie</span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item) => (
          <Link key={item.href} className="site-nav__link" href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
