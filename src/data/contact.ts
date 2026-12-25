export interface ContactChannel {
  kind: "phone" | "email";
  /** Such as "Call", "General", "Sales" or "Support". */
  label: string;
  value: string;
}

// Add real, monitored contact details only. Empty details stay hidden on the live site.
export const channels: ContactChannel[] = [];

export const address: string | null = null;

/** The contact form writes to this address. The form stays hidden on the live site until it is set. */
export const formEmail: string | null = null;

// Shown by `npm run dev` only, to preview the layout.
export const placeholderChannels: ContactChannel[] = [
  { kind: "phone", label: "Call", value: "Add phone number" },
  { kind: "email", label: "General", value: "Add general email" },
  { kind: "email", label: "Support", value: "Add support email" },
];

export const placeholderAddress = "Add office address";
