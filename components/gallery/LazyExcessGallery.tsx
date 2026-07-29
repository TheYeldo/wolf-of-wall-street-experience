"use client";

import dynamic from "next/dynamic";
import type { Dictionary } from "@/lib/i18n";

const ExcessGallery = dynamic(
  () => import("@/components/gallery/ExcessGallery").then((module) => module.ExcessGallery),
  { loading: () => <div className="gallery-loading" aria-hidden="true" /> },
);

export function LazyExcessGallery({ copy }: { copy: Dictionary["gallery"] }) {
  return <ExcessGallery copy={copy} />;
}
