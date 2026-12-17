import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="wrap" style={{ paddingTop: 96, paddingBottom: 96, textAlign: "center" }}>
        <span className="kicker">404</span>
        <h1 style={{ fontWeight: 400, fontSize: "clamp(36px, 4.6vw, 52px)", margin: "0 0 16px" }}>
          Page not found
        </h1>
        <p className="text-muted" style={{ maxWidth: "44ch", margin: "0 auto 28px" }}>
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Get a Quote
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
