/**
 * The folder the site is served from, always ending in "/".
 * "/" on sahmtech.sa; "/Sahm-website/" on the github.io test address.
 */
export const root = `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/`;
