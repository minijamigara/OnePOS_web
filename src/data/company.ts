/** Public base URL, without a trailing slash. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const company = {
  name: "OnePOS",
  description: "OnePOS is a software and technology company with a growing portfolio of products.",
} as const;
