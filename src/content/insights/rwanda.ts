import type { Article } from "./types";
import { isPendingReview } from "@/lib/review";

/**
 * Guides about Rwanda itself, for a reader from any country.
 * Every figure comes from the agency that sets it (RDB, RRA, RSSB, DGIE)
 * and was checked on the date below. Recheck before changing a number.
 */
const D = "2026-12-31";

const REGISTRATION = { href: "/business-registration", label: "Company registration in Rwanda" };
const INVESTMENT = { href: "/investment", label: "Investment certificate and tax incentives" };
const HR = { href: "/hr-recruitment", label: "HR and recruitment in Rwanda" };
// The two new service pages are linked only once their text is approved
const PERMITS = isPendingReview("/work-permits-rwanda") ? HR : { href: "/work-permits-rwanda", label: "Work permits in Rwanda" };
const PAYROLL = isPendingReview("/employer-of-record-rwanda") ? HR : { href: "/employer-of-record-rwanda", label: "Employer of record and payroll" };

export const RWANDA_ARTICLES: Article[] = [
  {
    market: "guides",
    slug: "company-registration-rwanda-cost-and-timeline",
    lang: "en",
    title: "Company registration in Rwanda: cost and timeline in 2027",
    metaTitle: "Company Registration in Rwanda: Cost and Timeline 2027",
    description:
      "What it costs and how long it takes to register a company in Rwanda in 2027: RDB fees, documents, the steps after the certificate and where delays come from.",
    keywords: ["company registration Rwanda cost", "how long to register a company in Rwanda", "RDB registration fee", "register a business in Rwanda 2027", "Rwanda company formation timeline"],
    category: "Company registration",
    date: D,
    readMinutes: 6,
    image: "/assets/images/rdb2.jpg",
    imageAlt: "Rwanda Development Board building in Kigali",
    service: REGISTRATION,
    body: `
Registering a company in Rwanda costs nothing in government fees and usually takes one to two working days once the application is complete. That is the short answer. The longer answer matters more, because the certificate is only the first of several things a company needs before it can invoice a client or pay a salary.

## What the Rwanda Development Board charges

The Rwanda Development Board (RDB) registers companies online and does not charge a fee to register a domestic company. There is also no minimum share capital for a private limited company, so you do not have to deposit money in a bank before you apply. Foreigners can hold all the shares and no local shareholder is required.

The costs you will meet are these:

| Item | Cost | Paid to |
| --- | --- | --- |
| Company registration | None | RDB |
| Minimum share capital | None required | Not applicable |
| Notarised and translated documents, if a company is a shareholder | Varies by country | Notary, translator |
| Investment certificate, if you want incentives | USD 500 | RDB |
| Work permit for a foreign director who will live in Rwanda | RWF 150,000 | DGIE |
| Professional fee, if you use a firm | Fixed in the proposal | The firm |

Figures are from [RDB's One Stop Centre](https://rdb.rw/one-stop-centre/) and the [immigration directorate](https://migration.gov.rw/our-services/permit/employment).

## How long each step takes

| Step | Typical time |
| --- | --- |
| Collecting passports, choosing a name, drafting the articles | 1 to 3 days |
| RDB registration, once the file is complete | 1 to 2 working days |
| Tax account, VAT where required, electronic invoicing (EBM) | 2 to 5 working days |
| Bank account | 1 to 3 weeks |
| Sector licences | Depends on the activity |

So a simple company can exist within a week of your first call and be fully operational, with a bank account, in about a month. The registration is the quick part. The bank account is the slow part, because each bank runs its own checks on shareholders and directors.

## What you receive from RDB

The certificate of incorporation carries the company code, which is also its tax identification number (TIN) with the Rwanda Revenue Authority. You do not apply for a TIN separately. What you do have to do afterwards is activate the company's e-tax account, decide whether VAT registration applies and set up the electronic invoicing system that every business must use.

## Where delays come from

- **A corporate shareholder.** If the shareholder is a foreign company and not a person, RDB needs that company's certificate of incorporation and a resolution approving the investment, notarised in its home country.
- **A branch and not a company.** A branch of a foreign company needs a notarised power of attorney for its representative in Rwanda and takes longer to prepare.
- **The name.** A name that resembles an existing company is rejected. Have two or three options ready.
- **The bank.** Most banks want a director to sign in person or to appoint someone by notarised power of attorney.
- **A regulated activity.** Banking, insurance, telecoms, mining, education and health need a licence from their regulator before trading starts.

## What a company must do after registration

A registered company has obligations even before it earns anything. It must file tax declarations with RRA, including nil declarations, declare any employees to the social security board each month and pay the annual trading licence. Our [tax calendar for companies in Rwanda](/guides/rwanda-tax-calendar-for-companies) lists each deadline.

## Do you need a firm to do it?

No. RDB's system is open to anyone and a founder who is in Kigali, has simple shareholding and speaks English or French can register alone. A firm earns its fee when the shareholders are abroad, when one of them is a company, when you also need permits and a bank account, or when you want someone to remain responsible for the declarations afterwards.
`,
    faqs: [
      { q: "How much does it cost to register a company in Rwanda?", a: "RDB charges no fee to register a domestic company and there is no minimum share capital. Your costs are notarised documents if a shareholder is a company, optional items such as the USD 500 investment certificate, and any professional fee." },
      { q: "How long does company registration take in Rwanda?", a: "RDB usually issues the certificate within one to two working days of a complete online application. Allow about a month in total for the tax set-up and the bank account." },
      { q: "Do I get a TIN when I register a company in Rwanda?", a: "Yes. The company code on the RDB certificate is also the company's tax identification number with the Rwanda Revenue Authority." },
      { q: "Can I register a company in Rwanda from abroad?", a: "Yes. Registration is done online from scanned documents. Opening the bank account usually requires a director to be present or to give a notarised power of attorney." },
    ],
  },
  {
    market: "guides",
    slug: "rwanda-work-permit-classes-fees-requirements",
    lang: "en",
    title: "Rwanda work permits: classes, fees and requirements",
    metaTitle: "Rwanda Work Permit: Classes, Fees and Requirements",
    description:
      "The Rwanda work permit classes explained: H1, H2, Q1, investor and dependant permits, with DGIE fees, validity, documents and the 15-day rule after arrival.",
    keywords: ["Rwanda work permit", "Rwanda work permit fees", "H2 permit Rwanda", "Rwanda residence permit requirements", "DGIE work permit", "work visa Rwanda"],
    category: "Work permits",
    date: D,
    readMinutes: 6,
    image: "/assets/photos/kigali-cbd-2.jpg",
    imageAlt: "Office towers in central Kigali",
    service: PERMITS,
    body: `
A foreigner who takes a job in Rwanda needs a temporary residence permit that allows work. It is issued by the Directorate General of Immigration and Emigration (DGIE). The permit is tied to a class, and choosing the wrong class is the most common reason an application is sent back.

## The classes most companies use

| Class | Who it is for | Fee | Validity |
| --- | --- | --- | --- |
| H1 | Skilled worker in an occupation on the Occupations in Demand List | RWF 150,000 | Up to three years |
| H2 | Skilled worker sponsored by an employer | RWF 150,000 | Up to two years |
| Q1 | Employee of a multinational or regional company with an office in Rwanda | RWF 150,000 | One year |
| H4 | Semi-skilled worker or artisan from a country in the region | RWF 50,000 | Up to two years |
| Investor classes | Investors, by sector (for example W1 for IT, F1 for manufacturing) | RWF 150,000 | Up to two years |
| M2 | Spouse or child of a permit holder | Half of the main fee | Same as the main permit |

Source: [DGIE employment permits](https://migration.gov.rw/our-services/permit/employment), [investor permits](https://migration.gov.rw/our-services/business-investor) and [dependant permits](https://migration.gov.rw/our-services/permit/dependant).

Citizens of East African Community countries do not pay for a resident permit.

## H1 or H2?

H1 is for people whose occupation appears on Rwanda's Occupations in Demand List, the official list of skills the country is short of. It is valid for longer and is tied to the occupation.

H2 is for a qualified person sponsored by an employer in Rwanda, whatever the occupation. The employer provides the contract and a recommendation letter. Most expatriate employees of foreign-owned companies apply under H2.

## Documents for a first H2 application

- Employment contract
- Recommendation letter from the employer
- Certified copies of academic certificates
- Detailed curriculum vitae
- Original police clearance from the country where you lived for the previous six months

Diplomas, police clearances and civil-status certificates must be officially translated into English or French, and the police clearance must be the original. This list is from DGIE's own page and is shorter for a renewal: a contract and an employer letter.

## The 15-day rule

A first-time applicant has 15 days from arrival in Rwanda to apply for a residence permit. After that, penalties apply. When a permit expires, DGIE allows five days to renew or leave without a penalty.

In practice this means the documents should be ready before the person travels. A police clearance or a translation ordered after arrival often does not come back inside 15 days.

## How to apply

Applications are filed online through [IremboGov](https://irembo.gov.rw), where the fee is also paid. DGIE does not publish a fixed processing time. It also does not refund the fee if an application is refused or withdrawn, which is a good reason to check the file before submitting it.

## Investors

An investor who will live in Rwanda applies under an investor class and not under H2. DGIE asks for the company's full registration certificate and its RDB investment certificate, along with a CV, a police clearance and an application letter. It advises investors to contact its field inspection department before applying, to arrange a visit to the business. After holding a temporary permit twice, an investor can apply for a five-year permit for RWF 250,000, with a tax clearance certificate from the Rwanda Revenue Authority. See our guide to the [investment certificate](/guides/rwanda-investment-certificate-requirements).

## Families

A spouse and children apply for an M2 dependant permit. It costs half of the fee paid by the main applicant and has the same validity. A marriage certificate is needed for a spouse and a birth or adoption certificate for a child. Dependants over 18 need their own police clearance.
`,
    faqs: [
      { q: "How much is a work permit in Rwanda?", a: "DGIE charges RWF 150,000 for the H1 and H2 skilled worker classes and RWF 50,000 for the H4 semi-skilled class. Dependants pay half of the main applicant's fee and East African Community citizens pay nothing." },
      { q: "How long is a Rwanda work permit valid?", a: "Up to three years for H1, up to two years for H2 and one year for Q1. Permits can be renewed." },
      { q: "When must I apply for a work permit after arriving in Rwanda?", a: "Within 15 days of arrival for a first application. After that period DGIE applies penalties." },
      { q: "What documents are needed for a Rwanda work permit?", a: "For a first H2 application: employment contract, employer recommendation letter, certified academic certificates, a detailed CV and an original police clearance covering the previous six months." },
    ],
  },
  {
    market: "guides",
    slug: "rwanda-payroll-2027-paye-rssb-rates",
    lang: "en",
    title: "Payroll in Rwanda in 2027: PAYE bands and the 14% pension rate",
    metaTitle: "Rwanda Payroll 2027: PAYE Bands and RSSB Rates",
    description:
      "Rwanda payroll rates for 2027: PAYE bands of 0% to 30%, the pension contribution rising to 14% on 1 January 2027, maternity and occupational hazard rates, with a worked example.",
    keywords: ["Rwanda PAYE rates 2027", "RSSB pension contribution 2027", "Rwanda payroll", "cost of employing in Rwanda", "PAYE bands Rwanda", "RSSB contribution rates"],
    category: "Payroll",
    date: D,
    readMinutes: 6,
    image: "/assets/images/rra.jpg",
    imageAlt: "Rwanda Revenue Authority headquarters in Kigali",
    service: PAYROLL,
    body: `
On 1 January 2027 the pension contribution in Rwanda rises from 12% to 14% of gross salary, half paid by the employer and half by the employee. Income tax bands are unchanged. This guide sets out every deduction on a Rwandan payslip in 2027 and what an employee costs the company.

## Income tax: the PAYE bands

Employers withhold income tax from salaries each month under Pay As You Earn (PAYE). Each rate applies only to the part of the salary inside its band.

| Monthly taxable salary | Rate |
| --- | --- |
| RWF 0 to 60,000 | 0% |
| RWF 60,001 to 100,000 | 10% |
| RWF 100,001 to 200,000 | 20% |
| Above RWF 200,000 | 30% |

Source: the [Rwanda Revenue Authority PAYE calculator](https://www.rra.gov.rw/en/tax-calculator/paye-calculator).

## Social security contributions in 2027

Contributions go to the Rwanda Social Security Board (RSSB).

| Contribution | Employer | Employee | Base |
| --- | --- | --- | --- |
| Pension | 7% | 7% | Gross salary |
| Maternity leave | 0.3% | 0.3% | Gross salary |
| Occupational hazards | 2% | None | Gross salary |
| Community health insurance | None | 0.5% | Net salary |

The pension rate was 6% for decades. A presidential order doubled it to 12% from January 2025 and set further rises of two points a year from 2027: 14% in 2027, 16% in 2028, 18% in 2029 and 20% in 2030. The same reform widened the base from basic salary to gross salary, allowances included. Details of each scheme are on the [RSSB website](https://www.rssb.rw/schemes/pension-scheme).

Employers who enrol staff in RSSB's medical scheme pay a further 15% of basic salary, shared equally. Private companies often use a private insurer instead.

## A worked example

Take a gross monthly salary of RWF 1,000,000 in 2027.

| Line | Amount (RWF) |
| --- | --- |
| Gross salary | 1,000,000 |
| PAYE: 0 on the first 60,000, 4,000 on the next 40,000, 20,000 on the next 100,000, 240,000 on the remaining 800,000 | 264,000 |
| Employee pension, 7% | 70,000 |
| Employee maternity, 0.3% | 3,000 |
| Net before health insurance | 663,000 |
| Community health insurance, 0.5% of net | 3,315 |
| Net pay | 659,685 |
| Employer pension, 7% | 70,000 |
| Employer maternity, 0.3% | 3,000 |
| Employer occupational hazards, 2% | 20,000 |
| Total cost to the employer | 1,093,000 |

The employer's contributions add 9.3% to the gross salary. In 2026 the same salary cost the employer 8.3% on top, so the 2027 change adds one point to the cost of each employee and takes one point from net pay.

## Deadlines

PAYE is declared and paid by the 15th of the month after the salary is paid. RSSB contributions follow the same monthly cycle. Late declarations carry penalties and interest, and both agencies expect a declaration every month for as long as the company has staff.

## What changes for employers on 1 January 2027

- Update the pension rate to 7% and 7% in your payroll software before the January run.
- Tell employees in advance that net pay falls by one percent of gross.
- Re-check budgets for 2027: one extra point on gross payroll.
- Review contracts that promise a net salary, because the employer then carries the whole increase.

Companies that do not want to run payroll themselves can outsource it, or use an employer of record if they have no Rwandan entity yet.
`,
    faqs: [
      { q: "What is the RSSB pension contribution rate in 2027?", a: "14% of gross salary from 1 January 2027, with 7% paid by the employer and 7% by the employee. It was 12% in 2025 and 2026 and is scheduled to reach 20% in 2030." },
      { q: "What are the PAYE tax bands in Rwanda?", a: "0% on monthly salary up to RWF 60,000, 10% from RWF 60,001 to 100,000, 20% from RWF 100,001 to 200,000 and 30% on the part above RWF 200,000." },
      { q: "How much does an employee cost an employer in Rwanda?", a: "In 2027 the employer pays 9.3% on top of gross salary: 7% pension, 0.3% maternity and 2% occupational hazards. A gross salary of RWF 1,000,000 costs RWF 1,093,000." },
      { q: "When is PAYE due in Rwanda?", a: "By the 15th of the month following the month in which the salary was paid." },
    ],
  },
  {
    market: "guides",
    slug: "rwanda-investment-certificate-requirements",
    lang: "en",
    title: "Rwanda investment certificate: requirements, cost and benefits",
    metaTitle: "Rwanda Investment Certificate: Requirements and Cost",
    description:
      "How to get an RDB investment certificate in Rwanda: the USD 500 fee, the five documents RDB asks for, the minimum investment question and which incentives it opens.",
    keywords: ["Rwanda investment certificate", "RDB investment certificate requirements", "investment registration Rwanda", "Rwanda tax incentives", "minimum investment Rwanda"],
    category: "Investment",
    date: D,
    readMinutes: 5,
    image: "/assets/images/cert.jpg",
    imageAlt: "Kigali Convention Centre, Rwanda",
    service: INVESTMENT,
    body: `
An investment certificate registers your project with the Rwanda Development Board (RDB) as an investment under Rwanda's investment law. A company can trade without one. You need it to claim the tax incentives in the law and to apply for an investor residence permit.

## Is there a minimum investment?

RDB states that no minimum capital is required for investors registering a project at its One Stop Centre, whether they come from Rwanda, the region or elsewhere. Older guides still quote a figure of USD 250,000 for foreign investors. That is not what [RDB publishes today](https://rdb.rw/one-stop-centre/).

What does have thresholds are individual incentives. The best known:

| Incentive | Threshold |
| --- | --- |
| 0% corporate income tax for an international headquarters or regional office | USD 10 million invested |
| Corporate income tax holiday of up to seven years | USD 50 million invested, in listed sectors |
| 15% corporate income tax | Registered investors in priority activities such as exports, energy, transport and ICT |

The standard corporate income tax rate is 28%.

## What RDB asks for

1. An application letter addressed to the Chief Executive Officer of RDB
2. A business plan or feasibility study, with income projections for five years
3. The company's certificate of incorporation
4. The licence from the sector regulator, where the activity needs one
5. Proof of payment of the registration fee of USD 500, or its equivalent in Rwandan francs

The business plan carries the application. RDB reads it to judge whether the project is real, how much will be invested and when, how many jobs it creates and whether it needs an environmental impact assessment.

## What the certificate gives you

**Tax incentives**, where your project meets their conditions: the preferential corporate tax rates above, accelerated depreciation of 50% in the first year, exemption from capital gains tax and VAT refunds within 15 days.

**Practical help from RDB**: support with visas and work permits, the environmental assessment, land and construction permits and connections to water and electricity.

**Investor residence permits.** The immigration directorate asks for the investment certificate when an investor applies for a residence permit. See [Rwanda work permits](/guides/rwanda-work-permit-classes-fees-requirements).

## How long it takes

RDB does not publish a fixed processing time. The applicant must be a registered company, which takes one to two working days. Preparing a business plan that RDB will accept usually takes one to three weeks, depending on how much financial modelling you already have. RDB may then ask questions before it decides.

## Common mistakes

- Applying before the company is registered. The certificate is issued to a company.
- Assuming the certificate brings the 15% rate automatically. Each incentive has its own conditions and some need a separate approval.
- Projections that do not match the amount stated in the application letter.
- Leaving out the sector licence. If your activity is regulated, RDB wants the regulator's licence in the file.

## Is it worth applying?

For a small service business that does not qualify for a preferential rate, the main benefits are the investor permit and RDB's practical support. For an exporter, a manufacturer, an energy or ICT project or a regional headquarters, the tax effect is large and the USD 500 fee is trivial next to it. A short review of your project against the conditions tells you which case you are in.
`,
    faqs: [
      { q: "What is the minimum investment for an investment certificate in Rwanda?", a: "RDB states that no minimum capital is required to register an investment project. Thresholds apply to specific incentives, such as USD 10 million for the 0% headquarters rate and USD 50 million for the seven-year tax holiday." },
      { q: "How much does a Rwanda investment certificate cost?", a: "RDB's registration fee is USD 500 or its equivalent in Rwandan francs." },
      { q: "What documents does RDB require for an investment certificate?", a: "An application letter to the CEO of RDB, a business plan with five-year projections, the certificate of incorporation, a sector licence where applicable and proof of payment of the USD 500 fee." },
      { q: "Is an investment certificate compulsory in Rwanda?", a: "No. A registered company can trade without one. It is needed to claim investment incentives and to apply for an investor residence permit." },
    ],
  },
  {
    market: "guides",
    slug: "rwanda-tax-calendar-for-companies",
    lang: "en",
    title: "Tax calendar for companies in Rwanda: every deadline in 2027",
    metaTitle: "Rwanda Tax Calendar 2027: Company Filing Deadlines",
    description:
      "Every recurring tax deadline for a company in Rwanda in 2027: PAYE, VAT, RSSB, withholding tax, corporate income tax instalments, the annual return and the trading licence.",
    keywords: ["Rwanda tax deadlines 2027", "Rwanda tax calendar", "corporate income tax Rwanda deadline", "VAT declaration Rwanda", "RRA filing dates"],
    category: "Tax compliance",
    date: D,
    readMinutes: 5,
    image: "/assets/images/rra1.jpg",
    imageAlt: "Rwanda Revenue Authority offices in Kigali",
    service: { href: "/consulting", label: "Business consulting and tax compliance" },
    body: `
A company in Rwanda has tax deadlines every month, whether or not it has earned anything. Missing one brings a fixed penalty plus interest, and a company with unfiled declarations cannot obtain the tax clearance certificate it needs for tenders, permit renewals and some bank transactions. This calendar lists the recurring dates for 2027.

## Every month, by the 15th

| Declaration | What it covers | Paid to |
| --- | --- | --- |
| PAYE | Income tax withheld from salaries paid the previous month | RRA |
| RSSB contributions | Pension, maternity and occupational hazards for the previous month | RSSB |
| VAT | Sales and purchases of the previous month, for VAT-registered companies | RRA |
| Withholding tax | 15% withheld on payments such as dividends, interest, royalties and service fees | RRA |

Small companies may be allowed to file VAT and PAYE quarterly. Check which regime your company was placed in when it registered.

## During the year: corporate income tax instalments

The tax year is the calendar year. A company pays corporate income tax in advance in three instalments, each equal to a quarter of the tax due for the previous year.

| Instalment | Deadline |
| --- | --- |
| First | 30 June 2027 |
| Second | 30 September 2027 |
| Third | 31 December 2027 |

A company in its first year has no previous tax to base instalments on.

## Once a year

| Obligation | Deadline |
| --- | --- |
| Trading licence tax for the year | 31 January 2027 |
| Annual corporate income tax declaration for 2026, with the balance of tax | 31 March 2027 |
| Financial statements for 2026, filed with the annual declaration | 31 March 2027 |

The standard corporate income tax rate is 28%. Companies whose turnover is above the level set by RRA must have their financial statements certified by a qualified accountant.

## When a deadline falls on a weekend

The deadline moves to the next working day. RRA announces any change of date on [its website](https://www.rra.gov.rw), and it is worth checking there before a holiday period.

## Nil declarations

A company with no activity still files. A declaration showing zero is a declaration; nothing filed is a default. New companies are caught by this more than by anything else, usually because the owners are abroad and assume there is nothing to report until trading starts.

## Electronic invoicing

Every sale must be invoiced through RRA's electronic billing system, known as EBM. An invoice issued outside it is not a valid tax invoice, and your client cannot deduct the VAT on it. VAT at 18% is compulsory once annual turnover passes RWF 20 million, or RWF 5 million in a quarter, and voluntary below that.

## How to stay on top of it

- Put the monthly date, the 15th, in the calendar of whoever approves payments.
- Reconcile EBM sales with the VAT declaration before filing.
- Keep the RSSB and PAYE figures from the same payroll run, so the two agencies see the same salaries.
- Ask for a tax clearance certificate once a year, even if nobody has requested one. It confirms that RRA's records agree with yours.

If your company has just been registered, see [company registration in Rwanda: cost and timeline](/guides/company-registration-rwanda-cost-and-timeline) for what happens before the first declaration, and [payroll in Rwanda in 2027](/guides/rwanda-payroll-2027-paye-rssb-rates) for the salary deductions.
`,
    faqs: [
      { q: "When is corporate income tax due in Rwanda?", a: "The annual declaration and the balance of tax are due by 31 March of the following year. Three advance instalments are due by 30 June, 30 September and 31 December." },
      { q: "When are PAYE and VAT declarations due in Rwanda?", a: "By the 15th of the month following the period they cover." },
      { q: "Does a company with no activity have to file tax returns in Rwanda?", a: "Yes. A registered company must file its declarations even when the amounts are zero." },
      { q: "What is the VAT registration threshold in Rwanda?", a: "VAT registration is compulsory when turnover exceeds RWF 20 million in a year or RWF 5 million in a quarter. The rate is 18%." },
    ],
  },
];
