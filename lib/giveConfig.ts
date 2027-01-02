/**
 * Bible Buddy Give — the public face of the Partners membership program
 * (Notion: Bible Buddy Partners, pages 01–08).
 *
 * GIVE_LIVE is the one switch for everything a regular user can see of it:
 * the dashboard card (after Quick Reads — approved placement and copy,
 * Louis, Jan 1 2027), the card in the Edit Home gallery, and the link from
 * the hearts sheet. The /give page itself is reachable by URL either way,
 * so Louis can review it on production before anyone is pointed at it.
 *
 * Flip to true only when Louis says the Give launch is a go.
 */
export const GIVE_LIVE = false;

export const GIVE_PATH = "/give";

import { isNativeApp } from "./nativeApp";

/**
 * Apple compliance gate (Jan 2, 2027). The iOS/Android store builds load
 * the live site, so without this, flipping GIVE_LIVE would surface Stripe
 * membership purchases INSIDE the native app — an App Review 3.1.1
 * rejection (digital benefits must use in-app purchase there). Until the
 * IAP build ships, no Give purchase surface may render inside the native
 * shell: not the dashboard card, the gallery entry, the popup, the hearts
 * sheet link, nor the /give purchase UI. The web stays fully live. This
 * is what lets the web launch proceed independently of Apple.
 */
export function giveSurfacesVisible(): boolean {
  return GIVE_LIVE && !isNativeApp();
}

/**
 * The permanent dashboard card (Notion page 02; made live by Louis,
 * Jan 2 2027): "Bible Buddy Give" directly after Quick Reads, before the
 * games, for every user on web — independent of GIVE_LIVE, which still
 * gates the popup and the hearts-sheet link. The native-shell exclusion
 * above still applies until the IAP build ships.
 */
export const GIVE_CARD_LIVE = true;

export function giveCardVisible(): boolean {
  return GIVE_CARD_LIVE && !isNativeApp();
}
