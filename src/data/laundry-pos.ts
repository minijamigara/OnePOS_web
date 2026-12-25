import {
  BadgeCheck,
  Calculator,
  ClipboardList,
  CreditCard,
  ListChecks,
  MonitorCheck,
  NotebookPen,
  PackageCheck,
  Search,
  Store,
  Tags,
  WashingMachine,
} from "lucide-react";
import { exampleOrders } from "./home";

// DRAFT COPY: confirm each point against the real product before launch.
export const laundryHero = {
  title: "Laundry POS System",
  accent: "for every order, from counter to collection",
  description:
    "Laundry POS helps laundries and dry cleaners take in orders, follow the work and hand everything back on time. Your team can see what has arrived, what is in progress and what is ready to collect.",
  highlights: [
    "Digital order records",
    "Clear order status",
    "Your services and prices",
    "Payment at collection",
  ],
};

// Illustrative figures, labelled as an example on the page.
export const laundryExampleStatus = exampleOrders.filter(({ label }) => label !== "Collected");

export const laundryFeatures = {
  title: "Run your counter and your workroom from one place",
  description:
    "From the first bag of the day to the last collection, these are the everyday jobs Laundry POS is built around.",
  features: [
    {
      icon: ClipboardList,
      title: "Orders recorded at the counter",
      text: "Take in each order digitally, so the details are easy to read and easy to find again.",
    },
    {
      icon: ListChecks,
      title: "A clear status for every order",
      text: "See what has been received, what is in progress and what is finished without asking around.",
    },
    {
      icon: Tags,
      title: "Your own services and prices",
      text: "Set up the services you offer and what you charge, from wash and fold to ironing.",
    },
    {
      icon: PackageCheck,
      title: "Ready orders at a glance",
      text: "Know which orders are waiting to be collected before the customer reaches the counter.",
    },
    {
      icon: CreditCard,
      title: "Payment at collection",
      text: "Total the order, take payment and hand it over in one step at the counter.",
    },
    {
      icon: MonitorCheck,
      title: "Screens your team can follow",
      text: "Clear, focused screens help new team members learn the job and get to work.",
    },
  ],
};

// Seven areas fill the layout, with a contact tile in the last space.
export const laundryAreas = {
  title: "What you can manage with Laundry POS",
  description:
    "Everything follows the order. Take it in, move it through the workroom and hand it back, with the details in one system.",
  areas: [
    {
      title: "Order management",
      points: [
        "Digital record of every order",
        "Status from drop-off to collection",
        "Orders that are easy to find",
        "Details your whole team can read",
      ],
    },
    {
      title: "Services and prices",
      points: ["Your own list of services", "Prices you set yourself", "Totals worked out for you"],
    },
    {
      title: "Payments",
      points: ["Order total ready at the counter", "Payment taken at collection"],
    },
    {
      title: "Order status",
      points: ["Received", "In progress", "Ready", "Collected"],
    },
    {
      title: "At the counter",
      points: ["Order details entered once", "Clear, focused screens"],
    },
    {
      title: "In the workroom",
      points: ["See what is waiting", "Follow cleaning, pressing and folding"],
    },
    {
      title: "At collection",
      points: ["Ready orders at a glance", "Payment and handover together"],
    },
  ],
};

export const laundryBanner = {
  title: "Less time on paperwork.\nMore time on laundry.",
  image: "/images/products/laundry-machines.webp",
  alt: "A long row of front-loading washing machines in a laundry",
};

export const laundrySteps = {
  title: "How OnePOS works in your laundry",
  description:
    "Five steps take you from a new system to orders you can follow from drop-off to collection.",
  steps: [
    {
      icon: Store,
      title: "Set up your laundry",
      text: "Start with your business details and get the system ready for your counter.",
    },
    {
      icon: Tags,
      title: "Add your services",
      text: "List the washing, dry cleaning and ironing you offer, with your own prices.",
    },
    {
      icon: ClipboardList,
      title: "Take orders",
      text: "Record each order at the counter, so the details are clear to the whole team.",
    },
    {
      icon: WashingMachine,
      title: "Follow the work",
      text: "Update each order as it moves through the workroom, until it is ready.",
    },
    {
      icon: PackageCheck,
      title: "Hand back and get paid",
      text: "Find the finished order, take payment and return it to your customer.",
    },
  ],
};

