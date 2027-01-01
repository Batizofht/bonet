import type { ServiceContent } from "./types";

const RRA_PAYE = { name: "RRA", url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" };
const RSSB = { name: "RSSB", url: "https://www.rssb.rw/schemes/pension-scheme" };

/**
 * PAYE bands are those of RRA's PAYE calculator. Pension rates follow the
 * presidential order on the pension scheme (12% from January 2025, 14% from
 * January 2027). Checked December 2026.
 */
export const EMPLOYER_OF_RECORD: ServiceContent = {
  path: "/employer-of-record-rwanda",
  image: "/assets/images/talent.jpg",
  imageAlt: { en: "Staff at work in an office in Kigali", fr: "Employés au travail dans un bureau à Kigali", ch: "基加利办公室中工作的员工" },
  crumb: { en: "Employer of record and payroll", fr: "Portage salarial et paie", ch: "名义雇主与薪资" },
  title: { en: "Employer of record and payroll in Rwanda", fr: "Portage salarial et paie au Rwanda", ch: "卢旺达名义雇主与薪资服务" },
  lead: {
    en: "Employ people in Rwanda without opening a company, or hand us the monthly payroll of the company you already have.",
    fr: "Employez du personnel au Rwanda sans créer de société, ou confiez-nous la paie mensuelle de la société que vous avez déjà.",
    ch: "无需设立公司即可在卢旺达雇用员工，或将现有公司的月度薪资交由我们办理。",
  },
  intro: [
    {
      en: "An employer of record is a company in Rwanda that employs your staff on your behalf. Bonet Elite Services signs the employment contract, pays the salary, withholds income tax and pays social security, while you direct the person's daily work. It lets a foreign company have people on the ground in Rwanda before it has registered its own entity.",
      fr: "L'employeur officiel (employer of record) est une société rwandaise qui emploie votre personnel pour votre compte. Bonet Elite Services signe le contrat de travail, verse le salaire, retient l'impôt sur le revenu et paie les cotisations sociales, tandis que vous dirigez le travail au quotidien. Une entreprise étrangère peut ainsi avoir du personnel sur place avant d'avoir immatriculé sa propre entité.",
      ch: "名义雇主是指在卢旺达代您雇用员工的公司。Bonet Elite Services签订劳动合同、发放工资、代扣所得税并缴纳社保，您则负责安排员工的日常工作。外国公司由此可在注册自己的实体之前，先在卢旺达拥有人员。",
    },
    {
      en: "If you already have a Rwandan company, the same team runs your payroll: payslips, the monthly PAYE declaration to the Rwanda Revenue Authority and the monthly contributions to the Rwanda Social Security Board.",
      fr: "Si vous avez déjà une société rwandaise, la même équipe gère votre paie : bulletins de salaire, déclaration mensuelle PAYE auprès de la Rwanda Revenue Authority et cotisations mensuelles auprès du Rwanda Social Security Board.",
      ch: "如您已有卢旺达公司，同一团队可为您管理薪资：工资单、每月向卢旺达税务局申报PAYE，以及每月向卢旺达社保局缴费。",
    },
  ],
  facts: {
    heading: { en: "Payroll figures for 2027", fr: "Chiffres de la paie pour 2027", ch: "2027年薪资数据" },
    rows: [
      { label: { en: "Income tax (PAYE)", fr: "Impôt sur le revenu (PAYE)", ch: "个人所得税（PAYE）" }, value: { en: "0% to 30%, by monthly band", fr: "0 % à 30 %, par tranche mensuelle", ch: "0%至30%，按月分级" }, source: RRA_PAYE },
      { label: { en: "Pension contribution", fr: "Cotisation retraite", ch: "养老金缴费" }, value: { en: "14% of gross salary from 1 January 2027: 7% employer, 7% employee", fr: "14 % du salaire brut à partir du 1er janvier 2027 : 7 % employeur, 7 % salarié", ch: "自2027年1月1日起为总工资的14%：雇主7%，员工7%" }, source: RSSB },
      { label: { en: "Maternity leave contribution", fr: "Cotisation congé de maternité", ch: "产假缴费" }, value: { en: "0.6% of gross salary: 0.3% employer, 0.3% employee", fr: "0,6 % du salaire brut : 0,3 % employeur, 0,3 % salarié", ch: "总工资的0.6%：雇主0.3%，员工0.3%" }, source: { name: "RSSB", url: "https://www.rssb.rw/schemes/maternity-leave-scheme" } },
      { label: { en: "Occupational hazards", fr: "Risques professionnels", ch: "工伤保险" }, value: { en: "2% of gross salary, paid by the employer", fr: "2 % du salaire brut, à la charge de l'employeur", ch: "总工资的2%，由雇主承担" }, source: { name: "RSSB", url: "https://www.rssb.rw/schemes/oh-scheme" } },
      { label: { en: "Community health insurance", fr: "Assurance maladie communautaire", ch: "社区医疗保险" }, value: { en: "0.5% of net salary, withheld from the employee", fr: "0,5 % du salaire net, retenu au salarié", ch: "净工资的0.5%，从员工工资中代扣" }, source: { name: "RSSB", url: "https://www.rssb.rw/schemes/cbhi-scheme" } },
      { label: { en: "Declarations", fr: "Déclarations", ch: "申报期限" }, value: { en: "By the 15th of the following month", fr: "Au plus tard le 15 du mois suivant", ch: "次月15日之前" }, source: { name: "RRA", url: "https://www.rra.gov.rw" } },
    ],
    note: {
      en: "Checked in December 2026. The pension rate was 12% in 2025 and 2026 and is set to rise by two points a year to 20% in 2030.",
      fr: "Vérifié en décembre 2026. Le taux de retraite était de 12 % en 2025 et 2026 ; il doit augmenter de deux points par an pour atteindre 20 % en 2030.",
      ch: "信息核实于2026年12月。养老金费率在2025和2026年为12%，此后每年上调两个百分点，至2030年达到20%。",
    },
  },
  table: {
    heading: { en: "Monthly PAYE bands", fr: "Tranches mensuelles PAYE", ch: "PAYE月度税级" },
    lead: {
      en: "Income tax on employment is withheld by the employer each month on these bands.",
      fr: "L'employeur retient chaque mois l'impôt sur les salaires selon ces tranches.",
      ch: "雇主每月按以下税级代扣工资所得税。",
    },
    columns: [
      { en: "Monthly taxable salary", fr: "Salaire mensuel imposable", ch: "月应税工资" },
      { en: "Rate", fr: "Taux", ch: "税率" },
    ],
    rows: [
      [{ en: "RWF 0 to 60,000", fr: "0 à 60 000 RWF", ch: "0至60,000卢旺达法郎" }, "0%"],
      [{ en: "RWF 60,001 to 100,000", fr: "60 001 à 100 000 RWF", ch: "60,001至100,000卢旺达法郎" }, "10%"],
      [{ en: "RWF 100,001 to 200,000", fr: "100 001 à 200 000 RWF", ch: "100,001至200,000卢旺达法郎" }, "20%"],
      [{ en: "Above RWF 200,000", fr: "Au-delà de 200 000 RWF", ch: "超过200,000卢旺达法郎" }, "30%"],
    ],
    note: {
      en: "Source: Rwanda Revenue Authority PAYE calculator. Each rate applies only to the part of the salary inside its band.",
      fr: "Source : calculateur PAYE de la Rwanda Revenue Authority. Chaque taux ne s'applique qu'à la part du salaire comprise dans sa tranche.",
      ch: "来源：卢旺达税务局PAYE计算器。各税率仅适用于落入该级距的工资部分。",
    },
  },
  includes: {
    heading: { en: "What we do for you", fr: "Ce que nous faisons pour vous", ch: "我们为您做什么" },
    items: [
      {
        title: { en: "Employment contracts", fr: "Contrats de travail", ch: "劳动合同" },
        text: { en: "Written contracts that follow Rwanda's labour law on probation, working hours, leave and notice, in English or French.", fr: "Contrats écrits, en anglais ou en français, conformes au droit du travail rwandais en matière d'essai, d'horaires, de congés et de préavis.", ch: "符合卢旺达劳动法关于试用期、工时、休假和通知期规定的书面合同，提供英文或法文版本。" },
      },
      {
        title: { en: "Monthly payroll", fr: "Paie mensuelle", ch: "月度薪资" },
        text: { en: "Gross-to-net calculation, payslips and salary payment in Rwandan francs on the date you choose.", fr: "Calcul du brut au net, bulletins de salaire et versement des salaires en francs rwandais à la date de votre choix.", ch: "税前税后计算、工资单，并在您指定的日期以卢旺达法郎发放工资。" },
      },
      {
        title: { en: "PAYE and RSSB", fr: "PAYE et RSSB", ch: "PAYE与RSSB" },
        text: { en: "Monthly declarations and payments to RRA and RSSB, with the receipts sent to you.", fr: "Déclarations et paiements mensuels auprès de la RRA et du RSSB, avec envoi des reçus.", ch: "每月向RRA和RSSB申报并缴款，并将收据发送给您。" },
      },
      {
        title: { en: "Onboarding and exits", fr: "Entrées et départs", ch: "入职与离职" },
        text: { en: "Registering each employee with RSSB, and handling resignations, terminations and final pay in line with the law.", fr: "Immatriculation de chaque salarié au RSSB, et gestion des démissions, licenciements et soldes de tout compte dans le respect de la loi.", ch: "为每位员工办理RSSB登记，并依法处理辞职、解雇和最终结算。" },
      },
      {
        title: { en: "Work permits", fr: "Permis de travail", ch: "工作许可" },
        text: { en: "For foreign staff we file the work permit with DGIE, with Bonet as the sponsoring employer where we are the employer of record.", fr: "Pour le personnel étranger, nous déposons le permis de travail auprès de la DGIE, Bonet étant l'employeur parrain lorsque nous sommes l'employeur officiel.", ch: "对于外籍员工，我们向DGIE递交工作许可申请；当我们担任名义雇主时，由Bonet作为担保雇主。" },
      },
      {
        title: { en: "Moving to your own company", fr: "Passage à votre propre société", ch: "转入您自己的公司" },
        text: { en: "When you register your Rwandan company, we transfer the staff to it and can keep running the payroll.", fr: "Lorsque vous immatriculez votre société rwandaise, nous lui transférons le personnel et pouvons continuer à gérer la paie.", ch: "当您注册卢旺达公司后，我们将员工转入该公司，并可继续管理薪资。" },
      },
    ],
  },
  packages: {
    heading: { en: "Three ways to use the service", fr: "Trois façons d'utiliser le service", ch: "三种服务方式" },
    lead: {
      en: "The monthly fee per employee is fixed in your written proposal.",
      fr: "Les honoraires mensuels par salarié sont fixés dans votre proposition écrite.",
      ch: "每位员工的月服务费在书面方案中确定。",
    },
    items: [
      {
        name: { en: "Employer of record", fr: "Portage salarial", ch: "名义雇主" },
        forWhom: { en: "You have no company in Rwanda yet, or do not want one for a small team.", fr: "Vous n'avez pas encore de société au Rwanda, ou n'en voulez pas pour une petite équipe.", ch: "您在卢旺达尚无公司，或不希望为小团队单独设立公司。" },
        points: [
          { en: "Bonet is the legal employer", fr: "Bonet est l'employeur légal", ch: "Bonet为法定雇主" },
          { en: "Contract, payroll, PAYE and RSSB", fr: "Contrat, paie, PAYE et RSSB", ch: "合同、薪资、PAYE和RSSB" },
          { en: "Work permit sponsorship for foreign staff", fr: "Parrainage du permis de travail pour le personnel étranger", ch: "为外籍员工提供工作许可担保" },
          { en: "One monthly invoice: salary cost plus our fee", fr: "Une seule facture mensuelle : coût salarial et honoraires", ch: "每月一张发票：用工成本加服务费" },
        ],
      },
      {
        name: { en: "Payroll for your company", fr: "Paie de votre société", ch: "为您的公司代理薪资" },
        forWhom: { en: "You have a registered company in Rwanda and want payroll handled outside.", fr: "Vous avez une société immatriculée au Rwanda et souhaitez externaliser la paie.", ch: "您在卢旺达已有注册公司，希望将薪资外包。" },
        points: [
          { en: "Your company stays the employer", fr: "Votre société reste l'employeur", ch: "您的公司仍为雇主" },
          { en: "Payslips and salary payment file", fr: "Bulletins de salaire et fichier de virement", ch: "工资单与工资付款文件" },
          { en: "Monthly PAYE and RSSB declarations", fr: "Déclarations mensuelles PAYE et RSSB", ch: "每月PAYE和RSSB申报" },
          { en: "Year-end summaries for your accountant", fr: "Récapitulatifs annuels pour votre comptable", ch: "为您的会计提供年终汇总" },
        ],
      },
      {
        name: { en: "Recruitment and payroll", fr: "Recrutement et paie", ch: "招聘与薪资" },
        forWhom: { en: "You need us to find the people as well.", fr: "Vous souhaitez aussi que nous trouvions les candidats.", ch: "您同时需要我们寻找人选。" },
        points: [
          { en: "Search and shortlisting", fr: "Recherche et présélection", ch: "搜寻与初选" },
          { en: "Reference and qualification checks", fr: "Vérification des références et des diplômes", ch: "背景与资历核查" },
          { en: "Contract and onboarding", fr: "Contrat et intégration", ch: "合同与入职" },
          { en: "Then either service above", fr: "Puis l'un des deux services ci-dessus", ch: "随后可选上述任一服务" },
        ],
      },
    ],
  },
  timeline: {
    heading: { en: "Timeline to a first employee", fr: "Calendrier jusqu'au premier salarié", ch: "雇用首位员工的时间表" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call, then a written proposal with the employment cost for each role and our monthly fee.", fr: "Un appel de 30 minutes, puis une proposition écrite indiquant le coût d'emploi de chaque poste et nos honoraires mensuels.", ch: "30分钟通话后，提供书面方案，列明每个职位的用工成本和我们的月服务费。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Service agreement", fr: "Contrat de service", ch: "服务协议" },
        text: { en: "We sign an agreement that sets out who directs the work, who pays what and how the arrangement ends.", fr: "Nous signons un contrat précisant qui dirige le travail, qui paie quoi et comment la collaboration prend fin.", ch: "签署协议，明确由谁安排工作、各方承担的费用以及合作如何终止。" },
        time: { en: "2 to 3 days", fr: "2 à 3 jours", ch: "2至3天" },
      },
      {
        title: { en: "Contract and registration", fr: "Contrat et immatriculation", ch: "合同与登记" },
        text: { en: "We sign the employment contract with the employee and register them with RSSB.", fr: "Nous signons le contrat de travail avec le salarié et l'immatriculons au RSSB.", ch: "我们与员工签订劳动合同，并为其办理RSSB登记。" },
        time: { en: "2 to 5 working days", fr: "2 à 5 jours ouvrés", ch: "2至5个工作日" },
      },
      {
        title: { en: "First payroll", fr: "Première paie", ch: "首次发薪" },
        text: { en: "Salary is paid at month end. PAYE and RSSB are declared by the 15th of the following month.", fr: "Le salaire est versé en fin de mois. PAYE et RSSB sont déclarés au plus tard le 15 du mois suivant.", ch: "月底发放工资。次月15日前申报PAYE和RSSB。" },
        time: { en: "Monthly", fr: "Chaque mois", ch: "每月" },
      },
    ],
    note: {
      en: "A foreign employee also needs a work permit, which must be applied for within 15 days of arrival in Rwanda.",
      fr: "Un salarié étranger doit aussi obtenir un permis de travail, à demander dans les 15 jours suivant son arrivée au Rwanda.",
      ch: "外籍员工还需办理工作许可，须在抵达卢旺达后15天内提出申请。",
    },
  },
  documents: {
    heading: { en: "What we need to start", fr: "Ce qu'il nous faut pour commencer", ch: "启动所需资料" },
    items: [
      { en: "Job title, duties and place of work for each role", fr: "Intitulé, missions et lieu de travail de chaque poste", ch: "每个职位的名称、职责和工作地点" },
      { en: "Gross monthly salary and any allowances", fr: "Salaire mensuel brut et indemnités éventuelles", ch: "月总工资及各项津贴" },
      { en: "Start date and contract length", fr: "Date de début et durée du contrat", ch: "入职日期和合同期限" },
      { en: "Copy of the employee's ID or passport", fr: "Copie de la pièce d'identité ou du passeport du salarié", ch: "员工身份证或护照复印件" },
      { en: "For foreign staff: diplomas, CV and police clearance for the work permit", fr: "Pour le personnel étranger : diplômes, CV et extrait de casier judiciaire pour le permis de travail", ch: "外籍员工：办理工作许可所需的学历、简历和无犯罪记录证明" },
    ],
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方来源" },
    items: [
      { label: { en: "RRA: PAYE calculator and bands", fr: "RRA : calculateur et tranches PAYE", ch: "RRA：PAYE计算器与税级" }, url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" },
      { label: { en: "RSSB: pension scheme", fr: "RSSB : régime de retraite", ch: "RSSB：养老金计划" }, url: "https://www.rssb.rw/schemes/pension-scheme" },
      { label: { en: "RSSB: maternity leave scheme", fr: "RSSB : régime du congé de maternité", ch: "RSSB：产假计划" }, url: "https://www.rssb.rw/schemes/maternity-leave-scheme" },
      { label: { en: "DGIE: employment permits", fr: "DGIE : permis de travail", ch: "DGIE：就业许可" }, url: "https://migration.gov.rw/our-services/permit/employment" },
    ],
  },
  faqs: [
    {
      q: { en: "What is an employer of record in Rwanda?", fr: "Qu'est-ce que le portage salarial (employer of record) au Rwanda ?", ch: "什么是卢旺达的名义雇主？" },
      a: {
        en: "It is a locally registered company that becomes the legal employer of your staff. It signs the contract, runs payroll and pays PAYE and RSSB contributions, while you manage the person's work. You do not need your own Rwandan company.",
        fr: "C'est une société immatriculée localement qui devient l'employeur légal de votre personnel. Elle signe le contrat, gère la paie et verse les contributions PAYE et RSSB, tandis que vous dirigez le travail. Vous n'avez pas besoin de votre propre société rwandaise.",
        ch: "即在当地注册、成为您员工法定雇主的公司。它签订合同、管理薪资并缴纳PAYE和RSSB，您则负责管理员工的工作。您无需拥有自己的卢旺达公司。",
      },
    },
    {
      q: { en: "What does it cost to employ someone in Rwanda?", fr: "Combien coûte l'emploi d'un salarié au Rwanda ?", ch: "在卢旺达雇用一名员工成本是多少？" },
      a: {
        en: "On top of the gross salary, the employer pays 7% pension, 0.3% maternity and 2% occupational hazards contributions from January 2027, about 9.3% in total. Income tax and the employee's own contributions are withheld from the gross salary.",
        fr: "En plus du salaire brut, l'employeur verse à partir de janvier 2027 7 % de retraite, 0,3 % de maternité et 2 % de risques professionnels, soit environ 9,3 % au total. L'impôt sur le revenu et les cotisations du salarié sont retenus sur le salaire brut.",
        ch: "自2027年1月起，雇主在总工资之外还需缴纳7%养老金、0.3%产假和2%工伤保险，合计约9.3%。所得税和员工本人的缴费从总工资中代扣。",
      },
    },
    {
      q: { en: "What are the PAYE rates in Rwanda?", fr: "Quels sont les taux PAYE au Rwanda ?", ch: "卢旺达的PAYE税率是多少？" },
      a: {
        en: "Monthly salary up to RWF 60,000 is taxed at 0%, from RWF 60,001 to 100,000 at 10%, from RWF 100,001 to 200,000 at 20%, and the part above RWF 200,000 at 30%.",
        fr: "Le salaire mensuel est imposé à 0 % jusqu'à 60 000 RWF, à 10 % de 60 001 à 100 000 RWF, à 20 % de 100 001 à 200 000 RWF, et à 30 % pour la part supérieure à 200 000 RWF.",
        ch: "月工资60,000卢旺达法郎以内税率为0%，60,001至100,000为10%，100,001至200,000为20%，超过200,000的部分为30%。",
      },
    },
    {
      q: { en: "What is the pension contribution rate in 2027?", fr: "Quel est le taux de cotisation retraite en 2027 ?", ch: "2027年养老金费率是多少？" },
      a: {
        en: "From 1 January 2027 the total pension contribution is 14% of gross salary, shared equally between employer and employee. It was 12% in 2025 and 2026 and is scheduled to reach 20% in 2030.",
        fr: "À partir du 1er janvier 2027, la cotisation retraite totale est de 14 % du salaire brut, partagée à parts égales entre employeur et salarié. Elle était de 12 % en 2025 et 2026 et doit atteindre 20 % en 2030.",
        ch: "自2027年1月1日起，养老金总缴费为总工资的14%，由雇主和员工平均分担。2025和2026年为12%，计划于2030年达到20%。",
      },
    },
    {
      q: { en: "When are payroll taxes due?", fr: "Quand les charges sur salaires sont-elles dues ?", ch: "薪资税何时缴纳？" },
      a: {
        en: "PAYE is declared and paid to the Rwanda Revenue Authority by the 15th of the month after the salary is paid. RSSB contributions follow the same monthly cycle.",
        fr: "Le PAYE est déclaré et payé à la Rwanda Revenue Authority au plus tard le 15 du mois suivant le versement du salaire. Les cotisations RSSB suivent le même cycle mensuel.",
        ch: "PAYE须在发薪次月15日前向卢旺达税务局申报并缴纳。RSSB缴费遵循相同的月度周期。",
      },
    },
    {
      q: { en: "Can an employer of record sponsor a work permit?", fr: "L'employeur officiel peut-il parrainer un permis de travail ?", ch: "名义雇主可以担保工作许可吗？" },
      a: {
        en: "Yes. As the legal employer, Bonet provides the employment contract and the recommendation letter that DGIE requires for a sponsored skilled worker permit (class H2).",
        fr: "Oui. En tant qu'employeur légal, Bonet fournit le contrat de travail et la lettre de recommandation exigés par la DGIE pour un permis de travailleur qualifié parrainé (classe H2).",
        ch: "可以。作为法定雇主，Bonet提供DGIE对雇主担保技术人员许可（H2类）所要求的劳动合同和推荐信。",
      },
    },
  ],
  closing: {
    title: { en: "Hiring in Rwanda this quarter?", fr: "Vous recrutez au Rwanda ce trimestre ?", ch: "本季度计划在卢旺达招聘？" },
    lead: {
      en: "Send us the roles and salaries you have in mind. We reply with the full monthly cost for each one.",
      fr: "Envoyez-nous les postes et salaires envisagés. Nous vous répondons avec le coût mensuel complet de chacun.",
      ch: "请告知您拟设的职位和薪资，我们将回复每个职位的完整月度成本。",
    },
  },
};
