/** Maximum selectable level for a doll. */
export const MAX_LEVEL = 6

/** Browser local-storage key used for the persisted collection. */
export const STORAGE_KEY = "gf2-box-collection"

/** Display metadata for a doll discovered in the `/dolls` asset directory. */
export type Doll = {
  name: string
  image: string
}

/**
 * Collection state indexed by doll position.
 *
 * `levels` and `owned` must contain one entry for every entry in {@link dolls}.
 */
export type Collection = {
  levels: number[]
  owned: boolean[]
}

// Discover all portrait images at build time and expose their resolved URLs.
const imageModules = import.meta.glob<string>("/dolls/*.png", {
  eager: true,
  query: "?url",
  import: "default",
})

/**
 * Alphabetically sorted doll metadata derived from `Avatar_*.png` filenames.
 *
 * The `Avatar_` prefix and `.png` extension are removed to create each name.
 */
export const dolls: Doll[] = Object.entries(imageModules)
  .map(([path, image]) => ({
    name: path
      .split("/")
      .pop()!
      .replace(/^Avatar_/, "")
      .replace(/\.png$/i, ""),
    image,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))

/** Creates a collection with every doll unowned and at level zero. */
export function emptyCollection(): Collection {
  return {
    levels: dolls.map(() => 0),
    owned: dolls.map(() => false),
  }
}

/**
 * Encodes a collection into the compact JSON format used by storage and shares.
 *
 * - `l` contains one digit per doll level.
 * - `o` contains the indexes of owned dolls.
 *
 * @param collection - Collection to serialize.
 * @returns A compact JSON string.
 */
export function encodeCollection(collection: Collection): string {
  return JSON.stringify({
    l: collection.levels.join(""),
    o: collection.owned.flatMap((owned, index) => (owned ? [index] : [])),
  })
}

/**
 * Parses and validates serialized collection data.
 *
 * @param value - JSON produced by {@link encodeCollection}.
 * @returns A collection with a complete, positional ownership array.
 * @throws When JSON is malformed or collection fields are outside the expected shape.
 */
export function decodeCollection(value: string): Collection {
  const parsed: unknown = JSON.parse(value)
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("l" in parsed) ||
    !("o" in parsed) ||
    typeof parsed.l !== "string" ||
    !Array.isArray(parsed.o) ||
    parsed.l.length !== dolls.length ||
    !/^[0-6]*$/.test(parsed.l) ||
    !parsed.o.every((index) => Number.isInteger(index) && index >= 0 && index < dolls.length)
  ) {
    throw new Error("The collection data is invalid.")
  }

  const owned = dolls.map(() => false)
  for (const index of parsed.o as number[]) owned[index] = true
  return {
    levels: [...parsed.l].map((level, index) => (owned[index] ? Number(level) : 0)),
    owned,
  }
}
