import { products } from "./products";

// DRAFT COPY: review before launch.

// Image paths are relative to /public. Sources: IMAGE_CREDITS.md.
export const workflow = [
  {
    title: "Receive",
    text: "Take in the order at the counter",
    image: "/images/common/workflow/receive.webp",
  },
  {
    title: "Clean",
    text: "Know what is being washed",
    image: "/images/common/workflow/clean.webp",
  },
  {
    title: "Press",
    text: "Keep garments moving",
    image: "/images/common/workflow/press.webp",
  },
  {
    title: "Fold",
    text: "Get every order ready to go",
    image: "/images/common/workflow/fold.webp",
  },
  {
    title: "Collect",
    text: "Hand over and take payment",
    image: "/images/common/workflow/collect.webp",
  },
] as const;

export const comparison = [
  { before: "Handwritten tickets", after: "Digital order records" },
  { before: "Searching for an order", after: "Orders that are easy to find" },
  { before: "Guessing what is ready", after: "A clear status for each order" },
  { before: "Adding up prices by hand", after: "Totals worked out for you" },
  { before: "Generic tools and workarounds", after: "Software shaped to your industry" },
  { before: "Details spread across apps", after: "One place for everyday work" },
] as const;

export const reasons = [
  "Keep daily work together instead of jumping between tools.",
  "Use software designed around your type of business.",
  "Help new team members get started with clear screens.",
  "See where work stands without having to ask around.",
  "Give customers a quicker, more consistent service.",
  "Begin with the essentials and build from there.",
  "Set up services and prices to suit how you work.",
] as const;

export const homeFaq = {
  eyebrow: "Before you choose",
  description:
    "The things business owners often want to know first. If your question is not here, send it to our team.",
  invitation: "We are happy to talk about your business and how OnePOS could fit.",
  facts: [
    { label: "Available now", value: products.map(({ name }) => name).join(", ") },
    { label: "Quick read", value: "Two-page overview" },
    { label: "First step", value: "Tell us how you work" },
  ],
  faqs: [
    {
      question: "What is OnePOS?",
      answer:
        "OnePOS is a software and technology company. We build a portfolio of products, each focused on a particular kind of business.",
    },
    {
      question: "Which products are available?",
      answer:
        "Laundry POS, our point of sale software for laundry businesses, is the first product in the portfolio.",
    },
    {
      question: "Is OnePOS only for laundries?",
      answer:
        "No. Laundry POS is one product under the OnePOS brand, and the portfolio is designed to grow into other industries.",
    },
    {
      question: "What does Laundry POS help with?",
      answer:
        "It supports an order from the moment it arrives at the counter, through cleaning, pressing and folding, to collection and payment.",
    },
    {
      question: "Is there something I can share with my team?",
      answer:
        "Yes. Our two-page company overview is a PDF you can download from this page or send on WhatsApp.",
    },
    {
      question: "How do I get started?",
      answer:
        "Contact our team and tell us about your business. We will help you work out whether OnePOS is right for you.",
    },
  ],
};

// Illustrative figures for the hero tiles, labelled as examples on the page.
export const exampleOrders = [
  { label: "Received", value: 48 },
  { label: "In progress", value: 31 },
  { label: "Ready", value: 12 },
  { label: "Collected", value: 27 },
] as const;

export const exampleReceipt = [
  { label: "Wash & fold", quantity: 3 },
  { label: "Dry clean", quantity: 2 },
  { label: "Shirt press", quantity: 5 },
] as const;

export const highlights = ["Easy to learn", "Industry focused", "Clear screens", "Room to grow"] as const;

export const laundryServices = [
  "Wash & fold",
  "Dry cleaning",
  "Ironing",
  "Shirt press",
  "Household linen",
  "Pickup & delivery",
] as const;
