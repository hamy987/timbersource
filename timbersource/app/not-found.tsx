import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl font-display font-bold text-parchment-200 mb-2 select-none">404</div>
        <h1 className="text-2xl font-display font-semibold text-bark-900 mb-3">Page not found</h1>
        <p className="text-bark-500 mb-8">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/suppliers" className="btn-secondary">Browse suppliers</Link>
        </div>
      </div>
    </div>
  );
}
