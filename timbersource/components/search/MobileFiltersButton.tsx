"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

const MobileFiltersDrawer = dynamic(
  () => import("@/components/search/MobileFiltersDrawer"),
  { ssr: false }
);

export default function MobileFiltersButton({ count }: { count: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-secondary gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M7 12h10M11 20h2" />
        </svg>
        Filters
      </button>
      <MobileFiltersDrawer open={open} onClose={() => setOpen(false)} totalCount={count} />
    </>
  );
}
