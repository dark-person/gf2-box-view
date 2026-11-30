/** Supported interface locales. */
export type Language = "en" | "zh"

/** Storage key for the user's preferred interface language. */
export const LANGUAGE_STORAGE_KEY = "gf2-box-view-language"

/** User-facing text and accessible labels, grouped by supported language. */
export const text = {
  en: {
    webpage: {
      title: "Girls' Frontline 2: Exilium Collection Tracker",
      description: "A shareable tracker for Girls' Frontline 2:Exilium.",
    },
    labels: {
      share: "Share",
      copied: "Copied",
      save: "Save",
      owned: "Owned",
      collected: "collected",
      language: "EN",
      switchLanguage: "繁體中文",
    },
    messages: {
      invalidShareLink: "This share link contains invalid collection data.",
      unreadableSavedCollection: "Your saved collection could not be read.",
      shareLinkCopied: "Share link copied to clipboard.",
      clipboardUnavailable: "Could not copy the link. Check your browser clipboard permissions.",
      collectionSaved: "Collection saved in this browser.",
      storageUnavailable: "Could not save your collection. Check your browser storage settings.",
      languagePreferenceUnavailable: "Language changed, but your preference could not be saved.",
    },
  },
  zh: {
    webpage: {
      title: "少女前線2:追放 健檢工具",
      description: "可分享的《少女前線2：追放》健檢工具",
    },
    labels: {
      share: "分享",
      copied: "已複製",
      save: "儲存",
      owned: "已擁有",
      collected: "已收集",
      language: "繁",
      switchLanguage: "English",
    },
    messages: {
      invalidShareLink: "分享連結無效。",
      unreadableSavedCollection: "無法讀取已儲存的資料。",
      shareLinkCopied: "分享連結已複製到剪貼簿。",
      clipboardUnavailable: "無法複製連結，請檢查瀏覽器的剪貼簿權限。",
      collectionSaved: "收藏資料已儲存於瀏覽器。",
      storageUnavailable: "無法儲存收藏資料，請檢查瀏覽器的儲存設定。",
      languagePreferenceUnavailable: "語言已切換，但無法儲存語言偏好設定。",
    },
  },
} as const

export const ariaText = {
  en: {
    actions: {
      share: "Copy share link",
      save: "Save collection",
      home: "Doll Index home",
      language: "Traditional Chinese",
    },
    dollCard: {
      decreaseLevelPrefix: "Decrease",
      increaseLevelPrefix: "Increase",
      levelSuffix: "level",
      markPrefix: "Mark",
      addPrefix: "Add",
      notOwnedSuffix: "as not owned",
      ownedSuffix: "as owned",
    },
  },
  zh: {
    actions: {
      share: "複製分享連結",
      save: "儲存",
      home: "首頁",
      language: "切換至英文",
    },
    dollCard: {
      decreaseLevelPrefix: "減少",
      increaseLevelPrefix: "增加",
      levelSuffix: "等級",
      markPrefix: "標記",
      addPrefix: "標記",
      notOwnedSuffix: "為未擁有",
      ownedSuffix: "為已擁有",
    },
  },
} as const

/**
 * Returns the complete translation bundle for the selected interface locale.
 *
 * @param language - One of the locales supported by {@link Language}.
 */
export function getText(language: Language) {
  return text[language]
}
