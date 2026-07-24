import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <span>404 / MARKET NOT FOUND</span>
      <h1>THIS TICKER<br />DOES NOT EXIST.</h1>
      <p>The requested position is no longer listed.</p>
      <Link href="/">RETURN TO THE MARKET</Link>
    </main>
  );
}
