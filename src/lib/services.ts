import type { ImageName } from "./images";

export type Service = {
  slug: string;
  name: string;
  /** One sentence for lists and cards. */
  summary: string;
  /** Opening paragraph on the service page. */
  lead: string;
  /** Areas covered, taken from the company profile. */
  covers: string[];
  /** Questions organisations bring to us. Marketing copy, confirm with the firm. */
  questions: string[];
  image: ImageName;
  imageAlt: string;
  related: string[];
};

export const services: Service[] = [
  {
    slug: "strategy-and-business-advisory",
    name: "Strategy and Business Advisory",
    summary: "Strategic planning, business development and growth strategies that carry an organisation through change.",
    lead:
      "A good strategy is one an organisation can actually carry out. We help leadership teams set direction, choose where to grow and shape the organisation around that choice.",
    covers: ["Strategic planning", "Business development", "Growth strategies", "Organisational transformation"],
    questions: [
      "Where should we focus over the next three to five years?",
      "How do we grow without losing control of the business?",
      "Our plan exists on paper. How do we get it moving?",
    ],
    image: "service-strategy",
    imageAlt: "A hand writing a plan in a notebook",
    related: ["organisational-development-and-change-management", "performance-management-and-operational-excellence"],
  },
  {
    slug: "leadership-and-capacity-building",
    name: "Leadership and Capacity Building",
    summary: "Executive development, corporate training and mentorship that strengthen people and institutions.",
    lead:
      "Organisations change when their people do. We build leadership and capability at every level, from executive teams to the staff who deliver the work each day.",
    covers: ["Executive development", "Corporate training", "Mentorship", "Team building", "Institutional strengthening"],
    questions: [
      "How do we prepare the next layer of leaders?",
      "Our teams are capable, but they do not work as one. What helps?",
      "How do we make training stick after the workshop ends?",
    ],
    image: "service-leadership",
    imageAlt: "Rows of chairs in an empty conference hall set up for training",
    related: ["organisational-development-and-change-management", "corporate-governance-and-risk-management"],
  },
  {
    slug: "corporate-governance-and-risk-management",
    name: "Corporate Governance and Risk Management",
    summary: "Governance frameworks, regulatory compliance, accountability and risk management.",
    lead:
      "Strong governance protects an organisation and the people who rely on it. We help boards and management put clear structures, controls and accountability in place.",
    covers: ["Governance frameworks", "Regulatory compliance", "Accountability", "Risk management"],
    questions: [
      "Are our governance structures fit for the size we have become?",
      "How do we stay ahead of regulatory requirements?",
      "Which risks should the board be watching most closely?",
    ],
    image: "service-governance",
    imageAlt: "A long boardroom table in low light",
    related: ["revenue-mobilisation-and-resource-management", "research-policy-and-institutional-advisory"],
  },
  {
    slug: "organisational-development-and-change-management",
    name: "Organisational Development and Change Management",
    summary: "Culture transformation, restructuring, employee engagement and change management.",
    lead:
      "Change fails when people are left out of it. We help organisations restructure, shift culture and bring their teams along so the new way of working holds.",
    covers: ["Culture transformation", "Restructuring", "Employee engagement", "Change management"],
    questions: [
      "We are restructuring. How do we keep people engaged through it?",
      "How do we shift a culture that has set in its ways?",
      "What does our organisation need to look like to deliver the strategy?",
    ],
    image: "service-organisational",
    imageAlt: "Two people talking across a table, hands in discussion",
    related: ["strategy-and-business-advisory", "leadership-and-capacity-building"],
  },
  {
    slug: "revenue-mobilisation-and-resource-management",
    name: "Revenue Mobilisation and Resource Management",
    summary: "Revenue enhancement strategies, compliance frameworks and resource mobilisation.",
    lead:
      "Organisations of every kind need dependable resources. We help clients raise revenue, strengthen compliance and manage what they have with discipline.",
    covers: ["Revenue enhancement strategies", "Compliance frameworks", "Resource mobilisation"],
    questions: [
      "How do we widen and protect our sources of revenue?",
      "Where are we losing money to weak compliance or leakage?",
      "How do we make the case to funders and partners?",
    ],
    image: "service-revenue",
    imageAlt: "A hand using a calculator beside a notebook",
    related: ["corporate-governance-and-risk-management", "performance-management-and-operational-excellence"],
  },
  {
    slug: "digital-transformation-and-innovation",
    name: "Digital Transformation and Innovation",
    summary: "Business process improvement, automation and technology-driven solutions.",
    lead:
      "Technology should make work simpler. We help organisations improve their processes first, then automate and adopt tools that fit the way they operate.",
    covers: ["Business process improvement", "Automation", "Technology-driven solutions"],
    questions: [
      "Which processes should we fix before we buy any software?",
      "Where would automation save the most time?",
      "How do we bring staff along with new systems?",
    ],
    image: "service-digital",
    imageAlt: "A laptop on a desk lit by a lamp",
    related: ["performance-management-and-operational-excellence", "strategy-and-business-advisory"],
  },
  {
    slug: "research-policy-and-institutional-advisory",
    name: "Research, Policy and Institutional Advisory",
    summary: "Policy development, feasibility studies, stakeholder engagement and evidence-based decision-making.",
    lead:
      "Sound decisions rest on sound evidence. We support public institutions and organisations with research, policy work and advice grounded in the facts on the ground.",
    covers: ["Policy development", "Feasibility studies", "Stakeholder engagement", "Evidence-based decision-making"],
    questions: [
      "Is this project feasible before we commit to it?",
      "How do we shape policy that stakeholders will support?",
      "What does the evidence say we should do?",
    ],
    image: "service-research",
    imageAlt: "A historic clock tower in Nairobi against a cloudy sky",
    related: ["corporate-governance-and-risk-management", "strategy-and-business-advisory"],
  },
  {
    slug: "performance-management-and-operational-excellence",
    name: "Performance Management and Operational Excellence",
    summary: "Performance frameworks, monitoring and evaluation, productivity enhancement and service delivery improvement.",
    lead:
      "What gets measured gets improved. We help organisations set clear performance frameworks, track results honestly and raise productivity and service delivery.",
    covers: ["Performance frameworks", "Monitoring and evaluation", "Productivity enhancement", "Service delivery improvement"],
    questions: [
      "How do we know whether we are actually delivering?",
      "What should we measure, and what can we stop measuring?",
      "How do we raise service quality without adding cost?",
    ],
    image: "service-performance",
    imageAlt: "A glass office tower in Nairobi",
    related: ["revenue-mobilisation-and-resource-management", "digital-transformation-and-innovation"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
