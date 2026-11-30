export const text = {
  // For webpage title & description
  webpage: {
    title: "少女前線2:追放 健檢工具",
    description: "A shareable tracker for girl frontline exile.",
  },

  labels: {
    share: "Share",
    copied: "Copied",
    save: "Save",
    owned: "Owned",
    collected: "collected",
  },

  messages: {
    invalidShareLink: "This share link contains invalid collection data.",
    unreadableSavedCollection: "Your saved collection could not be read.",
    shareLinkCopied: "Share link copied to clipboard.",
    clipboardUnavailable: "Could not copy the link. Check your browser clipboard permissions.",
    collectionSaved: "Collection saved in this browser.",
    storageUnavailable: "Could not save your collection. Check your browser storage settings.",
  },
} as const

export const ariaText = {
  actions: {
    share: "Copy share link",
    save: "Save collection",
    home: "Doll Index home",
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
} as const
