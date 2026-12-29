import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="page-head tone-court">
      <div className="wrap">
        <span className="chapter-numeral" aria-hidden="true">
          404
        </span>
        <p className="chapter-kicker label">Page not found</p>
        <h1 className="chapter-title">Out!</h1>
        <p className="chapter-tagline">That one landed past the baseline. There&rsquo;s no page here.</p>
        <p style={{ marginTop: "2em" }}>
          <Link href="/" className="btn btn-solid" style={{ textDecoration: "none" }}>
            Back to the start
          </Link>
        </p>
      </div>
    </div>
  );
}
