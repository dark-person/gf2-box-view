import { MAX_LEVEL } from "./collection"
import { Button } from "./components/ui/button"
import type { Doll } from "./dolls"
import type { Language } from "./text"
import { ariaText, getText } from "./text"

type DollCardProps = {
  /** Position of the doll in the collection array. */
  index: number
  /** Doll metadata, including the display name and avatar image. */
  doll: Doll
  /** Locale used for the doll name and accessibility labels. */
  language: Language
  /** Whether the doll is currently in the user's collection. */
  owned: boolean
  /** Current displayed level of the owned doll. */
  level: number
  /**
   * Applies a partial collection update for the doll at the supplied index.
   *
   * @param index - Position of the doll in the collection array.
   * @param patch - Properties to update, such as owned or level.
   */
  updateDoll: (index: number, patch: Partial<{ level: number; owned: boolean }>) => void
}

/**
 * Renders a single doll card with owned-state controls and level adjustment.
 *
 * The card's full-image overlay toggles ownership. Level controls are available
 * only while the doll is owned and remain bounded to the collection level range.
 * Its display name and accessible control labels follow the selected language.
 */
function DollCard(props: Readonly<DollCardProps>) {
  // Keep the controlled values local for concise and consistent rendering checks.
  const owned = props.owned
  const level = props.level
  const language = props.language
  const text = getText(language)
  const name = props.doll.name[language]

  return (
    <article
      key={props.doll.index}
      className={`group overflow-hidden rounded-xl border bg-[#171a20] transition-colors ${
        owned ? "border-white/[0.09] hover:border-amber-300/30" : "border-white/[0.05] hover:border-white/[0.14]"
      }`}>
      <div className="relative aspect-square overflow-hidden bg-[#20242c]">
        <img
          src={props.doll.image}
          alt={name}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-300 group-hover:scale-[1.03] ${
            owned ? "" : "grayscale opacity-35"
          }`}
        />
        <button
          type="button"
          className="absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300"
          aria-label={`${owned ? ariaText[language].dollCard.markPrefix : ariaText[language].dollCard.addPrefix} ${name} ${owned ? ariaText[language].dollCard.notOwnedSuffix : ariaText[language].dollCard.ownedSuffix}`}
          aria-pressed={owned}
          onClick={() => props.updateDoll(props.index, { owned: !owned })}
        />
        {owned && (
          <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-[#101318]/75 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-amber-200 backdrop-blur">
            {text.labels.owned}
          </span>
        )}
      </div>
      <div className="px-2.5 pb-2.5 pt-2 sm:px-3">
        <h2 className="mb-2 truncate text-xs font-medium text-zinc-200 sm:text-sm">{name}</h2>

        {/* Bar for -/+ level of doll */}
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="control"
            className="shrink-0 rounded-md"
            aria-label={`${ariaText[language].dollCard.decreaseLevelPrefix} ${name} ${ariaText[language].dollCard.levelSuffix}`}
            disabled={!owned || level === 0}
            onClick={() => props.updateDoll(props.index, { level: level - 1 })}>
            −
          </Button>
          <div className="flex min-w-0 flex-1 items-center justify-center">
            <span
              className="text-sm tabular-nums text-zinc-300"
              aria-label={`${name} ${ariaText[language].dollCard.levelSuffix}`}>
              {level}
            </span>
          </div>
          <Button
            variant="ghost"
            size="control"
            className="shrink-0 rounded-md"
            aria-label={`${ariaText[language].dollCard.increaseLevelPrefix} ${name} ${ariaText[language].dollCard.levelSuffix}`}
            disabled={!owned || level === MAX_LEVEL}
            onClick={() => props.updateDoll(props.index, { level: level + 1 })}>
            +
          </Button>
        </div>
      </div>
    </article>
  )
}

export default DollCard
