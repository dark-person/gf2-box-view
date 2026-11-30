import { Check, Save, Share2 } from "lucide-react"
import { useMemo, useState } from "react"
import { Link, Route, Routes, useSearchParams } from "react-router-dom"
import { decodeCollection, dolls, emptyCollection, encodeCollection, STORAGE_KEY, type Collection } from "./collection"
import { Button } from "./components/ui/button"
import DollCard from "./DollCard"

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
    setCollection((current) => {
      const owned = current.owned.map((value, i) => (i === index && patch.owned !== undefined ? patch.owned : value))
      return {
        levels: current.levels.map((level, i) => {
          if (i !== index) {
            return level
          }

          if (!owned[i]) {
            return 0
          }

          return patch.level ?? level
        }),
        owned,
      }
    })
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
            return (
              <DollCard
                key={"doll-card-" + index}
                index={index}
                doll={doll}
                owned={collection.owned[index]}
                level={collection.levels[index]}
                updateDoll={updateDoll}
              />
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
