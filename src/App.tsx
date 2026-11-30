import { Check, Save, Share2 } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { Link, Route, Routes, useSearchParams } from "react-router-dom"
import { decodeCollection, dolls, emptyCollection, encodeCollection, STORAGE_KEY, type Collection } from "./collection"
import { Button } from "./components/ui/button"
import DollCard from "./DollCard"
import { ariaText, getText, LANGUAGE_STORAGE_KEY, type Language } from "./text"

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
 * Selects the saved locale, falling back to the browser's preferred language.
 */
function getInitialLanguage(): Language {
  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (savedLanguage === "en" || savedLanguage === "zh") {
      return savedLanguage
    }
  } catch {
    // Use the browser language if preferences are unavailable.
  }

  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"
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
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const text = getText(language)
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
        error: sharedState ? text.messages.invalidShareLink : text.messages.unreadableSavedCollection,
      }
    }
  })

  const [collection, setCollection] = useState(initialState.collection)
  const [notice, setNotice] = useState(initialState.error)
  const [copied, setCopied] = useState(false)

  const ownedCount = useMemo(() => collection.owned.filter(Boolean).length, [collection.owned])

  /*
   * Keep browser metadata in sync with the active locale after render.
   *
   * This updates the tab title, document language for assistive technology,
   * and description meta tag whenever the selected translation bundle changes.
   */
  useEffect(() => {
    document.title = text.webpage.title
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en"

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) {
      description.content = text.webpage.description
    }
  }, [language, text])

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
      setNotice(text.messages.shareLinkCopied)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setNotice(text.messages.clipboardUnavailable)
    }
  }

  /** Persists the current collection in this browser's local storage. */
  function saveCollection() {
    try {
      localStorage.setItem(STORAGE_KEY, encodeCollection(collection))
      setNotice(text.messages.collectionSaved)
    } catch {
      setNotice(text.messages.storageUnavailable)
    }
  }

  /** Switches locales and persists the preference without changing collection state. */
  function toggleLanguage() {
    const nextLanguage = language === "en" ? "zh" : "en"
    setLanguage(nextLanguage)
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage)
      setNotice("")
    } catch {
      setNotice(getText(nextLanguage).messages.languagePreferenceUnavailable)
    }
  }

  return (
    <main className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-white/[0.07] bg-[#101318]/95 backdrop-blur-xl">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 items-center gap-x-2 gap-y-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-y-0 sm:px-7">
          <Link
            to="/"
            className="col-span-2 text-left text-base font-semibold tracking-wide text-zinc-100 sm:col-span-1 sm:text-lg"
            aria-label={ariaText[language].actions.home}>
            {text.webpage.title}
          </Link>

          <div className="col-span-2 grid grid-cols-[1fr_auto_1fr] items-center sm:contents">
            <div className="col-start-2 whitespace-nowrap justify-self-center rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-400 sm:col-start-2 sm:row-start-1">
              <span className="font-semibold text-zinc-100">{ownedCount}</span>
              <span className="mx-1.5 text-zinc-600">/</span>
              {dolls.length} {text.labels.collected}
            </div>

            <div className="col-start-3 flex justify-self-end gap-2 sm:col-start-3 sm:row-start-1">
              <Button variant="secondary" onClick={toggleLanguage} aria-label={ariaText[language].actions.language}>
                {text.labels.language}
              </Button>
              <Button variant="secondary" onClick={shareCollection} aria-label={ariaText[language].actions.share}>
                {copied ? <Check size={16} /> : <Share2 size={16} />}
                <span className="hidden sm:inline">{copied ? text.labels.copied : text.labels.share}</span>
              </Button>
              <Button variant="secondary" onClick={saveCollection} aria-label={ariaText[language].actions.save}>
                <Save size={16} />
                <span className="hidden sm:inline">{text.labels.save}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-12 pt-8 sm:px-7 sm:pt-11">
        {notice && <output className="mb-4 text-sm text-amber-200/90">{notice}</output>}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {dolls.map((doll, index) => {
            return (
              <DollCard
                key={"doll-card-" + index}
                index={index}
                doll={doll}
                language={language}
                owned={collection.owned[index]}
                level={collection.levels[index]}
                updateDoll={updateDoll}
              />
            )
          })}
        </div>
      </section>
      <footer className="border-t border-white/[0.07] px-4 py-5 text-center text-xs text-zinc-500 sm:text-sm">
        Created by dark-person@2026
      </footer>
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
