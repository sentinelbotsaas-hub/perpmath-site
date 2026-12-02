// Outbound exits and the region gate. This is the one place to change them.
//
// vercel.json is GENERATED from this file:  npm run gen:vercel
// (vercel.json is plain JSON and cannot carry comments, and Vercel reads it
// before the build runs, so the generated file is checked in. A test fails if
// the two drift apart.)

// Bybit affiliate link (partner id 155603, supplied by the owner 2026-11-19).
// It redirects to bybit.com/sign-up with the affiliate id attached.
export const BYBIT_TARGET = 'https://partner.bybit.com/b/155603';

// === AFFILIATE SWITCH ====================================================
// false = BYBIT_TARGET is a plain link and the site earns nothing from it.
//         Every disclosure line, the footer and /disclosure/ say exactly that.
// true  = BYBIT_TARGET is a real affiliate link. Flip this in the same commit
//         that replaces BYBIT_TARGET, never before: the pages would then claim
//         a commission that does not exist.
export const AFFILIATE_ACTIVE = true;
// =========================================================================

// === ANALYTICS SWITCH ====================================================
// false = no page loads a measurement script.
// true  = every page loads Vercel Web Analytics (page views, no cookies), a
//         click on a call to action is sent as a custom event, and
//         /disclosure/ says so. Turn it on only after Web Analytics has been
//         enabled for the project in the Vercel dashboard: until then
//         /_vercel/insights/script.js answers 404 on every page.
export const ANALYTICS_ACTIVE = false;
// =========================================================================

// Bybit's testnet. Not an affiliate link; gated the same way as the live exit.
export const BYBIT_TESTNET_TARGET = 'https://testnet.bybit.com/';

// Visitors from these countries are sent to /not-available/ instead of Bybit.
// ISO 3166-1 alpha-2, matched against Vercel's x-vercel-ip-country header.
export const RESTRICTED_COUNTRIES = ['US', 'CA', 'CN', 'HK', 'SG', 'GB'];

// === TAIWAN GATE =========================================================
// true  = Taiwan is treated like a restricted country.
// false = Taiwan visitors are sent on to Bybit (owner's decision, 2026-11-19).
// After changing it run `npm run gen:vercel` and commit vercel.json.
export const GATE_TW = false;
// =========================================================================

/** Path every affiliate action links to. */
export const GO_BYBIT = '/go/bybit/';
/** Path every testnet action links to. */
export const GO_BYBIT_TESTNET = '/go/bybit-testnet/';

export const NOT_AVAILABLE_PATH = '/not-available/';

/** exit path -> where it goes for visitors outside the gated countries */
export const EXITS = {
  [GO_BYBIT]: BYBIT_TARGET,
  [GO_BYBIT_TESTNET]: BYBIT_TESTNET_TARGET,
};

export function gatedCountries() {
  return GATE_TW ? [...RESTRICTED_COUNTRIES, 'TW'] : [...RESTRICTED_COUNTRIES];
}
