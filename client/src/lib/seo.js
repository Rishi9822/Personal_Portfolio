import RESOLVED_SEO from "./seo.generated";

// The generated module only carries what the UI reads at runtime. The JSON-LD,
// keywords and static content are written into index.html at build time.
export const SITE_URL = RESOLVED_SEO.siteUrl;
export const CANONICAL_URL = RESOLVED_SEO.canonicalUrl;
export const SOCIAL_IMAGE_URL = RESOLVED_SEO.socialImageUrl;
export const PROFILE_IMAGE_URL = RESOLVED_SEO.profileImageUrl;
export const SEO_PROFILE = RESOLVED_SEO.profile;
export const SEO_TEXT = RESOLVED_SEO.text;
export const SEO_DATES = RESOLVED_SEO.dates;
export const TWITTER_CREATOR = RESOLVED_SEO.twitterCreator;
export const GOOGLE_SITE_VERIFICATION = RESOLVED_SEO.googleSiteVerification;
