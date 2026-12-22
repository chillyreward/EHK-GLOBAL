// Words that come straight from the EHK Global Solutions company profile,
// in British spelling. Lines marked "to confirm" are drafted from that profile
// and should be checked with the firm before launch.

export const about = {
  whoWeAre: [
    "EHK Global Solutions is a dynamic management consulting firm serving businesses, public institutions, NGOs and other enterprises.",
    "We aspire to be more than consultants. We are strategic partners committed to turning our clients’ ambitions into measurable and lasting results.",
  ],
  vision:
    "To be a globally recognised and trusted management consulting firm, driving organisational excellence, innovation and sustainable transformation.",
  mission:
    "To empower organisations and individuals through innovative, practical and results-oriented consulting solutions that create lasting value and sustainable impact.",
  values: [
    { name: "Integrity", text: "We hold ourselves to high standards of ethics, transparency and professionalism." },
    { name: "Excellence", text: "We aim for the highest quality in every engagement." },
    { name: "Innovation", text: "We bring creativity, technology and progressive thinking to the problems clients face." },
    { name: "Partnership", text: "We work alongside our clients as partners." },
    { name: "Accountability", text: "We answer for the results we promise." },
    { name: "Impact", text: "We measure our work by the lasting difference it makes." },
  ],
  why: [
    "No two organisations are the same, so we do not hand clients a template. Every solution is tailored to the organisation, its people and its goals.",
    "We combine strategic insight with practical implementation. Our work goes beyond boardroom discussions and carries through to results.",
  ],
} as const;

// To confirm with the firm. Drafted only from the two "why EHK" paragraphs above.
export const approach = [
  { title: "Understand", text: "We start with your organisation: its context, its people and what you want to achieve." },
  { title: "Tailor", text: "We shape a solution to fit, rather than reaching for a template." },
  { title: "Deliver with you", text: "We work alongside your team so the plan turns into results." },
] as const;

export const audiences = [
  { name: "Businesses", text: "Growing and established companies that want a clearer strategy, stronger governance and better performance." },
  { name: "Public institutions", text: "Government bodies and agencies working on policy, revenue, service delivery and institutional strength." },
  { name: "NGOs", text: "Non-profit organisations building capacity, mobilising resources and measuring their impact." },
  { name: "Other enterprises", text: "Any organisation that wants practical advice and a partner who sees the work through." },
] as const;

export const closing = {
  heading: "Let’s build your future together.",
  text: "Partner with us today and turn your aspirations into achievements.",
} as const;
