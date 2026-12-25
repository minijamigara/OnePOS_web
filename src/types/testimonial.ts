export interface Testimonial {
  quote: string;
  name: string;
  /** Job title, business name, or both. */
  role: string;
  /** Type of business, such as "Dry cleaning". */
  category: string;
}

export interface Rating {
  /** Average score out of 5. */
  value: number;
  count: number;
  /** Where the reviews were left, such as "Google". */
  source: string;
}
