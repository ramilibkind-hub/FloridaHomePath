export const SITE = {
  name: "Florida Home Path",
  tagline: "Helpful options for Florida homeowners ready to sell",
  url: "https://floridahomepath.com",
  phone: "(850) 555-0148",
  phoneHref: "tel:+18505550148",
  email: "hello@floridahomepath.com",
  emailHref: "mailto:hello@floridahomepath.com",
  areaServed: "Florida",
  cta: "Get My Property Reviewed",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/sell-my-house-fast-florida", label: "Sell Fast" },
  { href: "/sell-my-inherited-house-florida", label: "Inherited" },
  { href: "/sell-my-house-as-is-florida", label: "As-Is" },
  { href: "/contact", label: "Contact" },
] as const;

export const PROPERTY_CONDITIONS = [
  "Excellent",
  "Good",
  "Needs some repairs",
  "Needs major repairs",
  "Unsure",
] as const;

export const OCCUPANCY_OPTIONS = [
  "Owner occupied",
  "Tenant occupied",
  "Vacant",
  "Other / unsure",
] as const;

export const REASONS_FOR_SELLING = [
  "Inherited property",
  "Relocating",
  "Tired landlord",
  "Repairs needed",
  "Vacant house",
  "Foreclosure concerns",
  "Downsizing",
  "Other",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 30 days",
  "1–3 months",
  "Just exploring options",
] as const;

export const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Submit your property",
    description:
      "Share a few details about the home. Submissions are free and not binding.",
  },
  {
    step: "2",
    title: "We review the details",
    description:
      "Our team looks at the information you provide and may request more context.",
  },
  {
    step: "3",
    title: "Discuss your options",
    description:
      "If it looks like a fit, we’ll walk through possible next steps for your situation.",
  },
  {
    step: "4",
    title: "Choose your next step",
    description:
      "Any offer depends on property review, title review, and signed agreements.",
  },
] as const;

export const WHY_SELLERS = [
  {
    title: "Inherited property",
    description:
      "Settling an estate can be complex. We can help you understand practical selling options.",
  },
  {
    title: "Vacant house",
    description:
      "Empty homes still carry costs. Many owners want a clearer path forward.",
  },
  {
    title: "Repairs needed",
    description:
      "If updates feel overwhelming, an as-is conversation may be worth exploring.",
  },
  {
    title: "Relocation",
    description:
      "Moving for work or family can make a traditional listing timeline harder to manage.",
  },
  {
    title: "Tired landlord",
    description:
      "Managing tenants, maintenance, and vacancies isn’t for everyone long term.",
  },
  {
    title: "Foreclosure concerns",
    description:
      "If you’re worried about falling behind, talking through options early can help.",
  },
] as const;

export const FAQS = [
  {
    question: "Are you a real estate brokerage?",
    answer:
      "No. Florida Home Path is not a real estate brokerage, Realtor association, or law firm. We help homeowners explore direct sale options and may work with licensed Florida real estate agents, title companies, and attorneys depending on the transaction.",
  },
  {
    question: "Is submitting the form a commitment to sell?",
    answer:
      "No. Submissions are not binding. Sharing your property details simply starts a review conversation. Any offer depends on property review, title review, and signed agreements.",
  },
  {
    question: "Do you guarantee a sale or a specific price?",
    answer:
      "No. We do not guarantee a sale or a specific price. Every property is different, and next steps depend on the details of the home, title, and your goals.",
  },
  {
    question: "Can I sell my house as-is?",
    answer:
      "Many homeowners ask about selling without making repairs first. Whether that path makes sense depends on the property and a full review.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We focus on helping Florida homeowners. Tell us the property address and city so we can review whether we can assist.",
  },
  {
    question: "How quickly will someone follow up?",
    answer:
      "We aim to review submissions promptly during business hours. Response timing can vary based on volume and the details provided.",
  },
] as const;

export const COMPLIANCE_NOTE =
  "Florida Home Path is not a real estate brokerage, Realtor, or law firm. Submissions are not binding. Any offer depends on property review, title review, and signed agreements. We do not guarantee a sale or a specific price.";
