export type Product = {
  slug: string;
  path: string;
  name: string;
  category: string;
  platform: string;
  icon: string;
  /** PNG used for link previews (Open Graph, X) and structured data. Social crawlers do not render SVG. */
  socialImage: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  shortPitch: string;
  longPitch: string;
  moat: {
    title: string;
    detail: string;
    against: string;
    proofLabel: string;
  };
  cta: string;
  /** Microsoft Store listing. `url` is the web page (works in any browser); `deepLink` opens the Store app on Windows. */
  store?: { url: string; deepLink: string };
  metrics: { label: string; value: string }[];
  highlights: string[];
  workflow: { step: string; title: string; detail: string }[];
  proof: string[];
  audience: string[];
  page: {
    eyebrow: string;
    promise: string;
    marketTitle: string;
    marketCopy: string;
    advantageTitle: string;
    advantageCopy: string;
    individualUse: {
      title: string;
      intro: string;
      points: string[];
    };
    businessUse: {
      title: string;
      intro: string;
      points: string[];
    };
    comparison: { title: string; detail: string }[];
    coverage: { title: string; detail: string }[];
    /** Mode cards. `eyebrow` and `actionLabel` default to the scan-mode wording NoDupe uses. */
    scanModes?: {
      eyebrow?: string;
      actionLabel?: string;
      title: string;
      intro: string;
      modes: { name: string; label: string; detail: string }[];
    };
    outcomes: { title: string; detail: string }[];
    /** How to start: the free trial and the licenses. Shown above the closing banner. */
    getStarted?: { eyebrow: string; title: string; copy: string; points: string[] };
    heroSlides?: { eyebrow: string; headline: string; copy: string }[];
    finalTitle: string;
    finalCopy: string;
  };
  visual: 'nodupe' | 'pdf';
};

