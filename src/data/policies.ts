// DRAFT: have these reviewed by a legal adviser before relying on them.
// Update the privacy policy before adding analytics, cookies, a database or an email service.

export const policiesUpdated = "25 December 2026";

export const policies = [
  {
    id: "privacy-policy",
    title: "Privacy policy",
    summary: "What happens to your information when you use this website.",
    clauses: [
      {
        title: "What this covers",
        text: "This policy is about this website. For questions about information kept in a OnePOS product, contact our team.",
      },
      {
        title: "What we collect",
        text: "You can read this website without an account. We do not use advertising or analytics tools, and we do not set cookies.",
      },
      {
        title: "When you contact us",
        text: "The contact form prepares a message in your own email app. We receive your details only if you send it. We use them to reply and to talk about what you asked for.",
      },
      {
        title: "Other services",
        text: "The company that hosts this website may record technical details, such as your IP address, to deliver pages and keep them secure. Links to services such as WhatsApp follow the privacy policies of those services.",
      },
      {
        title: "Your choices",
        text: "You can ask what information we hold about you, or ask us to correct or delete it. Contact our team to make a request.",
      },
    ],
  },
  {
    id: "terms-and-conditions",
    title: "Terms and conditions",
    summary: "The basic terms for using this website.",
    clauses: [
      {
        title: "Using this website",
        text: "You may use this website to learn about OnePOS and to contact us. Please do not misuse it, disrupt it or try to access parts that are not public.",
      },
      {
        title: "Information on these pages",
        text: "We aim to keep this website accurate, but products and details can change. Screens, orders and receipts marked as examples or samples are for illustration only.",
      },
      {
        title: "Buying a product",
        text: "This website does not take orders or payments. The price, features and terms of a product are the ones set out in your written agreement with us.",
      },
      {
        title: "Our content",
        text: "The OnePOS name, text and designs on this website may not be copied for commercial use without our permission. Some photos come from public domain sources.",
      },
      {
        title: "Links to other websites",
        text: "Some links lead to services we do not run. Their own terms apply when you use them.",
      },
    ],
  },
  {
    id: "return-and-refund-policy",
    title: "Return and refund policy",
    summary: "How returns and refunds are handled.",
    clauses: [
      {
        title: "Before you buy",
        text: "Ask our team about cancellation, returns and refunds before you pay. The terms that apply to your purchase should be in your written agreement.",
      },
      {
        title: "Asking for a refund",
        text: "Contact our team with your business name, what you bought, when you paid and what went wrong. We will review your request against your agreement.",
      },
      {
        title: "If something is not working",
        text: "Tell us about the problem as soon as you can, so we can look into it with you.",
      },
      {
        title: "Your legal rights",
        text: "Nothing in this policy takes away any refund or return rights you have by law.",
      },
    ],
  },
] as const;
