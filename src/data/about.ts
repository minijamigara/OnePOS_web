import { Blocks, Eye, MessagesSquare, Store } from "lucide-react";

// DRAFT COPY: review before launch.

export const aboutHero = {
  title: "Focused software for everyday businesses",
  description:
    "OnePOS is a software and technology company. We build business software one industry at a time, so each product fits the work it is made for.",
};

export const aboutStory = {
  title: "Every business works in its own way",
  paragraphs: [
    "A laundry does not run like a restaurant or a clothes shop. Yet many small businesses are asked to fit their day around software made for everyone.",
    "We start from the other side. We look at how one kind of business works, from the first customer to the last job of the day, and build a product around it.",
    "Laundry POS is our first. It follows an order from the moment it reaches the counter until it is back with the customer.",
  ],
  image: "/images/common/workflow/collect.webp",
  alt: "Clean suits in clear covers hanging on a rail",
};

export const principles = [
  {
    icon: Store,
    title: "One industry at a time",
    text: "Each product is made for a particular kind of business, not stretched to fit them all.",
  },
  {
    icon: Eye,
    title: "Clear before clever",
    text: "Screens should be easy to read and simple to learn, even on a busy day.",
  },
  {
    icon: MessagesSquare,
    title: "Listen first",
    text: "We ask how you work before we suggest what you need.",
  },
  {
    icon: Blocks,
    title: "Room to grow",
    text: "Begin with the essentials and build from there when you are ready.",
  },
];
