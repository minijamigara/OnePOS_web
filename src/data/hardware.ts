import { Computer, Inbox, Monitor, Printer } from "lucide-react";

// DRAFT COPY: general descriptions only. Confirm supported devices before launch.

export const hardwareHero = {
  title: "POS hardware for your counter",
  description:
    "A few devices work together at a busy counter. See what each one does, then tell us what you already have and we will talk through what you need.",
};

/** Numbered in this order. The positions match the drawing in HardwareIllustration. */
export const devices = [
  { name: "Printer", job: "Prints receipts and order slips", x: 434, y: 256 },
  { name: "Monitor", job: "Shows the POS to your team", x: 200, y: 160 },
  { name: "Computer (CPU)", job: "Runs the system", x: 91, y: 318 },
  { name: "Cash drawer", job: "Keeps cash in one place", x: 490, y: 334 },
  { name: "Barcode scanner", job: "Reads labels without typing", x: 328, y: 312 },
  { name: "Customer display", job: "Shows the customer the total", x: 545, y: 178 },
];

/** General buying advice, not a list of supported models. Same order as the first devices above. */
export const deviceDetails = [
  {
    drawing: "printer",
    icon: Printer,
    name: "Printer",
    text: "A printer gives customers a paper record of their order or payment. Many counters use a small thermal printer, which prints on paper rolls and needs no ink.",
    checks: [
      { label: "Used for", value: "Receipts and order slips" },
      { label: "Type", value: "Often thermal" },
      { label: "Paper width", value: "Often 58 mm or 80 mm rolls" },
      { label: "Connection", value: "USB, network or Bluetooth" },
    ],
  },
  {
    drawing: "monitor",
    icon: Monitor,
    name: "Monitor",
    text: "The monitor is where your team sees and enters each order. A touchscreen can make the counter quicker to use, while a standard screen works with a keyboard and mouse.",
    checks: [
      { label: "Used for", value: "Viewing and entering orders" },
      { label: "Types", value: "Touchscreen or standard" },
      { label: "Size", value: "Easy to read while standing" },
      { label: "Space", value: "Room for the stand and cables" },
    ],
  },
  {
    drawing: "computer",
    icon: Computer,
    name: "Computer (CPU)",
    text: "The computer runs the system and connects the other devices. It can be a desktop tower, a small box that saves space, or be built into an all-in-one screen.",
    checks: [
      { label: "Used for", value: "Running the system" },
      { label: "Types", value: "Tower, mini PC or all-in-one" },
      { label: "Ports", value: "Enough for every device" },
      { label: "Position", value: "Dry, cool and off the floor" },
    ],
  },
  {
    drawing: "cashDrawer",
    icon: Inbox,
    name: "Cash drawer",
    text: "A cash drawer keeps notes and coins sorted and locked away between payments. Many models plug into the receipt printer, which tells the drawer when to open.",
    checks: [
      { label: "Used for", value: "Storing notes and coins" },
      { label: "Opens", value: "By printer signal or key" },
      { label: "Inside", value: "Trays to suit your currency" },
      { label: "Space", value: "Room to open fully" },
    ],
  },
] as const;
