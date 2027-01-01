import type { ServiceContent } from "./types";

const MIFOTRA = { name: "MIFOTRA", url: "https://www.mifotra.gov.rw" };
const RRA = { name: "RRA", url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" };

/** Labour figures from Law 66/2018 as amended by Law 027/2023 and Ministerial Order 01/MIFOTRA/23, checked December 2026 */
export const HR: ServiceContent = {
  path: "/hr-recruitment",
  image: "/assets/photos/kigali-cbd-2.jpg",
  imageAlt: { en: "Office towers in central Kigali", fr: "Immeubles de bureaux dans le centre de Kigali", ch: "基加利市中心的办公楼" },
  crumb: { en: "HR and recruitment", fr: "RH et recrutement", ch: "人力资源与招聘" },
  title: { en: "Recruitment, contracts and HR support in Rwanda", fr: "Recrutement, contrats et appui RH au Rwanda", ch: "卢旺达招聘、劳动合同与人力资源支持" },
  lead: {
    en: "We find your staff in Rwanda, write contracts that follow Rwandan labour law and keep your payroll and RSSB filings in order.",
    fr: "Nous recrutons votre personnel au Rwanda, rédigeons des contrats conformes au droit du travail rwandais et tenons votre paie et vos déclarations RSSB à jour.",
    ch: "我们为您在卢旺达招聘员工，起草符合卢旺达劳动法的合同，并处理薪资和RSSB申报。",
  },
  intro: [
    {
      en: "A foreign company that hires in Rwanda has to do four things correctly from the first employee: sign a contract that follows the labour law, register the employee with RSSB, withhold PAYE each month, and keep the records a labour inspector can ask for.",
      fr: "Une société étrangère qui embauche au Rwanda doit, dès le premier salarié, faire quatre choses correctement : signer un contrat conforme au droit du travail, inscrire le salarié au RSSB, retenir l'impôt sur salaire (PAYE) chaque mois et tenir les registres qu'un inspecteur du travail peut demander.",
      ch: "外国公司在卢旺达雇人，从第一名员工起就须做好四件事：签订符合劳动法的合同、为员工办理RSSB登记、每月代扣个人所得税（PAYE），并保存劳动监察员可能查阅的记录。",
    },
    {
      en: "We do this work for you or set it up so that your own team can run it. Recruitment, contracts, policies and payroll can be taken together or one at a time.",
      fr: "Nous réalisons ce travail pour vous ou le mettons en place pour que votre équipe le gère. Recrutement, contrats, règlement et paie peuvent être confiés ensemble ou séparément.",
      ch: "我们可代为办理，也可为您搭建流程由贵司团队自行管理。招聘、合同、制度和薪资可整体委托，也可单项委托。",
    },
  ],
  facts: {
    heading: { en: "Employment rules in brief", fr: "Règles d'emploi en bref", ch: "用工规定概要" },
    rows: [
      { label: { en: "Working week", fr: "Semaine de travail", ch: "每周工时" }, value: { en: "40 hours maximum", fr: "40 heures au maximum", ch: "最长40小时" }, source: MIFOTRA },
      { label: { en: "Annual leave", fr: "Congé annuel", ch: "年假" }, value: { en: "18 working days, rising to 21 with length of service", fr: "18 jours ouvrables, jusqu'à 21 selon l'ancienneté", ch: "18个工作日，随工龄增至最多21天" }, source: MIFOTRA },
      { label: { en: "Maternity leave", fr: "Congé de maternité", ch: "产假" }, value: { en: "14 weeks, paid", fr: "14 semaines, rémunérées", ch: "14周带薪" }, source: MIFOTRA },
      { label: { en: "PAYE", fr: "Impôt sur salaire (PAYE)", ch: "个人所得税（PAYE）" }, value: { en: "0% to 30% in four monthly bands", fr: "0 % à 30 % en quatre tranches mensuelles", ch: "0%至30%，按月分四档" }, source: RRA },
      { label: { en: "Pension contribution in 2027", fr: "Cotisation retraite en 2027", ch: "2027年养老金缴费" }, value: { en: "14% of gross salary, 7% employer and 7% employee", fr: "14 % du salaire brut, 7 % employeur et 7 % salarié", ch: "工资总额的14%，雇主与员工各7%" } },
    ],
    note: {
      en: "Checked in December 2026 against the labour law of 2018 as amended in 2023.",
      fr: "Vérifié en décembre 2026 au regard de la loi sur le travail de 2018 modifiée en 2023.",
      ch: "信息核实于2026年12月，依据2018年劳动法及其2023年修订。",
    },
  },
  includes: {
    heading: { en: "What we do for you", fr: "Ce que nous faisons pour vous", ch: "我们为您办理的事项" },
    items: [
      {
        title: { en: "Recruitment", fr: "Recrutement", ch: "招聘" },
        text: { en: "We write the job description, advertise, screen and interview, check references and give you a shortlist. You make the final choice.", fr: "Nous rédigeons la fiche de poste, publions l'annonce, présélectionnons et menons les entretiens, vérifions les références et vous remettons une liste restreinte. Le choix final vous revient.", ch: "我们撰写职位说明、发布招聘信息、筛选面试、核实背景并提供候选人短名单，最终人选由您决定。" },
      },
      {
        title: { en: "Employment contracts", fr: "Contrats de travail", ch: "劳动合同" },
        text: { en: "Contracts in English or French that follow Rwandan labour law on hours, leave, probation and termination.", fr: "Contrats en anglais ou en français, conformes au droit rwandais sur la durée du travail, les congés, la période d'essai et la rupture.", ch: "英文或法文合同，在工时、休假、试用期和解除方面符合卢旺达劳动法。" },
      },
      {
        title: { en: "HR policies", fr: "Règlement et politiques RH", ch: "人力资源制度" },
        text: { en: "Internal rules, leave and disciplinary procedures and the staff handbook, written for your company.", fr: "Règlement intérieur, procédures de congé et disciplinaires et manuel du personnel, rédigés pour votre société.", ch: "为贵司量身制定内部规章、休假与纪律程序及员工手册。" },
      },
      {
        title: { en: "Payroll and RSSB", fr: "Paie et RSSB", ch: "薪资与RSSB" },
        text: { en: "Monthly payslips, PAYE declared to RRA and contributions declared to RSSB by the 15th of the following month.", fr: "Bulletins mensuels, PAYE déclaré à la RRA et cotisations déclarées au RSSB au plus tard le 15 du mois suivant.", ch: "每月工资单，并于次月15日前向RRA申报PAYE、向RSSB申报社保缴费。" },
      },
      {
        title: { en: "Staff training", fr: "Formation du personnel", ch: "员工培训" },
        text: { en: "Induction for new teams and short courses on the topics you choose, held at your office or ours.", fr: "Intégration des nouvelles équipes et formations courtes sur les sujets de votre choix, dans vos locaux ou les nôtres.", ch: "新团队入职培训及您指定主题的短期课程，可在贵司或我司办公室进行。" },
      },
      {
        title: { en: "Foreign staff", fr: "Personnel étranger", ch: "外籍员工" },
        text: { en: "Work and residence permits with DGIE for the employees you bring from abroad, and for their families.", fr: "Permis de travail et de séjour auprès de la DGIE pour les salariés venus de l'étranger et leur famille.", ch: "为从国外派来的员工及其家属向DGIE办理工作和居留许可。" },
      },
    ],
  },
  timeline: {
    heading: { en: "How a recruitment runs", fr: "Déroulement d'un recrutement", ch: "招聘流程" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call about the role, then a written proposal with the steps, the timeline and our fee.", fr: "Un appel de 30 minutes sur le poste, puis une proposition écrite avec les étapes, le calendrier et nos honoraires.", ch: "就岗位进行30分钟通话，随后提供书面方案，列明步骤、时间表和费用。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Job description and advert", fr: "Fiche de poste et annonce", ch: "职位说明与招聘广告" },
        text: { en: "We agree the job description and salary range with you and publish the advert.", fr: "Nous arrêtons avec vous la fiche de poste et la fourchette salariale, puis publions l'annonce.", ch: "与您确认职位说明和薪资范围后发布招聘信息。" },
        time: { en: "A few days", fr: "Quelques jours", ch: "数日" },
      },
      {
        title: { en: "Screening and interviews", fr: "Présélection et entretiens", ch: "筛选与面试" },
        text: { en: "We screen applications, interview and check references, then send you a shortlist with our notes.", fr: "Nous trions les candidatures, menons les entretiens et vérifions les références, puis vous adressons une liste restreinte commentée.", ch: "我们筛选简历、面试并核实背景，随后附评语提交短名单。" },
        time: { en: "2 to 3 weeks", fr: "2 à 3 semaines", ch: "2至3周" },
      },
      {
        title: { en: "Offer and contract", fr: "Offre et contrat", ch: "录用与合同" },
        text: { en: "You interview the shortlist and choose. We prepare the contract and register the employee with RSSB.", fr: "Vous recevez les candidats retenus et choisissez. Nous préparons le contrat et inscrivons le salarié au RSSB.", ch: "您面试短名单并作出选择。我们准备合同并为员工办理RSSB登记。" },
        time: { en: "About 1 week", fr: "Environ 1 semaine", ch: "约1周" },
      },
    ],
    note: {
      en: "Typical times for one position. Senior or specialist roles can take longer, and the candidate's notice period comes on top.",
      fr: "Délais habituels pour un poste. Les fonctions de direction ou spécialisées peuvent prendre plus de temps, et le préavis du candidat s'y ajoute.",
      ch: "以上为单个岗位的通常周期。高级或专业岗位可能更久，且须另计候选人的离职通知期。",
    },
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "Ministry of Public Service and Labour (MIFOTRA)", fr: "Ministère de la Fonction publique et du Travail (MIFOTRA)", ch: "公共服务与劳动部（MIFOTRA）" }, url: "https://www.mifotra.gov.rw" },
      { label: { en: "RRA: PAYE calculator", fr: "RRA : calculateur PAYE", ch: "RRA：PAYE计算器" }, url: "https://www.rra.gov.rw/en/tax-calculator/paye-calculator" },
      { label: { en: "RSSB: employer registration and contributions", fr: "RSSB : inscription et cotisations des employeurs", ch: "RSSB：雇主登记与缴费" }, url: "https://www.rssb.rw" },
      { label: { en: "DGIE: employment permits", fr: "DGIE : permis de travail", ch: "DGIE：工作许可" }, url: "https://migration.gov.rw/our-services/permit/employment" },
    ],
  },
  faqs: [
    {
      q: { en: "How many hours is the working week in Rwanda?", fr: "Quelle est la durée hebdomadaire du travail au Rwanda ?", ch: "卢旺达每周工作时间是多少？" },
      a: {
        en: "The maximum is 40 hours a week. It was reduced from 45 hours by a ministerial order in 2023.",
        fr: "Le maximum est de 40 heures par semaine. Il a été ramené de 45 à 40 heures par un arrêté ministériel en 2023.",
        ch: "每周最长40小时。2023年的部长令将其由45小时减至40小时。",
      },
    },
    {
      q: { en: "How much annual leave does an employee get in Rwanda?", fr: "À combien de jours de congé annuel un salarié a-t-il droit au Rwanda ?", ch: "卢旺达员工享有多少年假？" },
      a: {
        en: "18 working days a year, which is one and a half days a month. One day is added for every three years of service, up to 21 working days.",
        fr: "18 jours ouvrables par an, soit un jour et demi par mois. Un jour s'ajoute tous les trois ans d'ancienneté, dans la limite de 21 jours ouvrables.",
        ch: "每年18个工作日，即每月一天半。每满三年工龄增加一天，最多21个工作日。",
      },
    },
    {
      q: { en: "What does an employer pay on top of the salary?", fr: "Que paie l'employeur en plus du salaire ?", ch: "除工资外雇主还需支付什么？" },
      a: {
        en: "The employer's share of social security contributions to RSSB. For pension this is 7% of gross salary from 1 January 2027. The employee's PAYE and own contributions are withheld from the salary, not added to it.",
        fr: "La part patronale des cotisations sociales au RSSB. Pour la retraite, elle est de 7 % du salaire brut à compter du 1er janvier 2027. Le PAYE et les cotisations salariales sont retenus sur le salaire, sans s'y ajouter.",
        ch: "雇主须向RSSB缴纳社保的雇主部分。养老金方面，自2027年1月1日起为工资总额的7%。员工的PAYE和个人缴费从工资中代扣，不另行增加成本。",
      },
    },
    {
      q: { en: "Can we hire in Rwanda before we have a company there?", fr: "Peut-on embaucher au Rwanda sans y avoir de société ?", ch: "尚未在卢旺达设立公司，可以雇人吗？" },
      a: {
        en: "Not directly. An employer must be registered with RRA and RSSB. We can register a company for you, which usually takes one to two working days at RDB once the application is complete.",
        fr: "Pas directement. Un employeur doit être enregistré auprès de la RRA et du RSSB. Nous pouvons immatriculer une société pour vous, ce qui prend généralement un à deux jours ouvrables au RDB une fois le dossier complet.",
        ch: "不能直接雇用。雇主须在RRA和RSSB登记。我们可为您注册公司，材料齐全后RDB通常一至两个工作日办结。",
      },
    },
    {
      q: { en: "How is your recruitment fee set?", fr: "Comment vos honoraires de recrutement sont-ils fixés ?", ch: "招聘服务费如何确定？" },
      a: {
        en: "It is fixed in the written proposal, before the search starts. It depends on the seniority of the role and the number of positions.",
        fr: "Ils sont fixés dans la proposition écrite, avant le début de la recherche. Ils dépendent du niveau du poste et du nombre de recrutements.",
        ch: "费用在书面方案中确定，早于招聘启动。具体取决于岗位级别和招聘人数。",
      },
    },
  ],
  closing: {
    title: { en: "Tell us which roles you need to fill", fr: "Dites-nous quels postes vous devez pourvoir", ch: "告诉我们您需要招聘的岗位" },
    lead: {
      en: "Send the job titles, the number of people and your start date. We reply with a written proposal.",
      fr: "Envoyez les intitulés de poste, le nombre de personnes et la date de démarrage. Nous répondons par une proposition écrite.",
      ch: "请发送职位名称、人数和计划到岗日期。我们将以书面方案回复。",
    },
  },
};
