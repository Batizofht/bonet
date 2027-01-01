import type { ServiceContent } from "./types";

const RDB = { name: "RDB", url: "https://rdb.rw/one-stop-centre/" };
const RRA = { name: "RRA", url: "https://www.rra.gov.rw" };

export const CONSULTING: ServiceContent = {
  path: "/consulting",
  image: "/assets/photos/kigali-cbd.jpg",
  imageAlt: { en: "Office buildings in central Kigali", fr: "Immeubles de bureaux dans le centre de Kigali", ch: "基加利市中心的办公楼" },
  crumb: { en: "Business consulting", fr: "Conseil aux entreprises", ch: "企业咨询" },
  title: { en: "Business plans, feasibility studies and financial advice in Rwanda", fr: "Plans d'affaires, études de faisabilité et conseil financier au Rwanda", ch: "卢旺达商业计划、可行性研究与财务咨询" },
  lead: {
    en: "We write the documents that RDB, banks and your own board ask for, using Rwandan costs, tax rates and rules.",
    fr: "Nous rédigeons les documents demandés par le RDB, les banques et votre conseil d'administration, avec les coûts, les taux et les règles du Rwanda.",
    ch: "我们为您编制RDB、银行及董事会所需的文件，采用卢旺达的实际成本、税率和法规。",
  },
  intro: [
    {
      en: "Most foreign companies need three things on paper before they commit money to Rwanda: a business plan, a view of what the project will cost and earn, and a list of the licences and taxes that apply. Our finance team in Kigali prepares all three.",
      fr: "La plupart des sociétés étrangères ont besoin de trois documents avant d'engager des fonds au Rwanda : un plan d'affaires, une estimation des coûts et des revenus du projet, et la liste des licences et impôts applicables. Notre équipe finance à Kigali prépare les trois.",
      ch: "多数外国公司在向卢旺达投入资金前需要三份书面材料：商业计划、项目成本与收益测算，以及适用的许可证和税种清单。我们在基加利的财务团队可全部编制。",
    },
    {
      en: "The work is built on figures you can check. Salaries include the employer's social security contributions, tax is calculated at the rate your activity really pays, and each licence is named with the agency that issues it.",
      fr: "Le travail repose sur des chiffres vérifiables. Les salaires incluent les cotisations patronales, l'impôt est calculé au taux réellement applicable à votre activité, et chaque licence est citée avec l'organisme qui la délivre.",
      ch: "我们的工作以可核实的数据为基础。工资包含雇主社保缴费，税款按您业务实际适用的税率计算，每项许可证均注明签发机构。",
    },
  ],
  facts: {
    heading: { en: "Figures every plan for Rwanda uses", fr: "Chiffres utilisés dans tout plan pour le Rwanda", ch: "卢旺达商业计划常用数据" },
    rows: [
      { label: { en: "Corporate income tax", fr: "Impôt sur les sociétés", ch: "企业所得税" }, value: { en: "28% standard rate", fr: "28 % (taux normal)", ch: "标准税率28%" }, source: RRA },
      { label: { en: "VAT", fr: "TVA", ch: "增值税" }, value: "18%", source: RRA },
      { label: { en: "Pension contribution in 2027", fr: "Cotisation retraite en 2027", ch: "2027年养老金缴费" }, value: { en: "14% of gross salary, half paid by the employer", fr: "14 % du salaire brut, dont la moitié à la charge de l'employeur", ch: "工资总额的14%，雇主承担一半" } },
      { label: { en: "RDB projections", fr: "Projections exigées par le RDB", ch: "RDB要求的预测" }, value: { en: "Five years, for an investment certificate", fr: "Cinq ans, pour un certificat d'investissement", ch: "申请投资证书须提供五年预测" }, source: RDB },
    ],
    note: { en: "Checked in December 2026.", fr: "Vérifié en décembre 2026.", ch: "信息核实于2026年12月。" },
  },
  includes: {
    heading: { en: "What we prepare", fr: "Ce que nous préparons", ch: "我们编制的内容" },
    items: [
      {
        title: { en: "Business plan", fr: "Plan d'affaires", ch: "商业计划" },
        text: { en: "Market, operations, staffing and five-year financial projections, in the format RDB and Rwandan banks accept.", fr: "Marché, exploitation, effectifs et projections financières sur cinq ans, au format accepté par le RDB et les banques rwandaises.", ch: "涵盖市场、运营、人员配置及五年财务预测，采用RDB和卢旺达银行认可的格式。" },
      },
      {
        title: { en: "Feasibility study", fr: "Étude de faisabilité", ch: "可行性研究" },
        text: { en: "Whether the project works in Rwanda: demand, suppliers, land and premises, licences, costs and the break-even point.", fr: "Le projet est-il viable au Rwanda : demande, fournisseurs, terrain et locaux, licences, coûts et seuil de rentabilité.", ch: "论证项目在卢旺达是否可行：需求、供应商、土地与场所、许可证、成本及盈亏平衡点。" },
      },
      {
        title: { en: "Financial model and tax review", fr: "Modèle financier et revue fiscale", ch: "财务模型与税务审查" },
        text: { en: "A spreadsheet model you can change yourself, with corporate tax, VAT, withholding taxes and payroll costs worked in.", fr: "Un modèle sur tableur que vous pouvez modifier, intégrant l'impôt sur les sociétés, la TVA, les retenues à la source et les charges salariales.", ch: "可自行调整的电子表格模型，已计入企业所得税、增值税、预提税和薪资成本。" },
      },
      {
        title: { en: "Project review", fr: "Revue de projet", ch: "项目审查" },
        text: { en: "An independent check of a project already under way: spending against budget, compliance with RRA and RSSB, and what to correct.", fr: "Un contrôle indépendant d'un projet en cours : dépenses par rapport au budget, conformité RRA et RSSB, et points à corriger.", ch: "对在建项目进行独立检查：支出与预算对比、RRA和RSSB合规情况及需整改事项。" },
      },
    ],
  },
  timeline: {
    heading: { en: "How long the work takes", fr: "Durée des travaux", ch: "工作周期" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call about the project, then a written proposal with the scope, the fee and the delivery date.", fr: "Un appel de 30 minutes sur le projet, puis une proposition écrite précisant le périmètre, les honoraires et la date de remise.", ch: "就项目进行30分钟通话，随后提供书面方案，列明范围、费用和交付日期。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Information from you", fr: "Vos informations", ch: "您提供的信息" },
        text: { en: "We send one list of the figures and documents we need. Where you have no local figure, we collect it in Kigali.", fr: "Nous envoyons une liste unique des chiffres et documents nécessaires. Si une donnée locale vous manque, nous la collectons à Kigali.", ch: "我们发送一份所需数据和文件清单。如您缺少本地数据，我们在基加利代为收集。" },
        time: { en: "About 1 week", fr: "Environ 1 semaine", ch: "约1周" },
      },
      {
        title: { en: "Draft", fr: "Projet", ch: "初稿" },
        text: { en: "A full draft for your comments, with the assumptions listed on one page.", fr: "Un projet complet pour vos commentaires, avec les hypothèses réunies sur une page.", ch: "完整初稿供您审阅，假设条件汇总于一页。" },
        time: { en: "1 to 3 weeks", fr: "1 à 3 semaines", ch: "1至3周" },
      },
      {
        title: { en: "Final document", fr: "Document final", ch: "终稿" },
        text: { en: "Your comments worked in, and the document delivered in English or French.", fr: "Vos commentaires intégrés, document remis en anglais ou en français.", ch: "纳入您的意见，以英文或法文交付。" },
        time: { en: "A few days", fr: "Quelques jours", ch: "数日" },
      },
    ],
    note: {
      en: "Typical times for a single project. A study that needs field surveys takes longer, and we say so in the proposal.",
      fr: "Délais habituels pour un projet. Une étude nécessitant des enquêtes de terrain prend plus de temps, ce que nous précisons dans la proposition.",
      ch: "以上为单个项目的通常周期。需实地调研的研究耗时更长，我们会在方案中说明。",
    },
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "RDB One Stop Centre: what an investment application must contain", fr: "RDB One Stop Centre : contenu d'une demande d'investissement", ch: "RDB一站式中心：投资申请须包含的内容" }, url: "https://rdb.rw/one-stop-centre/" },
      { label: { en: "RRA: domestic taxes", fr: "RRA : impôts nationaux", ch: "RRA：国内税" }, url: "https://www.rra.gov.rw/en/taxes-fees/domestic-taxes" },
      { label: { en: "RSSB: employer contributions", fr: "RSSB : cotisations des employeurs", ch: "RSSB：雇主缴费" }, url: "https://www.rssb.rw" },
    ],
  },
  faqs: [
    {
      q: { en: "Do I need a business plan to register a company in Rwanda?", fr: "Faut-il un plan d'affaires pour immatriculer une société au Rwanda ?", ch: "在卢旺达注册公司需要商业计划吗？" },
      a: {
        en: "No. RDB registers a company without one. You need a business plan or feasibility study with five-year projections when you apply for an investment certificate, and most banks ask for one before they lend.",
        fr: "Non. Le RDB immatricule une société sans plan d'affaires. Il vous en faut un, ou une étude de faisabilité avec projections sur cinq ans, pour demander un certificat d'investissement, et la plupart des banques en exigent un avant de prêter.",
        ch: "不需要。RDB注册公司无需商业计划。申请投资证书时须提交含五年预测的商业计划或可行性研究，多数银行放贷前也会要求。",
      },
    },
    {
      q: { en: "In which languages do you deliver?", fr: "Dans quelles langues livrez-vous ?", ch: "交付文件使用哪些语言？" },
      a: {
        en: "English or French, the two languages RDB and Rwandan banks work in. We hold meetings in English, French or Chinese.",
        fr: "En anglais ou en français, les deux langues de travail du RDB et des banques rwandaises. Nos réunions se tiennent en anglais, en français ou en chinois.",
        ch: "英文或法文，即RDB和卢旺达银行的工作语言。会议可用英文、法文或中文进行。",
      },
    },
    {
      q: { en: "How much does a business plan cost?", fr: "Combien coûte un plan d'affaires ?", ch: "商业计划的费用是多少？" },
      a: {
        en: "It depends on the size of the project and how much information you already have. The fee is fixed in the written proposal you receive within 48 hours of the first call, before any work starts.",
        fr: "Cela dépend de la taille du projet et des informations dont vous disposez déjà. Les honoraires sont fixés dans la proposition écrite que vous recevez sous 48 heures après le premier appel, avant tout début de travail.",
        ch: "取决于项目规模和您已有的资料。费用在首次通话后48小时内提供的书面方案中确定，工作开始前即已明确。",
      },
    },
    {
      q: { en: "Can you review a plan we have already written?", fr: "Pouvez-vous relire un plan déjà rédigé ?", ch: "可以审阅我们已写好的计划吗？" },
      a: {
        en: "Yes. We check it against Rwandan tax rates, payroll costs and licence requirements, and return it with corrections.",
        fr: "Oui. Nous le vérifions au regard des taux d'imposition, des charges salariales et des licences exigées au Rwanda, et vous le renvoyons corrigé.",
        ch: "可以。我们对照卢旺达的税率、薪资成本和许可证要求进行核查，并附修改意见返还。",
      },
    },
  ],
  closing: {
    title: { en: "Tell us about the project you are planning", fr: "Parlez-nous du projet que vous préparez", ch: "告诉我们您的项目计划" },
    lead: {
      en: "Say what you want to build or sell and roughly how much you plan to invest. We reply with a written proposal.",
      fr: "Indiquez ce que vous souhaitez produire ou vendre et le montant approximatif de l'investissement. Nous répondons par une proposition écrite.",
      ch: "请说明您计划生产或销售的内容以及大致投资金额。我们将以书面方案回复。",
    },
  },
};
