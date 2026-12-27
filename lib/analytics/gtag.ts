/**
 * Create the gtag() command queue function exactly as Google's snippet does.
 *
 * gtag.js only treats a dataLayer entry as a command when it is the native
 * `arguments` object. Pushing a plain array (e.g. from rest parameters,
 * `(...args) => dataLayer.push(args)`) is silently ignored: the gtag.js
 * script still loads and Google detects the tag as installed, but consent,
 * config and page_view commands never run and no hit is collected.
 * Do not "modernize" this into an arrow function or rest parameters.
 */
export function createGtag(
  dataLayer: unknown[],
): (...args: unknown[]) => void {
  return function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  } as (...args: unknown[]) => void;
}
