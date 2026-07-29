"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && isLocale(params.lang) ? params.lang : "en";
  const copy = getDictionary(lang).errors;

  return (
    <main className="error-page">
      <span>{copy.notFoundCode}</span>
      <h1>{copy.notFoundTitle}<br />{copy.notFoundEmphasis}</h1>
      <p>{copy.notFoundBody}</p>
      <Link href={`/${lang}`}>{copy.notFoundAction}</Link>
    </main>
  );
}
