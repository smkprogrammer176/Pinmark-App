import { Skeleton } from '@/components/ui/skeleton'

export default function BookmarkSkeleton() {
  return (
    <div className="border rounded-xl p-6 space-y-4">
      <Skeleton className="h-6 w-48" />

      <Skeleton className="h-4 w-72" />

      <Skeleton className="h-4 w-32" />
    </div>
  )
}