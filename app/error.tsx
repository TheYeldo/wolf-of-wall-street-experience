"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="error-page">
      <span>500 / TRADING HALTED</span>
      <h1>THE LINE<br />WENT QUIET.</h1>
      <p>An unexpected error interrupted the experience.</p>
      <button type="button" onClick={reset}>REOPEN THE MARKET</button>
    </main>
  );
}
