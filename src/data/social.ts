export type SocialNetwork = "Facebook" | "Instagram" | "YouTube";

// Add the full address of each official page, starting with https://.
// A network without an address stays hidden on the live site.
export const socialPages: { network: SocialNetwork; url: string | null }[] = [
  { network: "Facebook", url: null },
  { network: "Instagram", url: null },
  { network: "YouTube", url: null },
];
