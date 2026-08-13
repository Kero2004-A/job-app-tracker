export default function NavbarSkeleton() {
  return (
    <nav className="container mx-auto flex items-center justify-between border-b border-gray-200 bg-white p-4">
      <div className="h-6 w-28 animate-pulse rounded bg-muted" />
      <div className="flex items-center gap-3">
        <div className="h-10 w-24 animate-pulse rounded bg-muted" />
        <div className="h-10 w-10 animate-pulse rounded-full bg-muted" />
      </div>
    </nav>
  );
}
