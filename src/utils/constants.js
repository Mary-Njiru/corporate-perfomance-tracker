// ─────────────────────────────────────────────────────────────────────────────
// Option arrays — referenced by the modal, filters, and CSV helpers
// ─────────────────────────────────────────────────────────────────────────────

export const STATUS_OPTIONS     = ["Not Started", "In Progress", "Blocked", "Done"];
export const PRIORITY_OPTIONS   = ["High", "Medium", "Low"];
export const PIE_OPTIONS        = ["P", "I", "E"];
export const QUARTER_OPTIONS    = ["Q1", "Q2", "Q3", "Q4"];
export const REVIEW_OPTIONS     = ["Mid-Year", "Annual", "Both"];
export const VISIBILITY_OPTIONS = ["Manager only", "Director", "VP", "Exec/C-Suite", "Cross-functional"];
export const OBJECTIVE_OPTIONS  = [
  "Grow eCommerce Sales",
  "Focus on Content",
  "Personal Development",
  "Brand Awareness",
  "Operational Excellence",
  "Customer Success",
];
export const SKILLS_LIST = [
  "Strategy",
  "Communication",
  "Leadership",
  "Analytics",
  "Project Management",
  "Relationship Building",
  "Innovation",
  "Operations",
];

// ─────────────────────────────────────────────────────────────────────────────
// Default shape for a new task (modal reset)
// ─────────────────────────────────────────────────────────────────────────────

export const EMPTY_TASK = {
  name:         "",
  objective:    "",
  status:       "Not Started",
  priority:     "Medium",
  pie:          "P",
  quarter:      "Q1",
  reviewPeriod: "Annual",
  requestor:    "",
  description:  "",
  impact:       "",
  visibility:   "Manager only",
  evidenceLink: "",
  feedback:     "",
  skills:       [],
};

// ─────────────────────────────────────────────────────────────────────────────
// Seed data — shown on first load before any localStorage entry exists
// ─────────────────────────────────────────────────────────────────────────────

export const SEED_TASKS = [
  {
    id: 1,
    name: "Launched Q1 Email Campaign",
    objective: "Grow eCommerce Sales",
    status: "Done",
    priority: "High",
    pie: "P",
    quarter: "Q1",
    reviewPeriod: "Mid-Year",
    requestor: "Sarah Chen (VP Marketing)",
    description: "End-to-end ownership of Q1 nurture campaign across 3 segments.",
    impact: "Increased email-attributed revenue by 22% QoQ; list grew from 18k to 22k subscribers.",
    visibility: "VP",
    evidenceLink: "https://docs.example.com/q1-campaign",
    feedback: '"The most organised campaign launch we have had - ahead of schedule and on budget." - Sarah Chen',
    skills: ["Strategy", "Project Management", "Analytics"],
  },
  {
    id: 2,
    name: "Built Cross-Functional Reporting Dashboard",
    objective: "Focus on Content",
    status: "Done",
    priority: "High",
    pie: "I",
    quarter: "Q2",
    reviewPeriod: "Annual",
    requestor: "Mark Oduya (Director)",
    description: "Designed and shipped a Looker dashboard adopted by Marketing, Sales, and Finance.",
    impact: "Eliminated 6 hrs/week of manual reporting; adopted by 4 teams within 30 days of launch.",
    visibility: "Director",
    evidenceLink: "https://looker.example.com/dashboards/42",
    feedback: '"This changed how we run our Monday standups." - Mark Oduya',
    skills: ["Analytics", "Communication", "Leadership"],
  },
  {
    id: 3,
    name: "3 Hosted Webinars — Lead Gen Series",
    objective: "Grow eCommerce Sales",
    status: "Done",
    priority: "Medium",
    pie: "E",
    quarter: "Q2",
    reviewPeriod: "Annual",
    requestor: "Priya Nair (Exec/C-Suite)",
    description: "Planned, promoted, and hosted 3 live webinars with external industry speakers.",
    impact: "Generated 340 marketing-qualified leads; 18% converted to sales conversations.",
    visibility: "Exec/C-Suite",
    evidenceLink: "",
    feedback: '"Our best lead-gen channel this half." - Priya Nair',
    skills: ["Communication", "Relationship Building", "Innovation"],
  },
  {
    id: 4,
    name: "9 Blog Posts — Full Year Content",
    objective: "Focus on Content",
    status: "Done",
    priority: "Medium",
    pie: "E",
    quarter: "Q4",
    reviewPeriod: "Annual",
    requestor: "Sarah Chen (VP Marketing)",
    description: "Researched and wrote 9 SEO-optimised articles covering industry trends and product use cases.",
    impact: "",
    visibility: "Manager only",
    evidenceLink: "",
    feedback: "",
    skills: ["Communication", "Strategy"],
  },
  {
    id: 5,
    name: "Professional Development — Leadership Course",
    objective: "Personal Development",
    status: "In Progress",
    priority: "High",
    pie: "I",
    quarter: "Q2",
    reviewPeriod: "Both",
    requestor: "James Mwangi (Manager)",
    description: "Enrolled in 12-week Harvard ManageMentor leadership programme.",
    impact: "",
    visibility: "Manager only",
    evidenceLink: "",
    feedback: "",
    skills: ["Leadership"],
  },
  {
    id: 6,
    name: "Mentorship Program — 2 Direct Reports",
    objective: "Personal Development",
    status: "Not Started",
    priority: "Medium",
    pie: "E",
    quarter: "Q3",
    reviewPeriod: "Annual",
    requestor: "Mark Oduya (Director)",
    description: "Structure and run bi-weekly 1:1 coaching sessions for two junior team members.",
    impact: "",
    visibility: "Director",
    evidenceLink: "",
    feedback: "",
    skills: ["Leadership", "Relationship Building", "Communication"],
  },
];
