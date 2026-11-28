import type { Collection } from '#/types/collection'

export const COLLECTION_WINDOW_DAYS = 14
export const COLLECTION_WINDOW_MS = COLLECTION_WINDOW_DAYS * 24 * 60 * 60 * 1000

export type CollectionWindowState = 'unselected' | 'open' | 'closed'

export interface CollectionWindow {
  state: CollectionWindowState
  selectedAt: Date | null
  endsAt: Date | null
  msRemaining: number
}

export interface CollectionSelectionStatus {
  currentCollection: Collection | null
  isOpen: boolean
  nextSelectionAt: Date | null
  window: CollectionWindow
}

const emptyWindow: CollectionWindow = {
  state: 'unselected',
  selectedAt: null,
  endsAt: null,
  msRemaining: 0,
}

export function getCollectionWindow(
  collection: Collection,
  now = Date.now(),
): CollectionWindow {
  if (!collection.selectedAt) return emptyWindow

  const selectedAt = new Date(collection.selectedAt)
  const selectedTime = selectedAt.getTime()
  if (Number.isNaN(selectedTime)) return emptyWindow

  const endsAt = new Date(selectedTime + COLLECTION_WINDOW_MS)
  const msRemaining = endsAt.getTime() - now

  return {
    state: msRemaining > 0 ? 'open' : 'closed',
    selectedAt,
    endsAt,
    msRemaining: Math.max(0, msRemaining),
  }
}

function getLatestSelectedCollection(
  collections: Collection[],
): Collection | null {
  let latest: Collection | null = null
  let latestTime = Number.NEGATIVE_INFINITY

  for (const collection of collections) {
    if (!collection.selectedAt) continue
    const selectedTime = new Date(collection.selectedAt).getTime()
    if (Number.isNaN(selectedTime) || selectedTime <= latestTime) continue
    latest = collection
    latestTime = selectedTime
  }

  return latest
}

export function getCollectionSelectionStatus(
  collections: Collection[],
  now = Date.now(),
): CollectionSelectionStatus {
  const latest = getLatestSelectedCollection(collections)
  if (!latest) {
    return {
      currentCollection: null,
      isOpen: true,
      nextSelectionAt: null,
      window: emptyWindow,
    }
  }

  const window = getCollectionWindow(latest, now)
  const isOpen = window.state !== 'open'

  return {
    currentCollection: window.state === 'open' ? latest : null,
    isOpen,
    nextSelectionAt: window.state === 'open' ? window.endsAt : null,
    window,
  }
}

export function getCurrentCollection(
  collections: Collection[],
  now = Date.now(),
): Collection | null {
  return getCollectionSelectionStatus(collections, now).currentCollection
}

export function formatWindowRemaining(msRemaining: number): string {
  if (msRemaining <= 0) return 'Window closed'

  const totalMinutes = Math.ceil(msRemaining / 60_000)
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60

  if (days > 0) return `${days}d ${hours}h left`
  if (hours > 0) return `${hours}h ${minutes}m left`
  return `${minutes}m left`
}
