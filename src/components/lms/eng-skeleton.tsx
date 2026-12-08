// What the course and lesson routes of Proto AI Engineering show while their text loads: they render
// in the browser only (ssr: false), so this is also what the server sends in their place. Route
// options such as pendingComponent are not code-split, so this file must not import engineering
// content: whatever it imports lands in the bundle every page of the site loads.
import { Skeleton } from "@/components/ui/skeleton";

export function EngPageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true">
      <Skeleton className="h-9 w-2/3" />
      <Skeleton className="h-4 w-full max-w-2xl" />
      <Skeleton className="h-4 w-5/6 max-w-2xl" />
      <Skeleton className="h-72 w-full" />
    </div>
  );
}
