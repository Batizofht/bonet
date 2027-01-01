import type { ServiceContent } from "./types";

const RDB = { name: "RDB", url: "https://rdb.rw/one-stop-centre/" };
const RRA = { name: "RRA", url: "https://www.rra.gov.rw" };

/** Requirements and incentives as published on rdb.rw/one-stop-centre, checked December 2026 */
export const INVESTMENT: ServiceContent = {
  path: "/investment",
  image: "/assets/images/kiga1.jpeg",
  imageAlt: { en: "Kigali city centre at dusk", fr: "Centre de Kigali au crépuscule", ch: "黄昏时分的基加利市中心" },
  crumb: { en: "Investment certificate", fr: "Certificat d'investissement", ch: "投资证书" },
  title: { en: "Investment certificate and tax incentives in Rwanda", fr: "Certificat d'investissement et incitations fiscales au Rwanda", ch: "卢旺达投资证书与税收优惠" },
  lead: {
    en: "We register your investment with the Rwanda Development Board and apply for the incentives your project qualifies for.",
    fr: "Nous enregistrons votre investissement auprès du Rwanda Development Board et demandons les incitations auxquelles votre projet est éligible.",
    ch: "我们为您在卢旺达发展局登记投资，并申请项目符合条件的优惠政策。",
  },
  intro: [
    {
      en: "An investment certificate is issued by the Rwanda Development Board (RDB) once it has reviewed your business plan. It registers your project as an investment under Rwanda's investment law, which is what gives access to tax incentives, to investor residence permits and to RDB's help with land, construction and utilities.",
      fr: "Le certificat d'investissement est délivré par le Rwanda Development Board (RDB) après examen de votre plan d'affaires. Il enregistre votre projet comme investissement au sens de la loi rwandaise, ce qui ouvre l'accès aux incitations fiscales, aux permis de séjour investisseur et à l'appui du RDB pour le foncier, la construction et les raccordements.",
      ch: "投资证书由卢旺达发展局（RDB）在审核您的商业计划后签发。它将您的项目登记为卢旺达投资法下的投资，由此可享受税收优惠、投资者居留许可，以及RDB在土地、建设和公用设施方面的协助。",
    },
    {
      en: "The certificate is not automatic and the incentives are not the same for everyone. Each incentive has its own conditions, such as the sector, the amount invested or the share of production exported. We tell you before you apply which ones your project can realistically claim.",
      fr: "Le certificat n'est pas automatique et les incitations ne sont pas les mêmes pour tous. Chacune a ses conditions : secteur, montant investi ou part de la production exportée. Nous vous indiquons avant la demande celles que votre projet peut raisonnablement obtenir.",
      ch: "证书并非自动获得，优惠政策也因项目而异。每项优惠都有各自的条件，如行业、投资金额或出口比例。申请前我们会告知您的项目实际可以申请哪些优惠。",
    },
  ],
  facts: {
    heading: { en: "Key figures", fr: "Chiffres clés", ch: "关键信息" },
    rows: [
      { label: { en: "Issued by", fr: "Délivré par", ch: "签发机构" }, value: { en: "RDB One Stop Centre", fr: "RDB One Stop Centre", ch: "RDB一站式中心" }, source: RDB },
      { label: { en: "Registration fee", fr: "Frais d'enregistrement", ch: "登记费" }, value: { en: "USD 500 or the equivalent in Rwandan francs", fr: "500 USD ou l'équivalent en francs rwandais", ch: "500美元或等值卢旺达法郎" }, source: RDB },
      { label: { en: "Minimum investment to register", fr: "Investissement minimum pour s'enregistrer", ch: "登记所需最低投资额" }, value: { en: "None", fr: "Aucun", ch: "无" }, source: RDB },
      { label: { en: "Standard corporate income tax", fr: "Impôt sur les sociétés (taux normal)", ch: "企业所得税标准税率" }, value: "28%", source: RRA },
      { label: { en: "Preferential rates", fr: "Taux préférentiels", ch: "优惠税率" }, value: { en: "15%, 3% or 0% for qualifying investments", fr: "15 %, 3 % ou 0 % pour les investissements éligibles", ch: "合格投资适用15%、3%或0%" }, source: RDB },
    ],
    note: {
      en: "Checked in December 2026. RDB decides each application on its own facts.",
      fr: "Vérifié en décembre 2026. Le RDB statue sur chaque demande au cas par cas.",
      ch: "信息核实于2026年12月。RDB根据每份申请的具体情况作出决定。",
    },
  },
  table: {
    heading: { en: "Incentives and who qualifies", fr: "Incitations et conditions d'éligibilité", ch: "优惠政策及适用条件" },
    lead: {
      en: "The main incentives in Rwanda's investment law, as published by RDB. Every one applies to qualifying investments only.",
      fr: "Les principales incitations de la loi rwandaise sur l'investissement, telles que publiées par le RDB. Toutes ne s'appliquent qu'aux investissements éligibles.",
      ch: "以下为RDB公布的卢旺达投资法主要优惠政策，均仅适用于合格投资。",
    },
    columns: [
      { en: "Incentive", fr: "Incitation", ch: "优惠" },
      { en: "Who qualifies", fr: "Qui est éligible", ch: "适用对象" },
    ],
    rows: [
      [
        { en: "0% corporate income tax", fr: "Impôt sur les sociétés à 0 %", ch: "0%企业所得税" },
        { en: "An international company with its headquarters or regional office in Rwanda, investing at least USD 10 million and meeting the staffing and spending conditions.", fr: "Société internationale ayant son siège ou son bureau régional au Rwanda, investissant au moins 10 millions USD et respectant les conditions d'emploi et de dépenses.", ch: "总部或区域办事处设在卢旺达、投资不少于1000万美元并满足雇员和支出条件的国际公司。" },
      ],
      [
        { en: "3% corporate income tax", fr: "Impôt sur les sociétés à 3 %", ch: "3%企业所得税" },
        { en: "Pure holding companies, special purpose vehicles and collective investment schemes that meet the law's conditions.", fr: "Sociétés holding pures, véhicules ad hoc et organismes de placement collectif remplissant les conditions de la loi.", ch: "符合法定条件的纯控股公司、特殊目的公司和集合投资计划。" },
      ],
      [
        { en: "15% corporate income tax", fr: "Impôt sur les sociétés à 15 %", ch: "15%企业所得税" },
        { en: "Registered investors in priority activities, including exports, energy, transport and ICT.", fr: "Investisseurs enregistrés dans des activités prioritaires, dont l'exportation, l'énergie, le transport et les TIC.", ch: "从事出口、能源、交通和信息通信等优先行业的已登记投资者。" },
      ],
      [
        { en: "Tax holiday of up to seven years", fr: "Exonération jusqu'à sept ans", ch: "最长七年免税期" },
        { en: "Investments of at least USD 50 million in the sectors listed in the law.", fr: "Investissements d'au moins 50 millions USD dans les secteurs énumérés par la loi.", ch: "在法律列明的行业投资不少于5000万美元。" },
      ],
      [
        { en: "Accelerated depreciation of 50% in the first year", fr: "Amortissement accéléré de 50 % la première année", ch: "首年50%加速折旧" },
        { en: "Qualifying investments in new or used assets.", fr: "Investissements éligibles en actifs neufs ou d'occasion.", ch: "对新资产或二手资产的合格投资。" },
      ],
      [
        { en: "Capital gains tax exemption", fr: "Exonération de l'impôt sur les plus-values", ch: "资本利得税豁免" },
        { en: "Registered investors, under the conditions of the investment law.", fr: "Investisseurs enregistrés, dans les conditions de la loi sur l'investissement.", ch: "已登记投资者，按投资法规定的条件。" },
      ],
      [
        { en: "VAT refund within 15 days", fr: "Remboursement de TVA sous 15 jours", ch: "15天内增值税退税" },
        { en: "Registered investors, counted from the day RRA receives the supporting documents.", fr: "Investisseurs enregistrés, à compter de la réception des justificatifs par la RRA.", ch: "已登记投资者，自RRA收到证明文件之日起计算。" },
      ],
      [
        { en: "Non-tax support", fr: "Appui non fiscal", ch: "非税务支持" },
        { en: "Help with visas and work permits, environmental assessment, land and construction permits and utility connections.", fr: "Aide pour les visas et permis de travail, l'étude d'impact environnemental, les permis fonciers et de construire et les raccordements.", ch: "协助办理签证和工作许可、环境评估、土地与建设许可及公用设施接入。" },
      ],
    ],
    note: {
      en: "Rwandan companies also trade duty-free within the East African Community and COMESA, and export to the European Union under Everything But Arms.",
      fr: "Les sociétés rwandaises commercent aussi en franchise de droits au sein de la Communauté d'Afrique de l'Est et du COMESA, et exportent vers l'Union européenne sous le régime Tout sauf les armes.",
      ch: "卢旺达公司还可在东非共同体和东南非共同市场内免关税贸易，并依“除武器外全部免税”安排向欧盟出口。",
    },
  },
  includes: {
    heading: { en: "What we do for you", fr: "Ce que nous faisons pour vous", ch: "我们为您办理的事项" },
    items: [
      {
        title: { en: "Eligibility review", fr: "Analyse d'éligibilité", ch: "资格评估" },
        text: { en: "We compare your project with the conditions of each incentive and tell you which are worth applying for.", fr: "Nous comparons votre projet aux conditions de chaque incitation et vous indiquons celles qui méritent une demande.", ch: "我们将您的项目与各项优惠条件逐一对照，告知哪些值得申请。" },
      },
      {
        title: { en: "Business plan to RDB's format", fr: "Plan d'affaires au format du RDB", ch: "符合RDB格式的商业计划" },
        text: { en: "RDB asks for a business plan or feasibility study with five-year financial projections. We prepare it with you or review the one you have.", fr: "Le RDB demande un plan d'affaires ou une étude de faisabilité avec des projections financières sur cinq ans. Nous le préparons avec vous ou relisons le vôtre.", ch: "RDB要求提交含五年财务预测的商业计划或可行性研究。我们与您共同编制，或审阅您已有的文件。" },
      },
      {
        title: { en: "Application and follow-up", fr: "Demande et suivi", ch: "申请与跟进" },
        text: { en: "We file the application, answer RDB's questions and collect the certificate.", fr: "Nous déposons la demande, répondons aux questions du RDB et retirons le certificat.", ch: "我们递交申请、答复RDB的问询并领取证书。" },
      },
      {
        title: { en: "Using the certificate", fr: "Utilisation du certificat", ch: "证书的使用" },
        text: { en: "Investor residence permits with DGIE, incentive claims with RRA and the sector licences your project needs.", fr: "Permis de séjour investisseur auprès de la DGIE, demandes d'incitations auprès de la RRA et licences sectorielles nécessaires à votre projet.", ch: "向DGIE申请投资者居留许可，向RRA申请优惠，并办理项目所需的行业许可证。" },
      },
    ],
  },
  timeline: {
    heading: { en: "Timeline for an investment certificate", fr: "Calendrier d'un certificat d'investissement", ch: "投资证书办理时间表" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call, then a written proposal that names the incentives we think you qualify for.", fr: "Un appel de 30 minutes, puis une proposition écrite indiquant les incitations auxquelles vous nous semblez éligible.", ch: "30分钟通话，随后提供书面方案，列明我们认为您符合条件的优惠。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Company registration", fr: "Immatriculation de la société", ch: "公司注册" },
        text: { en: "The applicant must be a company registered in Rwanda. If you do not have one yet, we register it first.", fr: "Le demandeur doit être une société immatriculée au Rwanda. Si vous n'en avez pas encore, nous l'immatriculons d'abord.", ch: "申请人须为在卢旺达注册的公司。如尚未注册，我们先办理公司注册。" },
        time: { en: "1 to 2 working days", fr: "1 à 2 jours ouvrables", ch: "1至2个工作日" },
      },
      {
        title: { en: "Business plan and file", fr: "Plan d'affaires et dossier", ch: "商业计划与材料" },
        text: { en: "Business plan with five-year projections, sector licence where one applies and proof of the USD 500 fee.", fr: "Plan d'affaires avec projections sur cinq ans, licence sectorielle le cas échéant et preuve du paiement des 500 USD.", ch: "含五年预测的商业计划、适用的行业许可证及500美元缴费凭证。" },
        time: { en: "1 to 3 weeks", fr: "1 à 3 semaines", ch: "1至3周" },
      },
      {
        title: { en: "RDB review", fr: "Examen par le RDB", ch: "RDB审核" },
        text: { en: "RDB studies the project and may ask for clarifications before it issues the certificate.", fr: "Le RDB étudie le projet et peut demander des précisions avant de délivrer le certificat.", ch: "RDB审查项目，签发证书前可能要求补充说明。" },
        time: { en: "Set by RDB", fr: "Fixé par le RDB", ch: "由RDB决定" },
      },
    ],
    note: {
      en: "RDB does not publish a fixed processing time for the certificate. The time needed to prepare the business plan depends on how much of it you already have.",
      fr: "Le RDB ne publie pas de délai fixe pour le certificat. Le temps de préparation du plan d'affaires dépend de ce dont vous disposez déjà.",
      ch: "RDB未公布证书的固定办理时限。商业计划的准备时间取决于您已有材料的完备程度。",
    },
  },
  documents: {
    heading: { en: "What RDB asks for", fr: "Ce que demande le RDB", ch: "RDB要求的材料" },
    items: [
      { en: "Application letter addressed to the Chief Executive Officer of RDB", fr: "Lettre de demande adressée au directeur général du RDB", ch: "致RDB首席执行官的申请函" },
      { en: "Business plan or feasibility study, with five-year income projections", fr: "Plan d'affaires ou étude de faisabilité, avec projections de revenus sur cinq ans", ch: "商业计划或可行性研究，含五年收入预测" },
      { en: "Certificate of incorporation of the company", fr: "Certificat d'immatriculation de la société", ch: "公司注册证书" },
      { en: "Licence from the sector regulator, where the activity needs one", fr: "Licence du régulateur sectoriel, si l'activité l'exige", ch: "行业监管机构颁发的许可证（如业务需要）" },
      { en: "Proof of payment of the USD 500 registration fee", fr: "Preuve du paiement des 500 USD de frais d'enregistrement", ch: "500美元登记费的缴费凭证" },
    ],
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "RDB One Stop Centre: investment registration", fr: "RDB One Stop Centre : enregistrement des investissements", ch: "RDB一站式中心：投资登记" }, url: "https://rdb.rw/one-stop-centre/" },
      { label: { en: "RRA: corporate income tax", fr: "RRA : impôt sur les sociétés", ch: "RRA：企业所得税" }, url: "https://www.rra.gov.rw/en/taxes-fees/domestic-taxes/income-tax/corporate-income-tax-cit" },
      { label: { en: "DGIE: investor residence permits", fr: "DGIE : permis de séjour investisseur", ch: "DGIE：投资者居留许可" }, url: "https://migration.gov.rw/our-services/business-investor" },
    ],
  },
  faqs: [
    {
      q: { en: "Is there a minimum investment to get an investment certificate in Rwanda?", fr: "Y a-t-il un investissement minimum pour obtenir un certificat d'investissement au Rwanda ?", ch: "在卢旺达取得投资证书有最低投资额要求吗？" },
      a: {
        en: "RDB states that no minimum capital is required to register an investment project at its One Stop Centre. The thresholds apply to individual incentives: USD 10 million for the 0% headquarters rate and USD 50 million for the seven-year tax holiday.",
        fr: "Le RDB indique qu'aucun capital minimum n'est exigé pour enregistrer un projet d'investissement à son One Stop Centre. Les seuils concernent certaines incitations : 10 millions USD pour le taux de 0 % des sièges et 50 millions USD pour l'exonération de sept ans.",
        ch: "RDB表示，在其一站式中心登记投资项目不要求最低资本。门槛适用于个别优惠：总部0%税率需投资1000万美元，七年免税期需投资5000万美元。",
      },
    },
    {
      q: { en: "How much does the investment certificate cost?", fr: "Combien coûte le certificat d'investissement ?", ch: "投资证书费用是多少？" },
      a: {
        en: "RDB charges a registration fee of USD 500 or its equivalent in Rwandan francs. Our fee for preparing and filing the application is fixed in your written proposal.",
        fr: "Le RDB facture des frais d'enregistrement de 500 USD ou leur équivalent en francs rwandais. Nos honoraires de préparation et de dépôt sont fixés dans votre proposition écrite.",
        ch: "RDB收取500美元或等值卢旺达法郎的登记费。我们准备和递交申请的服务费在书面方案中确定。",
      },
    },
    {
      q: { en: "Does every company in Rwanda pay 15% corporate tax?", fr: "Toutes les sociétés au Rwanda paient-elles 15 % d'impôt ?", ch: "卢旺达所有公司都按15%缴纳企业所得税吗？" },
      a: {
        en: "No. The standard rate is 28%. The 15% rate is a preferential rate for registered investors in priority activities such as exports, energy, transport and ICT.",
        fr: "Non. Le taux normal est de 28 %. Le taux de 15 % est un taux préférentiel réservé aux investisseurs enregistrés dans des activités prioritaires comme l'exportation, l'énergie, le transport et les TIC.",
        ch: "不是。标准税率为28%。15%是优惠税率，适用于出口、能源、交通和信息通信等优先行业的已登记投资者。",
      },
    },
    {
      q: { en: "Do I need an investment certificate to do business in Rwanda?", fr: "Faut-il un certificat d'investissement pour exercer au Rwanda ?", ch: "在卢旺达经营必须有投资证书吗？" },
      a: {
        en: "No. A registered company can trade without one. You need the certificate to claim the incentives in the investment law and to apply for an investor residence permit.",
        fr: "Non. Une société immatriculée peut exercer sans certificat. Il est nécessaire pour bénéficier des incitations de la loi sur l'investissement et pour demander un permis de séjour investisseur.",
        ch: "不是。已注册的公司无需投资证书即可经营。申请投资法规定的优惠和投资者居留许可时才需要该证书。",
      },
    },
    {
      q: { en: "Can a foreign investor get a residence permit with the certificate?", fr: "Un investisseur étranger peut-il obtenir un permis de séjour avec le certificat ?", ch: "外国投资者凭证书可以取得居留许可吗？" },
      a: {
        en: "Yes. DGIE's investor permit classes ask for the investment certificate and the company's registration certificate. A first permit costs RWF 150,000 and is valid for up to two years.",
        fr: "Oui. Les classes de permis investisseur de la DGIE exigent le certificat d'investissement et le certificat d'immatriculation de la société. Un premier permis coûte 150 000 RWF et est valable jusqu'à deux ans.",
        ch: "可以。DGIE的投资者许可类别要求提供投资证书和公司注册证书。首次许可费用为150,000卢旺达法郎，有效期最长两年。",
      },
    },
  ],
  closing: {
    title: { en: "Find out which incentives your project qualifies for", fr: "Découvrez les incitations auxquelles votre projet est éligible", ch: "了解您的项目符合哪些优惠条件" },
    lead: {
      en: "Tell us the sector, the amount you plan to invest and where you will sell. We reply with a written assessment.",
      fr: "Indiquez-nous le secteur, le montant prévu et vos marchés. Nous répondons par une analyse écrite.",
      ch: "请告知行业、拟投资金额和销售市场。我们将以书面评估回复。",
    },
  },
};
