/**
 * All site copy and settings live in this file.
 *
 * To add another language later (for example Arabic), copy the `en` object,
 * translate the strings, set `lang: 'ar'` and `dir: 'rtl'`, and render it from
 * a new page. The CSS uses logical properties, so the layout mirrors itself.
 */

export interface Stat {
  label: string;
  /** Shown as written, e.g. "12+" or "40". Leave as null to hide this stat. */
  value: string | null;
}

export interface SocialLink {
  label: string;
  /** Full URL. Leave empty to hide this link. */
  url: string;
  /** True while `url` is a stand-in. Remove once the real profile URL is set. */
  placeholder?: boolean;
}

const email = 'info@sahmtech.sa';

export const en = {
  lang: 'en',
  dir: 'ltr' as 'ltr' | 'rtl',

  meta: {
    title: 'Sahm Solutions | Where Vision Meets Execution',
    description:
      'Sahm Solutions is a Riyadh technology consultancy that turns strategy into measurable, lasting results across digital transformation, AI, cybersecurity, data, custom software and quality assurance.',
    url: 'https://sahmtech.sa',
    ogImage: '/og.png',
    ogImageAlt: 'Sahm Solutions. Where vision meets execution.',
  },

  company: {
    name: 'Sahm Solutions',
    legalName: 'Sahm Solutions for Information Technology',
    wordmark: { bold: 'SAHM', regular: 'Solutions' },
    tagline: 'Where vision meets execution.',
    foundingYear: '2022',
    email,
    address: {
      street: '3159 Prince Muhammad Ibn Abd Al Aziz',
      district: 'Al Olaya',
      city: 'Riyadh',
      postalCode: '12313',
      country: 'Saudi Arabia',
      countryCode: 'SA',
    },
  },

  skipLink: 'Skip to content',

  nav: {
    label: 'Main',
    homeLabel: 'Sahm Solutions, home',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Approach', href: '#approach' },
      { label: 'About', href: '#about' },
    ],
    cta: { label: 'Contact us', href: '#contact' },
  },

  hero: {
    label: 'Technology consultancy · Riyadh',
    heading: 'Where vision meets execution.',
    text: 'Sahm Solutions turns strategy into measurable, lasting results across digital transformation, AI, cybersecurity, data, custom software and quality assurance.',
    primary: { label: 'Start a conversation', href: '#contact' },
    secondary: { label: 'See what we do', href: '#services' },
    graphic: { start: 'VISION', end: 'EXECUTION' },
    facts: [
      { label: 'Founded', value: '2022' },
      { label: 'Based in', value: 'Al Olaya, Riyadh' },
      { label: 'Practice areas', value: 'Six' },
    ],
  },

  services: {
    label: 'Our services',
    heading: 'Six practices. One job: getting it delivered.',
    text: 'From the first plan to systems people use every day, across the six areas where we specialise.',
    items: [
      {
        title: 'Digital Transformation',
        text: 'Rework how the organisation runs: processes, platforms and the operating model behind them, taken from plan to live use.',
      },
      {
        title: 'Artificial Intelligence Solutions',
        text: 'Put AI to work on real workloads, from choosing the right use case to a model running in production.',
      },
      {
        title: 'Cybersecurity Services',
        text: 'Find the weak points, close them, and keep systems and data defended as threats change.',
      },
      {
        title: 'Data Analysis & Management',
        text: 'Bring scattered data together, keep it governed, and turn it into answers leaders can act on.',
      },
      {
        title: 'Custom Software Development',
        text: 'Software designed around the way you work, built and handed over ready to run.',
      },
      {
        title: 'Quality Assurance & Testing',
        text: 'Independent testing that catches faults before your users do, release after release.',
      },
    ],
  },

  approach: {
    label: 'Our approach',
    heading: 'Drawing the vision is half the work. We stay for the other half.',
    text: 'Sahm exists to bridge the gap between what an organisation aspires to and what it actually accomplishes. We take strategic plans and carry them through to real-world results.',
    diagram: {
      from: 'ASPIRATION',
      to: 'ACCOMPLISHMENT',
      alt: 'From aspiration to accomplishment',
    },
  },

  about: {
    label: 'About Sahm',
    heading: "Built in Riyadh for the Kingdom's ambition.",
    paragraphs: [
      'Sahm Solutions was founded in Riyadh in 2022 on a simple belief: a strategy only counts once it produces measurable, lasting impact.',
      "From the heart of Riyadh, we pair Saudi innovation with global expertise and put both behind one aim: contributing to Saudi Arabia's ambitious vision.",
    ],
    link: { label: 'Work with us', href: '#contact' },
    /**
     * TODO: PLACEHOLDER FIGURES. These four values are dummy numbers, not real
     * ones. Replace them with the real figures before the site goes live.
     * A stat with `value: null` is not shown, and the whole row is hidden
     * while all four are null.
     */
    stats: [
      { label: 'Years of experience', value: '10+' },
      { label: 'Success stories', value: '50+' },
      { label: 'Clients and partners', value: '30+' },
      { label: 'Experts and consultants', value: '20+' },
    ] as Stat[],
  },

  /** Logos are read from src/assets/partners/. The section is hidden while that folder is empty. */
  partners: {
    heading: 'Our partners',
    text: 'We work with our partners to design, build and deliver solutions that fit what you need.',
  },

  contact: {
    label: 'Contact us',
    heading: 'Tell us where you want to get to.',
    text: 'Send a note about what you are trying to achieve, or write to us directly.',
    emailLabel: 'Email',
    officeLabel: 'Office',
    addressLines: ['3159 Prince Muhammad Ibn Abd Al Aziz', 'Al Olaya, Riyadh 12313'],
    mapsLabel: 'Open in Google Maps',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=3159+Prince+Muhammad+Ibn+Abd+Al+Aziz%2C+Al+Olaya%2C+Riyadh+12313',
    form: {
      title: 'Send us a message',
      name: 'Name',
      email: 'Work email',
      company: 'Company',
      message: 'What do you want to achieve?',
      optional: 'optional',
      submit: 'Send message',
      sending: 'Sending…',
      mailSubject: 'Enquiry from the Sahm Solutions website',
      errors: {
        required: 'Please fill in this field.',
        email: 'Please enter a valid email address, such as name@company.com.',
        summary: 'Please check the highlighted fields and try again.',
      },
      success: 'Thank you. Your message has been sent and we will reply by email.',
      failure: `Sorry, your message could not be sent. Please try again, or write to us at ${email}.`,
      mailtoOpened: `Your email app should now be open with your message filled in. Press send there to finish. If nothing opened, write to us at ${email}.`,
    },
  },

  footer: {
    site: {
      heading: 'Site',
      links: [
        { label: 'Home', href: '#top' },
        { label: 'Our services', href: '#services' },
        { label: 'About', href: '#about' },
        { label: 'Contact us', href: '#contact' },
      ],
    },
    follow: {
      heading: 'Follow',
      /**
       * TODO: PLACEHOLDER LINKS. These point at each platform's home page, not
       * at Sahm's profiles. Set the real profile URL and delete
       * `placeholder: true`. Links with an empty url are hidden.
       */
      links: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/', placeholder: true },
        { label: 'X', url: 'https://x.com/', placeholder: true },
        { label: 'Facebook', url: 'https://www.facebook.com/', placeholder: true },
        { label: 'YouTube', url: 'https://www.youtube.com/', placeholder: true },
      ] as SocialLink[],
    },
    reach: {
      heading: 'Reach us',
      address: 'Al Olaya, Riyadh 12313, Saudi Arabia',
    },
    /** `{year}` is replaced with the year the site was built. */
    copyright: '© {year} Sahm Solutions for Information Technology. All rights reserved.',
  },

  notFound: {
    title: 'Page not found | Sahm Solutions',
    label: 'Error 404',
    heading: 'This page does not exist.',
    text: 'The link may be out of date, or the address may have been typed incorrectly.',
    link: { label: 'Back to the home page', href: '/' },
  },
};

export type SiteContent = typeof en;

/** The content used by the current pages. */
export const site: SiteContent = en;
