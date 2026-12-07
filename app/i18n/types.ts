// The shape every language must fill in. TypeScript fails the build if a language
// is missing a key, and test/i18n.test.ts checks placeholders and empty strings.

export type Card = { title: string; detail: string };

/** Small interface text: menus, footer and the two forms. Sent to client components. */
export type UiMessages = {
  nav: {
    home: string;
    services: string;
    products: string;
    more: string;
    contact: string;
    about: string;
    getSupport: string;
    /** Privacy and Terms are English-only, so their labels say so. */
    privacy: string;
    terms: string;
    language: string;
  };
  footer: {
    tagline: string;
    products: string;
    company: string;
    legal: string;
    rights: string;
  };
  contact: {
    defaultTrigger: string;
    eyebrow: string;
    title: string;
    close: string;
    intro: string;
    name: string;
    email: string;
    service: string;
    servicePlaceholder: string;
    /** Same order as the services list. The value sent to the server stays English. */
    serviceLabels: string[];
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    sent: string;
    failed: string;
    failedRetry: string;
    nextStepsLabel: string;
    steps: [string, string, string];
  };
  support: {
    name: string;
    email: string;
    product: string;
    productPlaceholder: string;
    productOther: string;
    subject: string;
    subjectPlaceholder: string;
    describe: string;
    whatHappened: string;
    messagePlaceholder: string;
    pasteTip: string;
    screenshots: string;
    screenshotsOptional: string;
    addScreenshots: string;
    screenshotAlt: string;
    files: string;
    filesOptional: string;
    addFiles: string;
    getLogs: string;
    logPickerType: string;
    logHint: string;
    logHintSelectProduct: string;
    logHelpTitle: string;
    logHelp: string;
    /** The Settings and Export logs words each app shows, by product name. */
    appTerms: Record<'PinchPDF' | 'NoDupe', { settings: string; exportLogs: string }>;
    dismissTip: string;
    logAttached: string;
    notLogExport: string;
    remove: string;
    sizeSummary: string;
    send: string;
    sending: string;
    sent: string;
    failed: string;
    failedRetry: string;
    errNotScreenshot: string;
    errTooLarge: string;
    errMaxScreenshots: string;
    errTotal: string;
    errBlocked: string;
    errMaxFiles: string;
  };
};

export type ProductText = {
  category: string;
  platform: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  shortPitch: string;
  moat: { title: string; detail: string; proofLabel: string };
  metrics: { label: string; value: string }[];
  highlights: string[];
  workflow: { title: string; detail: string }[];
  proof: string[];
  audience: string[];
  page: {
    eyebrow: string;
    promise: string;
    marketTitle: string;
    marketCopy: string;
    advantageTitle: string;
    advantageCopy: string;
    individualUse: { title: string; intro: string; points: string[] };
    businessUse: { title: string; intro: string; points: string[] };
    comparison: Card[];
    coverage: Card[];
    scanModes?: {
      eyebrow?: string;
      actionLabel?: string;
      title: string;
      intro: string;
      modes: { name: string; label: string; detail: string }[];
    };
    getStarted?: { eyebrow: string; title: string; copy: string; points: string[] };
    heroSlides?: { eyebrow: string; headline: string; copy: string }[];
    finalTitle: string;
    finalCopy: string;
  };
};

export type ProductsMessages = Record<'nodupe' | 'pinchpdf', ProductText>;

export type PagesMessages = {
  site: {
    title: string;
    description: string;
    ogDescription: string;
  };
  /** The six service areas, in the same order as company-data. */
  services: Card[];
  home: {
    navAria: string;
    eyebrow: string;
    h1: string;
    lede: string;
    seeWhatWeDo: string;
    discuss: string;
    strengthsAria: string;
    strengths: { label: string; detail: string }[];
    servicesEyebrow: string;
    servicesTitle: string;
    servicesIntro: string;
    howEyebrow: string;
    howTitle: string;
    howIntro: string;
    steps: Card[];
    productsEyebrow: string;
    productsTitle: string;
    productsIntro: string;
    openProduct: string;
    positionEyebrow: string;
    positionTitle: string;
    positionIntro: string;
    footerTitle: string;
    preview: {
      aria: string;
      focus: string;
      focusValue: string;
      proof: string;
      proofValue: string;
      map: string;
      mapText: string;
      build: string;
      buildText: string;
      operate: string;
      operateText: string;
    };
  };
  about: {
    title: string;
    description: string;
    ogDescription: string;
    schemaDescription: string;
    navAria: string;
    eyebrow: string;
    h1: string;
    intro: string;
    factsAria: string;
    location: string;
    locationValue: string;
    contact: string;
    focusEyebrow: string;
    focusTitle: string;
    focusText: string;
    principlesEyebrow: string;
    principlesTitle: string;
    principles: Card[];
    ctaEyebrow: string;
    ctaTitle: string;
  };
  support: {
    title: string;
    description: string;
    ogDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    asideAria: string;
    asideTitle: string;
    tips: string[];
    emailLead: string;
  };
  product: {
    navAria: string;
    factsAria: string;
    discuss: string;
    getFromStore: string;
    storeNote: string;
    openStoreApp: string;
    seeUseCases: string;
    defaultModesEyebrow: string;
    defaultModesAction: string;
    theProduct: string;
    whyTechnowiz: string;
    useEyebrow: string;
    useTitle: string;
    betterEyebrow: string;
    betterTitle: string;
    coversEyebrow: string;
    coversTitle: string;
    workflowEyebrow: string;
    workflowTitle: string;
    proofEyebrow: string;
    proofTitle: string;
    fitEyebrow: string;
    fitTitle: string;
    visualPdf: {
      aria: string;
      original: string;
      optimized: string;
      caption: string;
      captionText: string;
    };
    visualNodupe: {
      aria: string;
      exact: string;
      similar: string;
      deep: string;
      duplicates: string;
      duplicatesValue: string;
      similarMedia: string;
      similarMediaValue: string;
      deepReview: string;
      deepReviewValue: string;
      caption: string;
      captionText: string;
    };
  };
};
