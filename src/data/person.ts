// Single source of truth for identity data shared by SEO, JSON-LD and pages.
export const SITE_URL = 'https://krisenigma.com';
export const CONTACT_EMAIL = 'kris@krisenigma.com';

export const social = {
  youtube: 'https://www.youtube.com/KrisEnigma',
  tiktok: 'https://www.tiktok.com/@krisenigma',
  instagram: 'https://www.instagram.com/KrisEnigma',
  x: 'https://x.com/KrisEnigma',
  twitch: 'https://www.twitch.tv/KrisEnigma',
  spotify: 'https://open.spotify.com/artist/58QiArKYlCuEDMRBimZ48G',
  discord: 'https://dsc.gg/krisenigma',
  github: 'https://github.com/KrisEnigma',
  linkedin: 'https://www.linkedin.com/in/krisescobar',
} as const;

export const sameAs = [
  social.youtube, social.instagram, social.tiktok, social.x, social.twitch,
  social.spotify, social.github, social.linkedin,
];
