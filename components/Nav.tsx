import Image from "next/image";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import MobileMenu from "@/components/MobileMenu";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/services#coverage", label: "Coverage" },
  { href: "/#track", label: "Track Shipment" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Nav() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="nav-brand">
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={30}
            height={30}
            style={{ height: 30, width: "auto" }}
          />
          Tabassamu Logistics
        </Link>
        <div className="nav-links">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
          <Link href="/contact" className="btn btn-primary">
            Get a Quote
          </Link>
        </div>
        <MobileMenu links={LINKS} />
      </nav>
    </>
  );
}