// Generic products differ, so "Varies by product" is used where that is the fair answer.
export const laundryVersus = {
  title: "OnePOS vs an order book, Excel or a generic POS",
  description:
    "Many laundries start with a slip book or a spreadsheet, or use a POS made for general shops. Here is what changes with a system made for laundry work.",
  needsLabel: "What a laundry needs",
  options: [
    { icon: NotebookPen, name: "Order book or Excel" },
    { icon: Calculator, name: "Generic POS" },
    { icon: BadgeCheck, name: "OnePOS Laundry POS" },
  ],
  rows: [
    {
      icon: ClipboardList,
      need: "Taking orders",
      values: ["Written or typed by hand", "A sale for each order", "A digital record of each laundry order"],
    },
    {
      icon: Search,
      need: "Finding an order",
      values: ["Searched by hand", "Varies by product", "Order details in one place, easy to find"],
    },
    {
      icon: ListChecks,
      need: "Order status",
      values: ["Checked on the rack", "Varies by product", "Followed from drop-off to collection"],
    },
    {
      icon: Tags,
      need: "Services and prices",
      values: ["A printed price list", "An item list with prices", "Your own laundry services and prices"],
    },
    {
      icon: PackageCheck,
      need: "Ready orders",
      values: ["Found by asking around", "Varies by product", "Seen at a glance at the counter"],
    },
    {
      icon: CreditCard,
      need: "Payment",
      values: ["Added up by hand", "Taken at the till", "Total ready when the order is collected"],
    },
  ],
};

export const laundrySupport = {
  title: "Our team is ready to help your laundry",
  description:
    "Every laundry works a little differently. Tell us how yours runs and we will talk through how Laundry POS could fit.",
  image: "/images/products/planning.webp",
  alt: "People planning together around a table with paper and sticky notes",
  points: [
    {
      title: "Answers to your questions",
      text: "Ask about features, prices or anything on this page before you decide.",
    },
    {
      title: "A closer look",
      text: "Ask us to walk you through Laundry POS using the jobs you do every day.",
    },
    {
      title: "Something to share",
      text: "Download our two-page company overview and pass it on to your team.",
    },
  ],
};

export const laundryFaq = {
  eyebrow: "Laundry POS",
  description:
    "What laundry owners often want to know about Laundry POS. If your question is not here, send it to our team.",
  invitation: "Tell us about your laundry and we will talk through how Laundry POS could fit.",
  facts: [
    { label: "Made for", value: "Laundry businesses" },
    { label: "Covers", value: "Drop-off to collection" },
    { label: "First step", value: "Tell us how you work" },
  ],
  faqs: [
    {
      question: "What is Laundry POS?",
      answer:
        "Laundry POS is point of sale software from OnePOS, made for laundry businesses. It follows each order from the counter, through the workroom, to collection and payment.",
    },
    {
      question: "How is it different from a generic POS?",
      answer:
        "Many general systems are built around a sale that ends at the till. A laundry order starts there. Laundry POS is shaped around the work that follows, from cleaning to collection.",
    },
    {
      question: "Can I set my own services and prices?",
      answer:
        "Yes. You list the services you offer, such as washing, dry cleaning and ironing, and set your own price for each one.",
    },
    {
      question: "How do I know when an order is ready?",
      answer:
        "Each order has a status: received, in progress, ready or collected. Your team can see which orders are waiting without checking the racks.",
    },
    {
      question: "When does the customer pay?",
      answer:
        "Laundry POS is designed around payment at collection. The order total is ready at the counter when the customer comes back. If you take payment differently, tell our team.",
    },
    {
      question: "Can I move over from an order book or Excel?",
      answer:
        "Yes. You start by adding your business details, services and prices, then record new orders in the system. Ask our team about any existing records you want to keep.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Contact our team for current pricing. Tell us a little about your laundry so we can give you the right information.",
    },
  ],
};

export const laundryClosing = {
  icon: WashingMachine,
  titleStart: "Switch to",
  titleEnd: "and simplify your laundry",
  description: "Tell us how your laundry works today and we will talk through the next step.",
};

// Sample order for the closing banner, labelled as a sample on the page.
export const laundryExampleTicket = {
  title: "Suit dry clean",
  details: [
    { label: "Received", value: "Mon 10:15 am" },
    { label: "Items", value: "2" },
    { label: "Status", value: "Ready" },
    { label: "Payment", value: "At collection" },
  ],
};
