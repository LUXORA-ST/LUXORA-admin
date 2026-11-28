import { useEffect, useState } from 'react'
import { getCollectionSelectionStatus } from '#/lib/collection-window'
import type { Collection } from '#/types/collection'

export function useCollectionWindow(
  collections: Collection[],
  intervalMs = 60_000,
) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(timer)
  }, [intervalMs])

  return {
    now,
    status: getCollectionSelectionStatus(collections, now),
  }
}
