import { Check, Save, Share2, Users } from "lucide-react"
import { useMemo, useState } from "react"
import { Link, Route, Routes, useSearchParams } from "react-router-dom"
import {
  decodeCollection,
  dolls,
  emptyCollection,
  encodeCollection,
  MAX_LEVEL,
  STORAGE_KEY,
  type Collection,
} from "./collection"
import { Button } from "./components/ui/button"

/**
 * Decodes a collection from an encoded share-link parameter.
 *
 * @param value - The URL-decoded value from the `state` search parameter.
 * @returns The decoded collection, or `null` when no value was provided.
 * @throws An error from {@link decodeCollection} when the value is invalid.
 */
function readCollection(value: string | null): Collection | null {
  if (!value) {
    return null
  }

  return decodeCollection(value)
}

/**
 * Renders the collection tracker and owns its UI state and browser actions.
 *
 * Initial state is loaded from the share-link parameter first, then browser
 * local storage, and finally falls back to an empty collection.
 */
function CollectionPage() {
  const [searchParams] = useSearchParams()
  const sharedState = searchParams.get("state")
  const [initialState] = useState(() => {
    try {
      return {
        collection:
          readCollection(sharedState) ?? readCollection(localStorage.getItem(STORAGE_KEY)) ?? emptyCollection(),
        error: "",
      }
    } catch {
      return {
        collection: emptyCollection(),
        error: sharedState
          ? "This share link contains invalid collection data."
          : "Your saved collection could not be read.",
      }
    }
  })

  const [collection, setCollection] = useState(initialState.collection)
  const [notice, setNotice] = useState(initialState.error)
  const [copied, setCopied] = useState(false)

  const ownedCount = useMemo(() => collection.owned.filter(Boolean).length, [collection.owned])

  /**
   * Updates ownership and/or level for one doll without mutating current state.
   *
   * @param index - Zero-based index of the doll in {@link dolls}.
   * @param patch - The ownership or level fields to change.
   */
  function updateDoll(index: number, patch: Partial<{ level: number; owned: boolean }>) {
    setCollection((current) => ({
      levels: current.levels.map((level, i) => (i === index && patch.level !== undefined ? patch.level : level)),
      owned: current.owned.map((owned, i) => (i === index && patch.owned !== undefined ? patch.owned : owned)),
    }))
    setNotice("")
  }

  /** Builds a share URL and copies the current collection state to the clipboard. */
  async function shareCollection() {
    const url = new URL(window.location.href)
    // Keep state in the hash so the share link is compatible with static hosting.
    url.hash = `/?state=${encodeURIComponent(encodeCollection(collection))}`
    try {
      await navigator.clipboard.writeText(url.toString())
      setCopied(true)
      setNotice("Share link copied to clipboard.")
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setNotice("Could not copy the link. Check your browser clipboard permissions.")
    }
  }

  /** Persists the current collection in this browser's local storage. */
  function saveCollection() {
    try {
      localStorage.setItem(STORAGE_KEY, encodeCollection(collection))
      setNotice("Collection saved in this browser.")
    } catch {
      setNotice("Could not save your collection. Check your browser storage settings.")
    }
  }

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-white/[0.07] bg-[#101318]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-7">
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={shareCollection} aria-label="Copy share link">
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              <span className="hidden sm:inline">{copied ? "Copied" : "Share"}</span>
            </Button>
            <Button variant="secondary" onClick={saveCollection} aria-label="Save collection">
              <Save size={16} />
              <span className="hidden sm:inline">Save</span>
            </Button>
          </div>

          <Link to="/" className="flex items-center gap-2.5 text-right" aria-label="Doll Index home">
            <span className="hidden text-right sm:block">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Collection tracker
              </span>
              <span className="block text-sm font-semibold tracking-wide text-zinc-100">DOLL INDEX</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-amber-300/20 bg-amber-300/10 text-amber-300">
              <Users size={18} />
            </span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-[1600px] px-4 pb-12 pt-8 sm:px-7 sm:pt-11">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300">
              Tactical collection
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Your dolls</h1>
          </div>
          <div className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-400">
            <span className="font-semibold text-zinc-100">{ownedCount}</span>
            <span className="mx-1.5 text-zinc-600">/</span>
            {dolls.length} collected
          </div>
        </div>

        {notice && <output className="mb-4 text-sm text-amber-200/90">{notice}</output>}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {dolls.map((doll, index) => {
            const owned = collection.owned[index]
            const level = collection.levels[index]
            return (
              <article
                key={doll.name}
                className={`group overflow-hidden rounded-xl border bg-[#171a20] transition-colors ${
                  owned
                    ? "border-white/[0.09] hover:border-amber-300/30"
                    : "border-white/[0.05] hover:border-white/[0.14]"
                }`}>
                <div className="relative aspect-square overflow-hidden bg-[#20242c]">
                  <img
                    src={doll.image}
                    alt={doll.name}
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] ${
                      owned ? "" : "grayscale opacity-35"
                    }`}
                  />
                  <button
                    type="button"
                    className="absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"
                    aria-label={`${owned ? "Mark" : "Add"} ${doll.name} as ${owned ? "not owned" : "owned"}`}
                    aria-pressed={owned}
                    onClick={() => updateDoll(index, { owned: !owned })}
                  />
                  {owned && (
                    <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-[#101318]/75 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-amber-200 backdrop-blur">
                      Owned
                    </span>
                  )}
                </div>
                <div className="px-2.5 pb-2.5 pt-2 sm:px-3">
                  <h2 className="mb-2 truncate text-xs font-medium text-zinc-200 sm:text-sm">{doll.name}</h2>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="ghost"
                      size="control"
                      className="shrink-0 rounded-md"
                      aria-label={`Decrease ${doll.name} level`}
                      disabled={level === 0}
                      onClick={() => updateDoll(index, { level: level - 1 })}>
                      −
                    </Button>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex justify-between text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                        <span>Level</span>
                        <span className="tabular-nums text-zinc-300">
                          {level}/{MAX_LEVEL}
                        </span>
                      </div>
                      <meter
                        className="flex h-1.5 gap-[3px]"
                        aria-label={`${doll.name} level`}
                        aria-valuemin={0}
                        aria-valuemax={MAX_LEVEL}
                        aria-valuenow={level}>
                        {Array.from({ length: MAX_LEVEL }, (_, segment) => (
                          <span
                            key={segment}
                            className={`flex-1 rounded-full ${segment < level ? "bg-amber-300" : "bg-white/10"}`}
                          />
                        ))}
                      </meter>
                    </div>
                    <Button
                      variant="ghost"
                      size="control"
                      className="shrink-0 rounded-md"
                      aria-label={`Increase ${doll.name} level`}
                      disabled={level === MAX_LEVEL}
                      onClick={() => updateDoll(index, { level: level + 1 })}>
                      +
                    </Button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

/**
 * Root application component.
 *
 * The collection page is also used as the catch-all route so direct static-host
 * paths can resolve to the tracker.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CollectionPage />} />
      <Route path="*" element={<CollectionPage />} />
    </Routes>
  )
}