export const products: Product[] = [
  {
    slug: 'nodupe',
    path: '/nodupe',
    name: 'NoDupe',
    category: 'Duplicate file cleaner',
    platform: 'Windows desktop',
    icon: '/nodupe-n1c-light-bg.svg',
    socialImage: '/nodupe-product-icon.png',
    seoTitle: 'NoDupe duplicate file cleaner for Windows',
    seoDescription:
      'NoDupe finds duplicate and similar files on Windows, merges folders with a plan you review first, and cleans with a Recycle Bin and undo safety net. Free trial.',
    keywords: [
      'NoDupe',
      'duplicate file cleaner',
      'duplicate file finder for Windows',
      'photo duplicate cleaner',
      'backup drive cleanup software',
      'file consolidation tool',
      'find similar photos',
      'merge folders safely',
      'safe duplicate removal',
    ],
    headline: 'Find duplicate files without turning cleanup into guesswork.',
    shortPitch:
      'NoDupe finds exact duplicates, similar files and edited photos, then helps you clean up or merge folders with a plan you review first.',
    longPitch:
      'NoDupe is a Windows duplicate cleaner for real file mess: copied folders, photos, videos, music, documents, archives, old drives, and backup sprawl. It starts with fast exact duplicate detection, adds similarity checks where they help, and offers deeper analysis for harder cases. Consolidate Folders merges backups into one library with a plan you review before anything changes.',
    moat: {
      title: 'Find duplicates, compare similar files, and clean with review.',
      detail:
        'NoDupe is built for people who need more than a list of matching filenames. It finds byte-for-byte duplicates, flags similar media and documents, explains why a file is recommended to keep, and keeps cleanup decisions reviewable.',
      against:
        'Many duplicate cleaners focus on a quick scan and delete flow. That can miss similar files, edited documents, re-encoded media, or the safety questions users face before cleanup.',
      proofLabel: 'Exact, Similar, and Deep detection',
    },
    cta: 'Review NoDupe',
    store: {
      url: 'https://apps.microsoft.com/detail/9N99SWHGMPCZ',
      deepLink: 'ms-windows-store://pdp/?productid=9N99SWHGMPCZ',
    },
    metrics: [
      { label: 'Detection modes', value: 'Exact, Similar, Deep' },
      { label: 'Best for', value: 'Photos, media, documents, backups' },
      { label: 'Cleanup model', value: 'Review first, recover if needed' },
    ],
    highlights: [
      'Find byte-for-byte duplicates fast with Exact mode, then go deeper with Similar and Deep',
      'Spot similar and edited photos, re-encoded audio and video, and documents with the same content',
      'Merge messy backups into one library with Consolidate Folders and a plan you review first',
      'Review previews, file details, and keep recommendations that explain why before cleanup',
      'Clean photos, videos, music, documents, ZIP archives, junk files, and empty folders',
      'Use Recycle Bin, optional Guaranteed Undo, history, and audit logs for safer cleanup',
    ],
    workflow: [
      {
        step: '01',
        title: 'Choose the scan depth',
        detail:
          'Use Exact for the fastest duplicate check, Similar for photos, audio, and documents, or Deep when the library needs the most careful analysis.',
      },
      {
        step: '02',
        title: 'Review what was found',
        detail:
          'NoDupe groups duplicates and similar files, shows previews, explains the detection method, and recommends what to keep.',
      },
      {
        step: '03',
        title: 'Clean with a fallback',
        detail:
          'Move files to the Recycle Bin by default, use optional Guaranteed Undo for higher-risk cleanup, and review history later if needed.',
      },
    ],
    proof: [
      'Exact mode uses full-file matching to identify files that are truly the same.',
      'Similar mode adds visual-image, audio, and document-content matching for files that changed format, size, or encoding.',
      'Deep mode adds video-frame similarity, edited document detection, photos that were rotated, mirrored, cropped, or straightened, looser near-duplicate review, and optional Photo Quality Review.',
      'Edited photos are labelled Rotated, Mirrored, Cropped, Tilted, or Wider, and are never selected for deletion automatically.',
      'Keep recommendations are explained with named reasons such as better resolution, cleaner filename, larger file, older date, or path order.',
      'Cleanup uses Recycle Bin by default, optional VSS-based Guaranteed Undo, persisted history, crash diagnostics, and local action logs.',
      'Business use can include exportable audit records for delete and restore activity.',
    ],
    audience: [
      'Home users consolidating old drives and phone imports',
      'Creators cleaning photo, video, and audio libraries',
      'Small teams needing reviewable cleanup and audit exports',
    ],
    page: {
      eyebrow: 'NoDupe for safer file cleanup',
      promise:
        'NoDupe is primarily a duplicate cleaner. It also gives users a deeper way to explore similar photos, re-encoded media, edited documents, archives, and backup folders when exact matching is not enough.',
      marketTitle: 'Duplicate cleanup starts with exact matches, but real file libraries are messier than that.',
      marketCopy:
        'People rarely have one neat folder with obvious copies. They have old drives, phone imports, exported albums, renamed documents, re-encoded videos, ZIP archives, and backup folders with uncertain history. NoDupe covers the straightforward duplicate-cleaner job first, then gives stronger review tools for the files that need more judgment.',
      advantageTitle: 'NoDupe is built around finding better and keeping better.',
      advantageCopy:
        'Exact, Similar, and Deep modes share the same scanning pipeline and caches, so users can start fast and go deeper when needed. The app explains what it found, why a file is recommended to keep, and where analysis was limited by file format or machine support.',
      individualUse: {
        title: 'For personal storage cleanup',
        intro:
          'NoDupe helps people clean everyday file clutter without losing the photos, videos, music, documents, and backups they actually care about.',
        points: [
          'Find exact duplicate downloads, copied folders, and repeated media files.',
          'Spot similar photos or documents that are not byte-for-byte identical.',
          'Preview files, compare details, and choose what to keep before cleanup.',
        ],
      },
      businessUse: {
        title: 'For business file libraries',
        intro:
          'NoDupe gives teams a more controlled way to review project folders, client handovers, shared drives, archived work, and repeated backups.',
        points: [
          'Use Consolidate Folders to merge a library into one destination, with a plan to review before anything is copied or removed.',
          'See what is already safe, what needs copying, and what needs a decision before action.',
          'Use local history, recovery paths, and audit exports where cleanup needs a record.',
        ],
      },
      comparison: [
        {
          title: 'Starts with true duplicate cleaning',
          detail:
            'Exact mode is built for the core job: find files that are truly identical and help users remove redundant copies.',
        },
        {
          title: 'Goes deeper when exact is not enough',
          detail:
            'Similar mode helps with resized images, re-encoded audio, and same-content documents. Deep adds video-frame matches, edited document versions, and rotated, mirrored, or cropped photos.',
        },
        {
          title: 'Makes safety part of the product',
          detail:
            'NoDupe pairs detection with previews, keep reasons, protected workflows, Recycle Bin cleanup, optional Guaranteed Undo, and audit-friendly records.',
        },
      ],
      coverage: [
        {
          title: 'Exact duplicate files',
          detail:
            'Fast duplicate detection using file size, partial checks, and full-file hashes.',
        },
        {
          title: 'Similar photos and media',
          detail:
            'Similar mode checks images and audio that may have been resized, renamed, or re-encoded. Deep adds video clips and photos that were rotated, mirrored, cropped, or straightened.',
        },
        {
          title: 'Documents and revisions',
          detail:
            'Document content matching across PDFs, Office files, text formats, and deeper edited-version analysis.',
        },
        {
          title: 'Archives, junk, and workflows',
          detail:
            'ZIP duplicate scanning, junk and empty-folder cleanup, Explorer right-click, scheduled scans, cloud-synced folders, and Consolidate Folders.',
        },
      ],
      scanModes: {
        title: 'Three ways to look at the same file mess',
        intro:
          'NoDupe lets users start with the clean duplicate-cleaner job and move deeper only when the files deserve more review.',
        modes: [
          {
            name: 'Exact',
            label: 'Fast duplicate cleanup',
            detail:
              'Find files that are truly identical. Best for downloads, copied folders, repeated exports, and obvious storage waste.',
          },
          {
            name: 'Similar',
            label: 'Everyday near-match review',
            detail:
              'Explore similar photos, same-content documents, and re-encoded audio where the file changed but the content may be the same.',
          },
          {
            name: 'Deep',
            label: 'Exploratory analysis',
            detail:
              'Go further into video-frame similarity, edited document versions, and photos that were rotated, mirrored, or cropped. Optional Photo Quality Review helps you pick the best photo to keep.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Get started',
        title: 'Try it free, then choose a license',
        copy:
          'NoDupe starts with a free trial that includes scans in every mode. To keep scanning, buy a license on technowizsolutions.com. The Microsoft Store copy is free to install, and the license is what keeps it going after the trial.',
        points: [
          'The trial gives you five Exact, three Similar, and one Deep scan. The first scan asks for your name and email once, and that one step needs an internet connection.',
          'An Individual license is for one person. A Business license is for an organization and adds an exportable audit log of deletes and restores.',
          'After a license key is activated, NoDupe works offline. The app is available in English, German, French, Spanish, Italian, Japanese, and Korean.',
        ],
      },
      outcomes: [
        {
          title: 'Trusted folders stay protected',
          detail:
            'Master locations are treated as the library to preserve, not another place to casually clean.',
        },
        {
          title: 'Cleanup becomes explainable',
          detail:
            'Users see whether files are safe to remove, missing from the library, better copied first, or need review.',
        },
        {
          title: 'Actions can be reviewed later',
          detail:
            'History, recovery options, and audit records support serious cleanup work where proof matters.',
        },
      ],
      heroSlides: [
        {
          eyebrow: 'NoDupe duplicate cleaner',
          headline: 'Find duplicate files without guesswork.',
          copy:
            'Start with the core cleanup job: find true duplicate files across folders, drives, photos, videos, music, documents, archives, and backups.',
        },
        {
          eyebrow: 'Similarity and Deep analysis',
          headline: 'Find similar, edited, and re-encoded files.',
          copy:
            'Use Similar and Deep modes to explore near-duplicate photos, re-encoded audio or video, same-content documents, edited revisions, and quality clues before deciding what to keep.',
        },
      ],
      finalTitle: 'Ready to turn file clutter into a trusted library?',
      finalCopy:
        'Use NoDupe when duplicate cleanup needs strong detection, clear review, and practical recovery.',
    },
    visual: 'nodupe',
  },
  {
    slug: 'pinchpdf',
    path: '/pinchpdf',
    name: 'PinchPDF',
    category: 'Local PDF optimizer',
    platform: 'Windows desktop',
    icon: '/pdf-compressor-p4e-light-bg.svg',
    socialImage: '/pdf-compressor-product-icon.png',
    seoTitle: 'PinchPDF local PDF optimizer for Windows',
    seoDescription:
      'PinchPDF makes PDFs smaller on your own Windows PC, shows every page side by side before you save, and can aim for a file size you choose. Free trial.',
    keywords: [
      'PinchPDF',
      'local PDF compressor',
      'PDF optimizer for Windows',
      'reduce PDF file size',
      'compress PDF to a target size',
      'compress scanned PDF',
      'compress PDF locally',
      'PDF compression software',
      'private PDF compressor',
    ],
    headline: 'Make PDFs smaller without uploading them or guessing settings.',
    shortPitch:
      'PinchPDF keeps documents on your computer, shows what is making a PDF large, and lets you compare the result page by page before saving. It can also aim for a file size you choose.',
    longPitch:
      'Most online PDF tools ask users to upload sensitive documents and hope the output is acceptable. PinchPDF is built for a safer workflow: open the file locally, understand what can be reduced, preview the actual output, and save only after review. When a form or an email sets a size limit, it can aim for that size and say up front how likely it is to get there.',
    moat: {
      title: 'Smaller files with a review step before save.',
      detail:
        'PinchPDF helps users reduce file size while keeping control over privacy, visual quality, and the final saved document.',
      against:
        'Many PDF tools hide the tradeoff behind a single upload-and-compress button.',
      proofLabel: 'Local preview-first compression',
    },
    cta: 'Review PinchPDF',
    store: {
      url: 'https://apps.microsoft.com/detail/9MV4LC02DKKF',
      deepLink: 'ms-windows-store://pdp/?productid=9MV4LC02DKKF',
    },
    metrics: [
      { label: 'Best for', value: 'Private PDFs and upload limits' },
      { label: 'Review model', value: 'Preview before save' },
      { label: 'Size control', value: 'Smart, preset or target size' },
    ],
    highlights: [
      'Compress private PDFs on your own computer, with no upload service',
      'Compare the original and the result page by page, side by side, before you save',
      'Aim for a file size you choose, such as under 2 MB for an email or upload form',
      'Use Smart Pinch for image-by-image choices across mixed documents',
      'Compress many PDFs at once, including scans and password-protected files',
      'Save beside the original or in a folder you choose, without replacing a file',
    ],
    workflow: [
      {
        step: '01',
        title: 'Open the PDF locally',
        detail:
          'Drop a PDF or choose one from the file picker. The document stays on the computer.',
      },
      {
        step: '02',
        title: 'See what is taking up space',
        detail:
          'The app shows what makes the file large, then chooses a sensible approach. Or you pick a mode, or a size to aim for.',
      },
      {
        step: '03',
        title: 'Compare, then save',
        detail:
          'Review the original and the result page by page, side by side. Save when it looks right. Every attempt is kept, so you can step back to an earlier one.',
      },
    ],
    proof: [
      'Built for users who cannot treat private documents like disposable uploads.',
      'Shows why a file is large, what it plans to do and what it did, instead of hiding it behind a blind preset.',
      'Supports everyday desktop work: batches and an Explorer right-click item, plus a command line for repeat jobs with a Business license.',
    ],
    audience: [
      'Professionals preparing documents for email or upload limits',
      'Privacy-sensitive users who avoid cloud PDF processing',
      'Teams with repeated PDF optimization and batch needs',
    ],
    page: {
      eyebrow: 'PinchPDF for private document work',
      promise:
        'For people who need smaller PDFs but cannot casually upload documents, PinchPDF keeps the work local and puts review before save.',
      marketTitle: 'Online compressors make PDFs smaller, but the workflow often asks users to trust a black box.',
      marketCopy:
        'Common PDF tools lead with upload, compress, and download. That may be fine for disposable files, but it is not a strong fit for private documents, client records, internal reports, signed files, or repeated desktop work.',
      advantageTitle: 'PinchPDF is built around compression confidence.',
      advantageCopy:
        'The product analyzes the file locally, explains what is taking up space, chooses a sensible strategy, and lets users preview the actual output before they save. It can also aim for a size you choose and say up front how likely it is to get there. The promise is not just a smaller PDF. It is control over the tradeoff.',
      individualUse: {
        title: 'For personal document tasks',
        intro:
          'PinchPDF is for users who need to send, upload, archive, or share PDFs without giving private documents to a website first.',
        points: [
          'Get a PDF under an email or upload-form limit, such as 2 MB, with Target Pinch.',
          'Keep personal documents on the computer during compression.',
          'Preview the result before saving over or sharing a smaller file.',
        ],
      },
      businessUse: {
        title: 'For business document work',
        intro:
          'PinchPDF helps teams handle reports, proposals, invoices, scanned documents, client files, and recurring PDF batches with a more controlled desktop workflow.',
        points: [
          'Avoid uploading confidential documents to browser-based compression tools.',
          'Compress many PDFs at once, or script repeat jobs from the command line with a Business license.',
          'Review quality before files are sent to clients, portals, or internal systems.',
        ],
      },
      comparison: [
        {
          title: 'Local by design',
          detail:
            'Many PDF compressors start with an upload. PinchPDF keeps the core file work on the user machine.',
        },
        {
          title: 'Preview before save',
          detail:
            'Instead of asking users to trust the output, the product makes the before-and-after result visible.',
        },
        {
          title: 'Clearer compression choices',
          detail:
            'The app explains what is taking up space and what it plans to do. You can use Smart Pinch, pick a preset, fine-tune the quality, or ask for a target size.',
        },
      ],
      coverage: [
        {
          title: 'Private PDFs',
          detail:
            'Work with documents that should not be casually uploaded to a third-party compression page.',
        },
        {
          title: 'Scans and image-heavy files',
          detail:
            'Reduce scans and image-heavy files, including CMYK, JPEG 2000, JBIG2 and fax images, where embedded images drive the size. Text that is not part of an image stays sharp.',
        },
        {
          title: 'Email and portal limits',
          detail:
            'Aim for the size a form, email or portal allows with Target Pinch, which tells you up front how likely it is to get there.',
        },
        {
          title: 'Batches and repeat jobs',
          detail:
            'Compress many PDFs at once, each analyzed on its own. A Business license adds a command line for scripted jobs.',
        },
      ],
      scanModes: {
        eyebrow: 'Compression modes',
        actionLabel: 'Compare compression modes',
        title: 'Pick how PinchPDF decides, or tell it the size you need',
        intro:
          'Start with Smart Pinch, set a target size, or choose how hard to compress. Every change starts from your original file, so quality never wears down over repeated tries.',
        modes: [
          {
            name: 'Smart Pinch',
            label: 'Automatic, image by image',
            detail:
              'Large photos get smaller, images that are already efficient are left alone, and anything uncertain is handled gently. Good results without touching a setting.',
          },
          {
            name: 'Target Pinch',
            label: 'Aim for a file size',
            detail:
              'Pick a size, such as 2 MB. PinchPDF compresses in passes until the file fits, stops when another pass would not pay off, and tells you up front how likely it is to get there.',
          },
          {
            name: 'Quality · Balanced · Maximum',
            label: 'Three clear steps',
            detail:
              'Trade size for sharpness in three steps, or use Fine Tuned Pinch to set the JPEG quality and resolution yourself.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Get started',
        title: 'Try it free, then choose a license',
        copy:
          'PinchPDF starts with a free trial. To keep using it, buy a license on technowizsolutions.com. The Microsoft Store copy is free to install, and the license is what keeps it going after the trial.',
        points: [
          'The trial starts the first time you open the app. It asks for your name and email once, and that one step needs an internet connection.',
          'A free compression is used when you save a result, not when you compress or preview.',
          'An Individual license is for one person. A Business license is for an organization and also adds the command line.',
          'After a license key is activated, PinchPDF works offline. The app is available in English, German, French, Spanish, Italian, Japanese and Korean.',
        ],
      },
      outcomes: [
        {
          title: 'Documents stay on the computer',
          detail:
            'The core compression workflow is local, which makes privacy easier to understand and explain.',
        },
        {
          title: 'Users see the result first',
          detail:
            'Side-by-side preview helps users catch quality issues before the optimized file becomes the saved file, and saving never replaces an earlier file.',
        },
        {
          title: 'Repeated work is supported',
          detail:
            'Batch flows, an Explorer right-click item and, with a Business license, a command line make the product useful beyond one-off uploads.',
        },
      ],
      finalTitle: 'Need smaller PDFs without giving up control?',
      finalCopy:
        'Use PinchPDF when the file size matters, but privacy, quality, and review matter too.',
    },
    visual: 'pdf',
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
