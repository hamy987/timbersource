import Link from "next/link";

export default function SupplierNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-parchment-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-bark-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h1 className="text-2xl font-display font-semibold text-bark-900 mb-3">Supplier not found</h1>
        <p className="text-bark-500 mb-8">
          This supplier profile does not exist or may have been removed.
        </p>
        <Link href="/suppliers" className="btn-primary">Browse all suppliers</Link>
      </div>
    </div>
  );
}
