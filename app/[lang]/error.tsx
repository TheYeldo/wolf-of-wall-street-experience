"use client";

import { useParams } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && isLocale(params.lang) ? params.lang : "en";
  const copy = getDictionary(lang).errors;

  return (
    <main className="error-page">
      <span>{copy.errorCode}</span>
      <h1>{copy.errorTitle}<br />{copy.errorEmphasis}</h1>
      <p>{copy.errorBody}</p>
      <button type="button" onClick={reset}>{copy.errorAction}</button>
    </main>
  );
}
