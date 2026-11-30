import type { Language } from "./text"

/** Doll Metadata for management purpose. */
type DollCatalogEntry = {
  /** Stable display and collection-state position. */
  index: number
  /** URL of the doll portrait relative to the site base path. */
  imagePath: string
  /** Doll display name indexed by interface language. */
  name: Record<Language, string>
}

const catalog: DollCatalogEntry[] = [
  { index: 0, imagePath: "./dolls/Avatar_Agent.png", name: { en: "Agent", zh: "" } },
  { index: 1, imagePath: "./dolls/Avatar_Alva.png", name: { en: "Alva", zh: "" } },
  { index: 2, imagePath: "./dolls/Avatar_Andoris.png", name: { en: "Andoris", zh: "" } },
  { index: 3, imagePath: "./dolls/Avatar_Asteria.png", name: { en: "Asteria", zh: "" } },
  { index: 4, imagePath: "./dolls/Avatar_Balthilde.png", name: { en: "Balthilde", zh: "" } },
  { index: 5, imagePath: "./dolls/Avatar_Basti.png", name: { en: "Basti", zh: "" } },
  { index: 6, imagePath: "./dolls/Avatar_Biyoca.png", name: { en: "Biyoca", zh: "" } },
  { index: 7, imagePath: "./dolls/Avatar_Cecilia.png", name: { en: "Cecilia", zh: "" } },
  { index: 8, imagePath: "./dolls/Avatar_Centaureissi.png", name: { en: "Centaureissi", zh: "" } },
  { index: 9, imagePath: "./dolls/Avatar_Charolic.png", name: { en: "Charolic", zh: "" } },
  { index: 10, imagePath: "./dolls/Avatar_Cheeta.png", name: { en: "Cheeta", zh: "" } },
  { index: 11, imagePath: "./dolls/Avatar_Cheyanne.png", name: { en: "Cheyanne", zh: "" } },
  { index: 12, imagePath: "./dolls/Avatar_Clukay.png", name: { en: "Clukay", zh: "" } },
  { index: 13, imagePath: "./dolls/Avatar_Colphne.png", name: { en: "Colphne", zh: "" } },
  { index: 14, imagePath: "./dolls/Avatar_ColphneDoppelgaenger.png", name: { en: "Colphne Doppelgänger", zh: "" } },
  { index: 15, imagePath: "./dolls/Avatar_Daiyan.png", name: { en: "Daiyan", zh: "" } },
  { index: 16, imagePath: "./dolls/Avatar_Destroyer.png", name: { en: "Destroyer", zh: "" } },
  { index: 17, imagePath: "./dolls/Avatar_Dusevnyj.png", name: { en: "Dusevnyj", zh: "" } },
  { index: 18, imagePath: "./dolls/Avatar_Eagletta.png", name: { en: "Eagletta", zh: "" } },
  { index: 19, imagePath: "./dolls/Avatar_Faelynn.png", name: { en: "Faelynn", zh: "" } },
  { index: 20, imagePath: "./dolls/Avatar_Faye.png", name: { en: "Faye", zh: "" } },
  { index: 21, imagePath: "./dolls/Avatar_Florence.png", name: { en: "Florence", zh: "" } },
  { index: 22, imagePath: "./dolls/Avatar_Groza.png", name: { en: "Groza", zh: "" } },
  { index: 23, imagePath: "./dolls/Avatar_Harpsy.png", name: { en: "Harpsy", zh: "" } },
  { index: 24, imagePath: "./dolls/Avatar_Helen.png", name: { en: "Helen", zh: "" } },
  { index: 25, imagePath: "./dolls/Avatar_Igla.png", name: { en: "Igla", zh: "" } },
  { index: 26, imagePath: "./dolls/Avatar_Jiangyu.png", name: { en: "Jiangyu", zh: "" } },
  { index: 27, imagePath: "./dolls/Avatar_Koleda.png", name: { en: "Koleda", zh: "" } },
  { index: 28, imagePath: "./dolls/Avatar_Ksenia.png", name: { en: "Ksenia", zh: "" } },
  { index: 29, imagePath: "./dolls/Avatar_Kuro.png", name: { en: "Kuro", zh: "" } },
  { index: 30, imagePath: "./dolls/Avatar_Lene.png", name: { en: "Lene", zh: "" } },
  { index: 31, imagePath: "./dolls/Avatar_Lenna.png", name: { en: "Lenna", zh: "" } },
  { index: 32, imagePath: "./dolls/Avatar_Leva.png", name: { en: "Leva", zh: "" } },
  { index: 33, imagePath: "./dolls/Avatar_Lewis.png", name: { en: "Lewis", zh: "" } },
  { index: 34, imagePath: "./dolls/Avatar_Lind.png", name: { en: "Lind", zh: "" } },
  { index: 35, imagePath: "./dolls/Avatar_Littara.png", name: { en: "Littara", zh: "" } },
  { index: 36, imagePath: "./dolls/Avatar_Liushih.png", name: { en: "Liushih", zh: "" } },
  { index: 37, imagePath: "./dolls/Avatar_Loreley.png", name: { en: "Loreley", zh: "" } },
  { index: 38, imagePath: "./dolls/Avatar_Lotta.png", name: { en: "Lotta", zh: "" } },
  { index: 39, imagePath: "./dolls/Avatar_Macqiato.png", name: { en: "Macqiato", zh: "" } },
  { index: 40, imagePath: "./dolls/Avatar_Mishty.png", name: { en: "Mishty", zh: "" } },
  { index: 41, imagePath: "./dolls/Avatar_Mityl.png", name: { en: "Mityl", zh: "" } },
  { index: 42, imagePath: "./dolls/Avatar_Mosinnagant.png", name: { en: "Mosinnagant", zh: "" } },
  { index: 43, imagePath: "./dolls/Avatar_Nagant.png", name: { en: "Nagant", zh: "" } },
  { index: 44, imagePath: "./dolls/Avatar_Nemesis.png", name: { en: "Nemesis", zh: "" } },
  { index: 45, imagePath: "./dolls/Avatar_NemesisGnosis.png", name: { en: "Nemesis Gnosis", zh: "" } },
  { index: 46, imagePath: "./dolls/Avatar_Nikketa.png", name: { en: "Nikketa", zh: "" } },
  { index: 47, imagePath: "./dolls/Avatar_OTs14.png", name: { en: "OTs-14", zh: "" } },
  { index: 48, imagePath: "./dolls/Avatar_Papasha.png", name: { en: "Papasha", zh: "" } },
  { index: 49, imagePath: "./dolls/Avatar_Peri.png", name: { en: "Peri", zh: "" } },
  { index: 50, imagePath: "./dolls/Avatar_Peritya.png", name: { en: "Peritya", zh: "" } },
  { index: 51, imagePath: "./dolls/Avatar_Phaetusa.png", name: { en: "Phaetusa", zh: "" } },
  { index: 52, imagePath: "./dolls/Avatar_Qiongjiu.png", name: { en: "Qiongjiu", zh: "" } },
  { index: 53, imagePath: "./dolls/Avatar_Qiuhua.png", name: { en: "Qiuhua", zh: "" } },
  { index: 54, imagePath: "./dolls/Avatar_Robella.png", name: { en: "Robella", zh: "" } },
  { index: 55, imagePath: "./dolls/Avatar_Sabrina.png", name: { en: "Sabrina", zh: "" } },
  { index: 56, imagePath: "./dolls/Avatar_Sakura.png", name: { en: "Sakura", zh: "" } },
  { index: 57, imagePath: "./dolls/Avatar_Sextans.png", name: { en: "Sextans", zh: "" } },
  { index: 58, imagePath: "./dolls/Avatar_Sharkry.png", name: { en: "Sharkry", zh: "" } },
  { index: 59, imagePath: "./dolls/Avatar_Soppo.png", name: { en: "Soppo", zh: "" } },
  { index: 60, imagePath: "./dolls/Avatar_Springfield.png", name: { en: "Springfield", zh: "" } },
  { index: 61, imagePath: "./dolls/Avatar_Suomi.png", name: { en: "Suomi", zh: "" } },
  { index: 62, imagePath: "./dolls/Avatar_Tololo.png", name: { en: "Tololo", zh: "" } },
  { index: 63, imagePath: "./dolls/Avatar_Ullrid.png", name: { en: "Ullrid", zh: "" } },
  { index: 64, imagePath: "./dolls/Avatar_Vector.png", name: { en: "Vector", zh: "" } },
  { index: 65, imagePath: "./dolls/Avatar_Vepley.png", name: { en: "Vepley", zh: "" } },
  { index: 66, imagePath: "./dolls/Avatar_Voymastina.png", name: { en: "Voymastina", zh: "" } },
  { index: 67, imagePath: "./dolls/Avatar_Welrod.png", name: { en: "Welrod", zh: "" } },
  { index: 68, imagePath: "./dolls/Avatar_YooHee.png", name: { en: "YooHee", zh: "" } },
  { index: 69, imagePath: "./dolls/Avatar_Zhaohui.png", name: { en: "Zhaohui", zh: "" } },
]

/** Display metadata for a doll discovered in the `/dolls` asset directory. */
export type Doll = DollCatalogEntry & {
  image: string
}

/** Catalog entries sorted by their stable display index. */
export const dollsCatalog: readonly DollCatalogEntry[] = [...catalog].sort((a, b) => a.index - b.index)
