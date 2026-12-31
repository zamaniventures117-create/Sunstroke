/** Everything that changes between now and launch is in this file. */
export const site = {
  name: 'Sunstroke',
  title: 'Sunstroke, a desert cooking and hunting game',
  description: 'Thrown out of a helicopter over the desert. Hunt, fight off lions and bears, and roast for the hungry line at your gate. Thirty timed levels for Android phones and tablets.',
  /** The organisation, exactly as it is registered in Play Console. */
  organization: 'ZAMANI VENTURES',
  /** A public contact address, best on the organisation's own domain. */
  email: 'support@sunstroke.live',
  /** The Google Play page. Leave null until the game is live. */
  playStoreUrl: null as string | null,
  /** The date the privacy policy last changed. */
  policyDate: '28 December 2026',
};

/** The public address. Set SITE_URL to override it, for example on a test host. */
export const siteUrl = process.env.SITE_URL ?? (process.env.NODE_ENV === 'production' ? 'https://sunstroke.live' : 'http://localhost:3000');
