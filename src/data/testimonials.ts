import type { Rating, Testimonial } from "@/types/testimonial";

// Add genuine reviews only, with the customer's permission to publish them.
// The section stays hidden on the live site while this list is empty.
// The first review gets the large card. Five reviews fill the layout.
export const testimonials: Testimonial[] = [];

// Set this once there is a real public rating to quote.
export const rating: Rating | null = null;

// Shown by `npm run dev` only, to preview the layout.
export const placeholderTestimonials: Testimonial[] = Array.from({ length: 5 }, (_, index) => ({
  quote:
    index === 0
      ? "Placeholder: your strongest customer review goes here. Two or three sentences about what changed for their business work best."
      : "Placeholder: a customer review goes here. One or two sentences in their own words.",
  name: "Customer name",
  role: "Role, business",
  category: "Business type",
}));

export const placeholderRating: Rating = { value: 0, count: 0, source: "Review site" };
