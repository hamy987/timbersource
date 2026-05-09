"use client";

import { useEffect } from "react";
import SearchFilters from "./SearchFilters";

interface MobileFiltersDrawerProps {
  open: boolean;
  onClose: () => void;
  totalCount: number;
}

export default function MobileFiltersDrawer({
  open,
  onClose,
  totalCount,
}: MobileFiltersDrawerProps) {
  // Lock body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-bark-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[90vw] bg-white shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-parchment-200">
          <h2 className="font-display font-semibold text-bark-900">Filters</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-parchment-100 text-bark-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable filter content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <SearchFilters />
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-parchment-200 bg-parchment-50">
          <button onClick={onClose} className="btn-primary w-full justify-center">
            Show {totalCount} supplier{totalCount !== 1 ? "s" : ""}
          </button>
        </div>
      </div>
    </>
  );
}
