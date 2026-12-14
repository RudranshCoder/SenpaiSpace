export default function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="space-y-2.5">
          <div className="aspect-[2/3] rounded-md animate-pulse bg-secondary" />
          <div className="h-3.5 w-5/6 rounded-sm bg-secondary animate-pulse" />
          <div className="h-3 w-1/2 rounded-sm bg-secondary animate-pulse" />
        </div>
      ))}
    </div>
  );
}
