import { statSync } from "node:fs";
import { join } from "node:path";
import { company, siteUrl } from "./company";

// Server components only: the file size is read while pages are prerendered,
// so the label always matches the PDF.
const href = "/downloads/onepos-company-overview.pdf";
const bytes = statSync(join(process.cwd(), "public", href)).size;
const shareText = `${company.name} company overview: ${siteUrl}${href}`;

export const brochure = {
  href,
  size: `${Math.round(bytes / 1024)} KB`,
  shareUrl: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
};
