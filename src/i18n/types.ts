export type Locale = 'es' | 'en' | 'pt' | 'fr' | 'de' | 'ja'

export type ChipId =
  | 'all' | 'playdates' | 'health' | 'training' | 'barf' | 'memes'
  | 'travel' | 'costumes' | 'stairs' | 'puppies' | 'breeding' | 'parks' | 'senior' | 'tricks'

export type SubTabId =
  | 'recommended' | 'shorts_trending' | 'rating' | 'high_match' | 'new' | 'playdates_ba'

export interface Translations {
  nav: {
    chats: string
    discover: string
    contacts: string
    ranking: string
    profile: string
    shop: string
    map: string
  }
  search: {
    chats: string
    discover: string
    contacts: string
    ranking: string
    profile: string
    shop: string
    map: string
    default: string
  }
  empty: {
    chatsTitle: string
    chatsSubtitle: string
    contactsTitle: string
    contactsSubtitle: string
    rankingTitle: string
    rankingSubtitle: string
    profileTitle: string
    profileSubtitle: string
    goDiscover: string
  }
  discover: {
    hero: string
    heroSub: string
    filters: string
    searchPlaceholder: string
    searchBtn: string
    noUsers: string
    noUsersSub: string
    sortBy: string
    noShorts: string
    worldQueryDefault: string
    clearFilters: string
    filtersCleared: string
    filtersActive: string
  }
  sort: {
    rating: string
    active: string
    interests: string
  }
  chips: Record<ChipId, string>
  subtabs: Record<SubTabId, string>
  actions: {
    bark: string
    inGang: string
    chat: string
    viewShorts: string
    back: string
    close: string
    like: string
    viewProfile: string
    goDiscover: string
    recordShort: string
    searchCountries: string
    allCountries: string
    allLanguages: string
    country: string
    language: string
  }
  toast: {
    contactAdded: string
    ratingSent: string
    chatStarted: string
    profileSaved: string
    shortPublished: string
    likeSent: string
    contactRemoved: string
    localeChanged: string
    countryFilter: string
    countryCleared: string
  }
  status: {
    online: string
    offline: string
    activeNow: string
  }
  logo: {
    tagline: string
  }
  gang: {
    empty: string
    emptySub: string
    count: string
    noResults: string
  }
  chats: {
    empty: string
    emptySub: string
    noResults: string
    noMessages: string
    writeMessage: string
    send: string
  }
  cards: {
    compat: string
    verified: string
    reviews: string
    noReviews: string
    vaccinated: string
    notVaccinated: string
  }
  profile: {
    edit: string
    save: string
    myDog: string
    ownerBio: string
    interests: string
    spokenLanguages: string
    gang: string
    rating: string
    interestsCount: string
    yourCountry: string
    city: string
    gallery: string
    noResults: string
  }
  dog: {
    size: string
    color: string
    age: string
    sex: string
    vaccinated: string
    pending: string
    years: string
    male: string
    female: string
    sizeMini: string
    sizeStandard: string
    sizeKaninchen: string
  }
  ranking: {
    yourRank: string
    reviews: string
    topVerified: string
    noResults: string
  }
  shorts: {
    videos: string
    views: string
  }
  userProfile: {
    title: string
    ownerBio: string
    interests: string
    languages: string
    rateTitle: string
    commentPlaceholder: string
    submitRating: string
    updateRating: string
    communityReviews: string
    reviewsShort: string
    removeFromGang: string
  }
  fab: {
    record: string
    publish: string
    retry: string
    tapRecord: string
    tapStop: string
    startingCamera: string
    publishTitle: string
    you: string
    errors: {
      browserUnsupported: string
      recordingUnavailable: string
      cameraPermission: string
      cameraNotReady: string
      recordingFailed: string
      recordingError: string
      emptyRecording: string
    }
  }
  countrySelector: {
    countriesAvailable: string
    noCountriesFound: string
  }
  meta: {
    description: string
  }
  welcome: {
    title: string
    subtitle: string
    cta: string
    share: string
    demoNote: string
    features: { icon: string; text: string }[]
  }
  footer: {
    tagline: string
    share: string
    privacy: string
    terms: string
  }
  legal: {
    privacy: LegalDoc
    terms: LegalDoc
  }
  toastShare: {
    copied: string
    failed: string
  }
}

export interface LegalDoc {
  title: string
  updated: string
  sections: { heading: string; body: string }[]
}