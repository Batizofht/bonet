import type { ServiceContent } from "./types";

const RRA_PAYE = { name: "RRA", url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" };
const RSSB = { name: "RSSB", url: "https://www.rssb.rw/schemes/pension-scheme" };

/**
 * PAYE bands are those of RRA's PAYE calculator. Pension rates follow the
 * presidential order on the pension scheme (12% from January 2025, 14% from
 * January 2027). Checked December 2026.
 * English only until the text is approved; translations follow.
 */
export const EMPLOYER_OF_RECORD: ServiceContent = {
  path: "/employer-of-record-rwanda",
  image: "/assets/images/talent.jpg",
  imageAlt: "Staff at work in an office in Kigali",
  crumb: "Employer of record and payroll",
  title: "Employer of record and payroll in Rwanda",
  lead: "Employ people in Rwanda without opening a company, or hand us the monthly payroll of the company you already have.",
  intro: [
    "An employer of record is a company in Rwanda that employs your staff on your behalf. Bonet Elite Services signs the employment contract, pays the salary, withholds income tax and pays social security, while you direct the person's daily work. It lets a foreign company have people on the ground in Rwanda before it has registered its own entity.",
    "If you already have a Rwandan company, the same team runs your payroll: payslips, the monthly PAYE declaration to the Rwanda Revenue Authority and the monthly contributions to the Rwanda Social Security Board.",
  ],
  facts: {
    heading: "Payroll figures for 2027",
    rows: [
      { label: "Income tax (PAYE)", value: "0% to 30%, by monthly band", source: RRA_PAYE },
      { label: "Pension contribution", value: "14% of gross salary from 1 January 2027: 7% employer, 7% employee", source: RSSB },
      { label: "Maternity leave contribution", value: "0.6% of gross salary: 0.3% employer, 0.3% employee", source: { name: "RSSB", url: "https://www.rssb.rw/schemes/maternity-leave-scheme" } },
      { label: "Occupational hazards", value: "2% of gross salary, paid by the employer", source: { name: "RSSB", url: "https://www.rssb.rw/schemes/oh-scheme" } },
      { label: "Community health insurance", value: "0.5% of net salary, withheld from the employee", source: { name: "RSSB", url: "https://www.rssb.rw/schemes/cbhi-scheme" } },
      { label: "Declarations", value: "By the 15th of the following month", source: { name: "RRA", url: "https://www.rra.gov.rw" } },
    ],
    note: "Checked in December 2026. The pension rate was 12% in 2025 and 2026 and is set to rise by two points a year to 20% in 2030.",
  },
  table: {
    heading: "Monthly PAYE bands",
    lead: "Income tax on employment is withheld by the employer each month on these bands.",
    columns: ["Monthly taxable salary", "Rate"],
    rows: [
      ["RWF 0 to 60,000", "0%"],
      ["RWF 60,001 to 100,000", "10%"],
      ["RWF 100,001 to 200,000", "20%"],
      ["Above RWF 200,000", "30%"],
    ],
    note: "Source: Rwanda Revenue Authority PAYE calculator. Each rate applies only to the part of the salary inside its band.",
  },
  includes: {
    heading: "What we do for you",
    items: [
      { title: "Employment contracts", text: "Written contracts that follow Rwanda's labour law on probation, working hours, leave and notice, in English or French." },
      { title: "Monthly payroll", text: "Gross-to-net calculation, payslips and salary payment in Rwandan francs on the date you choose." },
      { title: "PAYE and RSSB", text: "Monthly declarations and payments to RRA and RSSB, with the receipts sent to you." },
      { title: "Onboarding and exits", text: "Registering each employee with RSSB, and handling resignations, terminations and final pay in line with the law." },
      { title: "Work permits", text: "For foreign staff we file the work permit with DGIE, with Bonet as the sponsoring employer where we are the employer of record." },
      { title: "Moving to your own company", text: "When you register your Rwandan company, we transfer the staff to it and can keep running the payroll." },
    ],
  },
  packages: {
    heading: "Two ways to use the service",
    lead: "The monthly fee per employee is fixed in your written proposal.",
    items: [
      {
        name: "Employer of record",
        forWhom: "You have no company in Rwanda yet, or do not want one for a small team.",
        points: ["Bonet is the legal employer", "Contract, payroll, PAYE and RSSB", "Work permit sponsorship for foreign staff", "One monthly invoice: salary cost plus our fee"],
      },
      {
        name: "Payroll for your company",
        forWhom: "You have a registered company in Rwanda and want payroll handled outside.",
        points: ["Your company stays the employer", "Payslips and salary payment file", "Monthly PAYE and RSSB declarations", "Year-end summaries for your accountant"],
      },
      {
        name: "Recruitment and payroll",
        forWhom: "You need us to find the people as well.",
        points: ["Search and shortlisting", "Reference and qualification checks", "Contract and onboarding", "Then either service above"],
      },
    ],
  },
  timeline: {
    heading: "Timeline to a first employee",
    steps: [
      { title: "Call and proposal", text: "A 30-minute call, then a written proposal with the employment cost for each role and our monthly fee.", time: "Within 48 hours" },
      { title: "Service agreement", text: "We sign an agreement that sets out who directs the work, who pays what and how the arrangement ends.", time: "2 to 3 days" },
      { title: "Contract and registration", text: "We sign the employment contract with the employee and register them with RSSB.", time: "2 to 5 working days" },
      { title: "First payroll", text: "Salary is paid at month end. PAYE and RSSB are declared by the 15th of the following month.", time: "Monthly" },
    ],
    note: "A foreign employee also needs a work permit, which must be applied for within 15 days of arrival in Rwanda.",
  },
  documents: {
    heading: "What we need to start",
    items: [
      "Job title, duties and place of work for each role",
      "Gross monthly salary and any allowances",
      "Start date and contract length",
      "Copy of the employee's ID or passport",
      "For foreign staff: diplomas, CV and police clearance for the work permit",
    ],
  },
  links: {
    heading: "Official sources",
    items: [
      { label: "RRA: PAYE calculator and bands", url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" },
      { label: "RSSB: pension scheme", url: "https://www.rssb.rw/schemes/pension-scheme" },
      { label: "RSSB: maternity leave scheme", url: "https://www.rssb.rw/schemes/maternity-leave-scheme" },
      { label: "DGIE: employment permits", url: "https://migration.gov.rw/our-services/permit/employment" },
    ],
  },
  faqs: [
    {
      q: "What is an employer of record in Rwanda?",
      a: "It is a locally registered company that becomes the legal employer of your staff. It signs the contract, runs payroll and pays PAYE and RSSB contributions, while you manage the person's work. You do not need your own Rwandan company.",
    },
    {
      q: "What does it cost to employ someone in Rwanda?",
      a: "On top of the gross salary, the employer pays 7% pension, 0.3% maternity and 2% occupational hazards contributions from January 2027, about 9.3% in total. Income tax and the employee's own contributions are withheld from the gross salary.",
    },
    {
      q: "What are the PAYE rates in Rwanda?",
      a: "Monthly salary up to RWF 60,000 is taxed at 0%, from RWF 60,001 to 100,000 at 10%, from RWF 100,001 to 200,000 at 20%, and the part above RWF 200,000 at 30%.",
    },
    {
      q: "What is the pension contribution rate in 2027?",
      a: "From 1 January 2027 the total pension contribution is 14% of gross salary, shared equally between employer and employee. It was 12% in 2025 and 2026 and is scheduled to reach 20% in 2030.",
    },
    {
      q: "When are payroll taxes due?",
      a: "PAYE is declared and paid to the Rwanda Revenue Authority by the 15th of the month after the salary is paid. RSSB contributions follow the same monthly cycle.",
    },
    {
      q: "Can an employer of record sponsor a work permit?",
      a: "Yes. As the legal employer, Bonet provides the employment contract and the recommendation letter that DGIE requires for a sponsored skilled worker permit (class H2).",
    },
  ],
  closing: {
    title: "Hiring in Rwanda this quarter?",
    lead: "Send us the roles and salaries you have in mind. We reply with the full monthly cost for each one.",
  },
};
