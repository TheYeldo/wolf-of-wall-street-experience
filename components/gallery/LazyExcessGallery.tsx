"use client";

import dynamic from "next/dynamic";

const ExcessGallery = dynamic(
  () => import("@/components/gallery/ExcessGallery").then((module) => module.ExcessGallery),
  { loading: () => <div className="gallery-loading" role="status" aria-label="Loading cinematic gallery" /> },
);

export function LazyExcessGallery() {
  return <ExcessGallery />;
}
