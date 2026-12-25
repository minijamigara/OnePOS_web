import type { ContactMessage } from "./schema";

/** Link that opens the visitor's email app with the message filled in. */
export function buildMailto(email: string, message: ContactMessage) {
  const { topic, name, phone, business, message: text } = message;
  const body = [
    text,
    "",
    `Name: ${name}`,
    `Phone / WhatsApp: ${phone}`,
    ...(business ? [`Business: ${business}`] : []),
  ].join("\r\n");

  return `mailto:${email}?subject=${encodeURIComponent(`${topic}: ${name}`)}&body=${encodeURIComponent(body)}`;
}
