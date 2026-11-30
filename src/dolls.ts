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
  { index: 1, imagePath: "./dolls/Avatar_Groza.png", name: { en: "Groza", zh: "閃電" } },
  { index: 2, imagePath: "./dolls/Avatar_Nemesis.png", name: { en: "Nemesis", zh: "納美西絲" } },
  { index: 3, imagePath: "./dolls/Avatar_Charolic.png", name: { en: "Charolic", zh: "克羅麗科" } },
  { index: 4, imagePath: "./dolls/Avatar_Colphne.png", name: { en: "Colphne", zh: "寇爾芙" } },
  { index: 5, imagePath: "./dolls/Avatar_Vepley.png", name: { en: "Vepley", zh: "維普蕾" } },
  { index: 6, imagePath: "./dolls/Avatar_Peritya.png", name: { en: "Peritya", zh: "佩里緹亞" } },
  { index: 7, imagePath: "./dolls/Avatar_Sharkry.png", name: { en: "Sharkry", zh: "夏克里" } },
  { index: 8, imagePath: "./dolls/Avatar_Cheeta.png", name: { en: "Cheeta", zh: "奇塔" } },
  { index: 9, imagePath: "./dolls/Avatar_Tololo.png", name: { en: "Tololo", zh: "托洛洛" } },
  { index: 10, imagePath: "./dolls/Avatar_Sabrina.png", name: { en: "Sabrina", zh: "塞布麗娜" } },
  { index: 11, imagePath: "./dolls/Avatar_Nagant.png", name: { en: "Nagant", zh: "納甘" } },
  { index: 12, imagePath: "./dolls/Avatar_Qiongjiu.png", name: { en: "Qiongjiu", zh: "瓊玖" } },
  { index: 13, imagePath: "./dolls/Avatar_Daiyan.png", name: { en: "Daiyan", zh: "黛煙" } },
  { index: 14, imagePath: "./dolls/Avatar_Mosinnagant.png", name: { en: "Mosinnagant", zh: "莫辛納甘" } },
  { index: 15, imagePath: "./dolls/Avatar_Ksenia.png", name: { en: "Ksenia", zh: "科謝尼婭" } },
  { index: 16, imagePath: "./dolls/Avatar_Littara.png", name: { en: "Littara", zh: "莉塔拉" } },
  { index: 17, imagePath: "./dolls/Avatar_Centaureissi.png", name: { en: "Centaureissi", zh: "桑朵莉希" } },
  { index: 18, imagePath: "./dolls/Avatar_Lenna.png", name: { en: "Lenna", zh: "萊娜" } },
  { index: 19, imagePath: "./dolls/Avatar_Jiangyu.png", name: { en: "Jiangyu", zh: "絳雨" } },
  { index: 20, imagePath: "./dolls/Avatar_Macqiato.png", name: { en: "Macqiato", zh: "瑪綺朵" } },
  { index: 21, imagePath: "./dolls/Avatar_Ullrid.png", name: { en: "Ullrid", zh: "烏爾麗德" } },
  { index: 22, imagePath: "./dolls/Avatar_Lotta.png", name: { en: "Lotta", zh: "洛塔" } },
  { index: 23, imagePath: "./dolls/Avatar_Suomi.png", name: { en: "Suomi", zh: "索米" } },
  { index: 24, imagePath: "./dolls/Avatar_Dusevnyj.png", name: { en: "Dusevnyj", zh: "杜莎妮" } },
  { index: 25, imagePath: "./dolls/Avatar_Zhaohui.png", name: { en: "Zhaohui", zh: "朝暉" } },
  { index: 26, imagePath: "./dolls/Avatar_Papasha.png", name: { en: "Papasha", zh: "波波沙" } },
  { index: 27, imagePath: "./dolls/Avatar_Clukay.png", name: { en: "Clukay", zh: "可露凱" } },
  { index: 28, imagePath: "./dolls/Avatar_Mishty.png", name: { en: "Mishty", zh: "米什緹" } },
  { index: 29, imagePath: "./dolls/Avatar_Vector.png", name: { en: "Vector", zh: "維克托" } },
  { index: 30, imagePath: "./dolls/Avatar_Biyoca.png", name: { en: "Biyoca", zh: "比悠卡" } },
  { index: 31, imagePath: "./dolls/Avatar_Andoris.png", name: { en: "Andoris", zh: "安朵絲" } },
  { index: 32, imagePath: "./dolls/Avatar_Springfield.png", name: { en: "Springfield", zh: "春田" } },
  { index: 33, imagePath: "./dolls/Avatar_Faye.png", name: { en: "Faye", zh: "緋" } },
  { index: 34, imagePath: "./dolls/Avatar_Peri.png", name: { en: "Peri", zh: "佩莉" } },
  { index: 35, imagePath: "./dolls/Avatar_Qiuhua.png", name: { en: "Qiuhua", zh: "秋樺" } },
  { index: 36, imagePath: "./dolls/Avatar_YooHee.png", name: { en: "YooHee", zh: "幼熙" } },
  { index: 37, imagePath: "./dolls/Avatar_Nikketa.png", name: { en: "Nikketa", zh: "妮基塔" } },
  { index: 38, imagePath: "./dolls/Avatar_Leva.png", name: { en: "Leva", zh: "萊婭" } },
  { index: 39, imagePath: "./dolls/Avatar_Robella.png", name: { en: "Robella", zh: "洛貝拉" } },
  { index: 40, imagePath: "./dolls/Avatar_Lene.png", name: { en: "Lene", zh: "萊妮" } },
  { index: 41, imagePath: "./dolls/Avatar_Florence.png", name: { en: "Florence", zh: "芙洛倫" } },
  { index: 42, imagePath: "./dolls/Avatar_Lind.png", name: { en: "Lind", zh: "琳德" } },
  { index: 43, imagePath: "./dolls/Avatar_Alva.png", name: { en: "Alva", zh: "埃芙" } },
  { index: 44, imagePath: "./dolls/Avatar_Balthilde.png", name: { en: "Balthilde", zh: "巴希達" } },
  { index: 45, imagePath: "./dolls/Avatar_Voymastina.png", name: { en: "Voymastina", zh: "威瑪西娜" } },
  { index: 46, imagePath: "./dolls/Avatar_Lewis.png", name: { en: "Lewis", zh: "劉易斯" } },
  { index: 47, imagePath: "./dolls/Avatar_Helen.png", name: { en: "Helen", zh: "海倫" } },
  { index: 48, imagePath: "./dolls/Avatar_Phaetusa.png", name: { en: "Phaetusa", zh: "翡圖薩" } },
  { index: 49, imagePath: "./dolls/Avatar_Sakura.png", name: { en: "Sakura", zh: "櫻花" } },
  { index: 50, imagePath: "./dolls/Avatar_Loreley.png", name: { en: "Loreley", zh: "羅蕾萊" } },
  { index: 51, imagePath: "./dolls/Avatar_Harpsy.png", name: { en: "Harpsy", zh: "哈卜茜" } },
  { index: 52, imagePath: "./dolls/Avatar_Cheyanne.png", name: { en: "Cheyanne", zh: "夏安" } },
  { index: 53, imagePath: "./dolls/Avatar_Basti.png", name: { en: "Basti", zh: "貝絲蒂" } },
  { index: 54, imagePath: "./dolls/Avatar_Liushih.png", name: { en: "Liushih", zh: "劉蒔" } },
  { index: 55, imagePath: "./dolls/Avatar_Sextans.png", name: { en: "Sextans", zh: "六分儀" } },
  { index: 56, imagePath: "./dolls/Avatar_OTs14.png", name: { en: "OTs-14", zh: "OTs-14" } },
  { index: 57, imagePath: "./dolls/Avatar_Soppo.png", name: { en: "Soppo", zh: "索普" } },
  { index: 58, imagePath: "./dolls/Avatar_Mityl.png", name: { en: "Mityl", zh: "米蒂爾" } },
  { index: 59, imagePath: "./dolls/Avatar_Welrod.png", name: { en: "Welrod", zh: "維爾德" } },
  { index: 60, imagePath: "./dolls/Avatar_Faelynn.png", name: { en: "Faelynn", zh: "芙鈴" } },
  { index: 61, imagePath: "./dolls/Avatar_Koleda.png", name: { en: "Koleda", zh: "克萊妲" } },
]

/** Display metadata for a doll discovered in the `/dolls` asset directory. */
export type Doll = DollCatalogEntry & {
  image: string
}

/** Catalog entries sorted by their stable display index. */
export const dollsCatalog: readonly DollCatalogEntry[] = [...catalog].sort((a, b) => a.index - b.index)
