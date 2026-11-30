/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Formspree-style endpoint the contact form posts JSON to. Optional. */
  readonly PUBLIC_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
