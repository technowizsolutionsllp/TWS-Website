import { companyLocation, services } from '../../../company-data';
import type { PagesMessages } from '../../types';

export const pages: PagesMessages = {
  site: {
    title: 'Technowiz Solutions | Product-led software and workflow systems',
    description:
      'Technowiz Solutions builds software products, workflow systems, automation, desktop utilities, and IT-enabled operations for businesses that need clarity, control, and speed.',
    ogDescription:
      'Software products, workflow systems, automation, desktop utilities, and IT-enabled operations for businesses that need clarity, control, and speed.',
  },
  services,
  home: {
    navAria: 'Primary navigation',
    eyebrow: 'Software products, workflow systems, automation',
    h1: 'Software for operations that need clarity, control, and speed.',
    lede: 'Technowiz Solutions helps turn manual processes, document-heavy work, internal tools, and product ideas into software that teams can adopt, operate, and improve with confidence.',
    seeWhatWeDo: 'See what we do',
    discuss: 'Discuss a project',
    strengthsAria: 'Company strengths',
    strengths: [
      {
        label: 'Built around the operation',
        detail:
          'We start with the work that is slow, risky, repeated, or hard to control, then design software around that operating reality.',
      },
      {
        label: 'Commercial-grade engineering',
        detail:
          'Architecture, native packaging, performance, licensing, diagnostics, and supportability are treated as part of the product, not afterthoughts.',
      },
      {
        label: 'Product discipline',
        detail:
          'Every build needs a reason to exist, a first useful release, and a path to improve once real users begin using it.',
      },
    ],
    servicesEyebrow: 'What we do',
    servicesTitle: 'From operational friction to working software',
    servicesIntro:
      'We work across the places where software creates leverage: owned products, custom workflow systems, automation, desktop utilities, consulting, and support. The goal is not more technology. The goal is better control over work that matters.',
    howEyebrow: 'How we work',
    howTitle: 'Strategy, engineering, and operations stay connected',
    howIntro:
      'Strong software delivery starts before code and continues after launch. We define the operating problem, build the smallest valuable system, and use real feedback to decide what should improve next.',
    steps: [
      {
        title: 'Find the operational drag',
        detail:
          'Identify the manual work, approval loops, file movement, document handling, and decisions that create delay or risk.',
      },
      {
        title: 'Define the useful first release',
        detail:
          'Turn the problem into a focused first release with the right workflow, priorities, and delivery plan.',
      },
      {
        title: 'Build with evidence',
        detail:
          'Prototype the risky parts, validate the core workflow, harden the implementation, and avoid features that do not move the outcome.',
      },
      {
        title: 'Launch and improve',
        detail:
          'Support onboarding, diagnostics, documentation, fixes, and iteration so the product keeps earning its place in the business.',
      },
    ],
    productsEyebrow: 'Products we build',
    productsTitle: 'Two products built around safer everyday decisions',
    productsIntro:
      'NoDupe and PinchPDF show the kind of problems Technowiz wants to solve: common desktop work where users need a better answer than guess, upload, delete, or hope.',
    openProduct: 'Open product page',
    positionEyebrow: 'Company positioning',
    positionTitle: 'A product-led software company with implementation depth',
    positionIntro:
      'Technowiz is being built as a software company with two connected strengths: an owned product portfolio and the capability to help other businesses turn operational complexity into maintainable software.',
    footerTitle: 'Build software that earns its place in the operation.',
    preview: {
      aria: 'Technowiz product preview',
      focus: 'Focus',
      focusValue: 'Workflow systems',
      proof: 'Proof',
      proofValue: 'Owned products',
      map: 'Map',
      mapText: 'Understand the work behind the request',
      build: 'Build',
      buildText: 'Turn the workflow into a usable system',
      operate: 'Operate',
      operateText: 'Support the product after release',
    },
  },
  about: {
    title: 'About Technowiz Solutions',
    description:
      'Learn about Technowiz Solutions, a product-led software company in Mumbai building software products, workflow systems, automation, desktop utilities, and IT-enabled operations.',
    ogDescription:
      'Technowiz Solutions builds software products, workflow systems, automation, desktop utilities, and IT-enabled operations.',
    schemaDescription:
      'Technowiz Solutions builds software products, workflow systems, automation, desktop utilities, and IT-enabled operations for businesses that need clarity, control, and speed.',
    navAria: 'About navigation',
    eyebrow: 'About Technowiz Solutions',
    h1: 'A product-led software company built for real operations.',
    intro:
      'Technowiz Solutions is based in Mumbai and builds software where operational clarity matters: workflow systems, automation, desktop utilities, IT-enabled processes, and owned products that solve specific business problems.',
    factsAria: 'Company details',
    location: 'Location',
    locationValue: companyLocation,
    contact: 'Contact',
    focusEyebrow: 'What we are building',
    focusTitle: 'Owned products and implementation depth',
    focusText:
      'The company is being built around two connected capabilities: creating an owned software portfolio and helping businesses replace fragile manual processes with maintainable systems. That includes product strategy, UX, engineering, automation, desktop software, launch planning, documentation, and support.',
    principlesEyebrow: 'Operating principles',
    principlesTitle: 'How our work should feel',
    principles: [
      {
        title: 'Understand the work first',
        detail:
          'The real brief is usually inside the handoffs, approvals, files, exceptions, and repeated decisions behind the request.',
      },
      {
        title: 'Build for adoption',
        detail:
          'Useful software needs more than screens. It needs reliability, performance, onboarding, error handling, and support.',
      },
      {
        title: 'Make control visible',
        detail:
          'When software touches documents, files, payments, or business data, users should understand what changed and why.',
      },
      {
        title: 'Improve from evidence',
        detail:
          'Prototypes, QA evidence, support patterns, and user feedback should decide what gets improved next.',
      },
    ],
    ctaEyebrow: 'Work with Technowiz',
    ctaTitle: 'Turn operational complexity into software people can rely on.',
  },
  support: {
    title: 'Get Support',
    description:
      'Get help with NoDupe, PinchPDF, or any Technowiz Solutions product. Describe your issue and attach screenshots or files, and our team will reply by email.',
    ogDescription:
      'Describe your issue, attach screenshots or files, and our support team will reply by email.',
    eyebrow: 'Support',
    h1: 'Get support',
    intro:
      'Something not working in NoDupe, PinchPDF, or another Technowiz product? Tell us what happened and attach screenshots or files, and our team will reply by email.',
    asideAria: 'Tips for a faster fix',
    asideTitle: 'For a faster fix',
    tips: [
      'Name the product and its version, and your Windows version.',
      'List the steps that lead to the problem.',
      'Include the exact error message, or a screenshot of it.',
      'Attach a log or the file that fails, if there is one.',
    ],
    emailLead: 'Prefer plain email? Write to {email}.',
  },
  product: {
    navAria: '{name} navigation',
    factsAria: '{name} product facts',
    discuss: 'Discuss this product',
    getFromStore: 'Get it from Microsoft Store',
    storeNote: 'On Windows? {link}',
    openStoreApp: 'Open in the Microsoft Store app',
    seeUseCases: 'See use cases',
    defaultModesEyebrow: 'Scan modes',
    defaultModesAction: 'Compare scan modes',
    theProduct: 'The product',
    whyTechnowiz: 'Why Technowiz',
    useEyebrow: 'Individual and business use',
    useTitle: 'Built for everyday users and serious operating needs',
    betterEyebrow: 'How it is better',
    betterTitle: 'A clearer workflow than typical one-button tools',
    coversEyebrow: 'What it covers',
    coversTitle: 'Practical coverage for the jobs users actually have',
    workflowEyebrow: 'Workflow',
    workflowTitle: 'A clear path from review to result',
    proofEyebrow: 'Trust proof',
    proofTitle: 'Confidence built into the product',
    fitEyebrow: 'Best fit',
    fitTitle: 'Who this is for',
    visualPdf: {
      aria: 'PinchPDF workflow preview',
      original: 'Original',
      optimized: 'Optimized',
      caption: 'Preview first',
      captionText: 'Make the file smaller, inspect the result, then save.',
    },
    visualNodupe: {
      aria: 'NoDupe compare workflow preview',
      exact: 'Exact',
      similar: 'Similar',
      deep: 'Deep',
      duplicates: 'Duplicate files',
      duplicatesValue: '184 GB',
      similarMedia: 'Similar media',
      similarMediaValue: '426 groups',
      deepReview: 'Deep review',
      deepReviewValue: '92 items',
      caption: 'Detection plus decision',
      captionText:
        'Start with true duplicates, then explore similar and harder matches before cleanup.',
    },
  },
};
