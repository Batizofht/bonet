import type { ServiceContent } from "./types";

const RDB = { name: "RDB", url: "https://rdb.rw/one-stop-centre/" };
const RRA = { name: "RRA", url: "https://www.rra.gov.rw" };

/** Figures checked against rdb.rw and rra.gov.rw in December 2026 */
export const BUSINESS_REGISTRATION: ServiceContent = {
  path: "/business-registration",
  image: "/assets/photos/kigali-cbd-3.jpg",
  imageAlt: { en: "Kigali central business district", fr: "Quartier d'affaires du centre de Kigali", ch: "基加利中央商务区" },
  crumb: { en: "Company registration", fr: "Immatriculation de société", ch: "公司注册" },
  title: { en: "Company registration in Rwanda", fr: "Immatriculation de société au Rwanda", ch: "卢旺达公司注册" },
  lead: {
    en: "We register your company with the Rwanda Development Board, then set up its tax, social security and bank account so it can invoice and hire.",
    fr: "Nous immatriculons votre société auprès du Rwanda Development Board, puis mettons en place sa fiscalité, sa sécurité sociale et son compte bancaire pour qu'elle puisse facturer et embaucher.",
    ch: "我们为您在卢旺达发展局注册公司，并办理税务、社保和银行开户，使公司可以开票和雇人。",
  },
  intro: [
    {
      en: "A company in Rwanda is registered online with the Rwanda Development Board (RDB). There is no government fee, foreigners can hold all the shares, and the certificate is usually issued within one to two working days of a complete application.",
      fr: "Au Rwanda, une société s'immatricule en ligne auprès du Rwanda Development Board (RDB). Il n'y a pas de frais administratifs, des étrangers peuvent détenir toutes les parts, et le certificat est en général délivré sous un à deux jours ouvrables après le dépôt d'un dossier complet.",
      ch: "在卢旺达，公司通过卢旺达发展局（RDB）在线注册。不收取政府费用，外国人可持有全部股份，提交完整申请后通常一至两个工作日内签发证书。",
    },
    {
      en: "The registration itself is the short part. What takes time is everything around it: preparing documents that RDB will accept, activating the tax account, registering for VAT when it applies, opening a bank account and obtaining the licences your activity needs. We handle all of it, and you can do it without travelling to Kigali.",
      fr: "L'immatriculation elle-même est la partie courte. Ce qui prend du temps, c'est tout le reste : préparer des documents que le RDB acceptera, activer le compte fiscal, s'enregistrer à la TVA si nécessaire, ouvrir un compte bancaire et obtenir les licences exigées par votre activité. Nous nous chargeons de l'ensemble, sans que vous ayez à vous rendre à Kigali.",
      ch: "注册本身只是很短的一步。真正耗时的是相关事项：准备RDB认可的文件、开通税务账户、按规定办理增值税登记、开设银行账户，以及取得经营所需的许可证。这些我们全部代办，您无需亲赴基加利。",
    },
  ],
  facts: {
    heading: { en: "Key figures", fr: "Chiffres clés", ch: "关键信息" },
    rows: [
      { label: { en: "Government registration fee", fr: "Frais d'immatriculation", ch: "政府注册费" }, value: { en: "None", fr: "Aucun", ch: "无" }, source: RDB },
      { label: { en: "Minimum share capital", fr: "Capital social minimum", ch: "最低注册资本" }, value: { en: "None for a private limited company", fr: "Aucun pour une société à responsabilité limitée", ch: "私人有限公司无要求" }, source: RDB },
      { label: { en: "Foreign ownership", fr: "Détention étrangère", ch: "外资持股" }, value: { en: "Up to 100%", fr: "Jusqu'à 100 %", ch: "最高100%" }, source: RDB },
      { label: { en: "Certificate issued", fr: "Délivrance du certificat", ch: "证书签发" }, value: { en: "Usually 1 to 2 working days after a complete file", fr: "En général 1 à 2 jours ouvrables après dossier complet", ch: "材料齐全后通常1至2个工作日" } },
      { label: { en: "Tax number (TIN)", fr: "Numéro fiscal (NIF)", ch: "税号（TIN）" }, value: { en: "Issued with the certificate", fr: "Délivré avec le certificat", ch: "随证书一并签发" }, source: RRA },
      { label: { en: "Standard corporate income tax", fr: "Impôt sur les sociétés (taux normal)", ch: "企业所得税标准税率" }, value: "28%", source: RRA },
      { label: { en: "VAT", fr: "TVA", ch: "增值税" }, value: { en: "18%, compulsory above RWF 20 million annual turnover", fr: "18 %, obligatoire au-delà de 20 millions RWF de chiffre d'affaires annuel", ch: "18%，年营业额超过2000万卢旺达法郎须登记" }, source: RRA },
    ],
    note: {
      en: "Checked in December 2026. We confirm the current rules with each agency before filing.",
      fr: "Vérifié en décembre 2026. Nous confirmons les règles en vigueur auprès de chaque administration avant tout dépôt.",
      ch: "信息核实于2026年12月。递交前我们会向各机构确认现行规定。",
    },
  },
  includes: {
    heading: { en: "What we do for you", fr: "Ce que nous faisons pour vous", ch: "我们为您办理的事项" },
    items: [
      {
        title: { en: "Choosing the structure", fr: "Choix de la structure", ch: "选择公司形式" },
        text: {
          en: "Private limited company, branch of a foreign company or representative office. We explain what each means for liability, tax and the documents your head office must provide.",
          fr: "Société à responsabilité limitée, succursale d'une société étrangère ou bureau de représentation. Nous expliquons les conséquences de chacune en matière de responsabilité, de fiscalité et de documents à fournir par votre siège.",
          ch: "私人有限公司、外国公司分公司或代表处。我们说明每种形式在责任、税务及总部需提供文件方面的区别。",
        },
      },
      {
        title: { en: "Filing with RDB", fr: "Dépôt auprès du RDB", ch: "向RDB递交申请" },
        text: {
          en: "Name check, articles of association, shareholder and director details, and the online application. For a branch we also prepare the notarised resolution and power of attorney.",
          fr: "Vérification du nom, statuts, informations sur les associés et dirigeants, et demande en ligne. Pour une succursale, nous préparons aussi la résolution notariée et la procuration.",
          ch: "名称核查、公司章程、股东和董事信息以及在线申请。设立分公司的，我们还准备经公证的决议和授权书。",
        },
      },
      {
        title: { en: "Tax set-up with RRA", fr: "Mise en place fiscale auprès de la RRA", ch: "在RRA办理税务" },
        text: {
          en: "Activating the e-tax account, VAT registration when it applies, the electronic invoicing system (EBM) and a calendar of the declarations your company must file.",
          fr: "Activation du compte e-tax, enregistrement à la TVA si nécessaire, système de facturation électronique (EBM) et calendrier des déclarations que votre société doit déposer.",
          ch: "开通电子税务账户、按规定办理增值税登记、安装电子发票系统（EBM），并提供公司应申报事项的日历。",
        },
      },
      {
        title: { en: "Employer registration with RSSB", fr: "Immatriculation employeur auprès du RSSB", ch: "在RSSB办理雇主登记" },
        text: {
          en: "Your employer number and the first declaration of staff, so that pension, maternity and occupational hazard contributions are paid from the first salary.",
          fr: "Votre numéro employeur et la première déclaration du personnel, afin que les cotisations retraite, maternité et risques professionnels soient versées dès le premier salaire.",
          ch: "取得雇主编号并完成首次员工申报，从第一笔工资起即缴纳养老、生育和工伤保险。",
        },
      },
      {
        title: { en: "Bank account", fr: "Compte bancaire", ch: "银行开户" },
        text: {
          en: "We prepare the bank's file and book the appointment. Most banks ask a director to sign in person or to appoint a representative by notarised power of attorney.",
          fr: "Nous préparons le dossier de la banque et prenons le rendez-vous. La plupart des banques demandent qu'un dirigeant signe en personne ou désigne un représentant par procuration notariée.",
          ch: "我们准备银行所需材料并预约。多数银行要求董事亲自签字，或通过公证授权书委托代表办理。",
        },
      },
      {
        title: { en: "Licences and permits", fr: "Licences et permis", ch: "许可证与许可" },
        text: {
          en: "The district trading licence, any licence your sector requires, and work and residence permits for foreign directors and staff.",
          fr: "La patente du district, toute licence exigée par votre secteur, et les permis de travail et de séjour des dirigeants et salariés étrangers.",
          ch: "区级营业执照、行业所需的各类许可证，以及外籍董事和员工的工作与居留许可。",
        },
      },
    ],
  },
  timeline: {
    heading: { en: "Timeline from first call to an operating company", fr: "Calendrier, du premier appel à une société opérationnelle", ch: "从首次通话到公司运营的时间表" },
    lead: {
      en: "The times below are what a straightforward private limited company usually takes. Branches and regulated activities take longer.",
      fr: "Les délais ci-dessous correspondent à une société à responsabilité limitée simple. Les succursales et les activités réglementées prennent plus de temps.",
      ch: "以下为结构简单的私人有限公司通常所需时间。分公司和受监管行业耗时更长。",
    },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call, then a written proposal with the structure we recommend, the steps and the costs.", fr: "Un appel de 30 minutes, puis une proposition écrite avec la structure recommandée, les étapes et les coûts.", ch: "30分钟通话，随后提供书面方案，包括建议的公司形式、步骤和费用。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Documents", fr: "Documents", ch: "准备文件" },
        text: { en: "You send passports and company details. We draft the articles and check the name with RDB.", fr: "Vous envoyez passeports et informations sur la société. Nous rédigeons les statuts et vérifions le nom auprès du RDB.", ch: "您提供护照和公司信息，我们起草章程并向RDB核查名称。" },
        time: { en: "1 to 3 days", fr: "1 à 3 jours", ch: "1至3天" },
      },
      {
        title: { en: "RDB registration", fr: "Immatriculation RDB", ch: "RDB注册" },
        text: { en: "We file online. RDB issues the certificate of incorporation, which carries the company's TIN.", fr: "Nous déposons en ligne. Le RDB délivre le certificat d'immatriculation, qui porte le NIF de la société.", ch: "我们在线递交。RDB签发公司注册证书，证书载有公司税号。" },
        time: { en: "1 to 2 working days", fr: "1 à 2 jours ouvrables", ch: "1至2个工作日" },
      },
      {
        title: { en: "Tax and social security", fr: "Fiscalité et sécurité sociale", ch: "税务与社保" },
        text: { en: "E-tax account, VAT where required, EBM invoicing and RSSB employer registration.", fr: "Compte e-tax, TVA si nécessaire, facturation EBM et immatriculation employeur RSSB.", ch: "电子税务账户、按需办理增值税、EBM开票及RSSB雇主登记。" },
        time: { en: "2 to 5 working days", fr: "2 à 5 jours ouvrables", ch: "2至5个工作日" },
      },
      {
        title: { en: "Bank account", fr: "Compte bancaire", ch: "银行开户" },
        text: { en: "The bank runs its own checks on the shareholders and directors before it opens the account.", fr: "La banque effectue ses propres vérifications sur les associés et dirigeants avant d'ouvrir le compte.", ch: "银行在开户前会对股东和董事进行自己的审查。" },
        time: { en: "1 to 3 weeks", fr: "1 à 3 semaines", ch: "1至3周" },
      },
      {
        title: { en: "Licences and permits", fr: "Licences et permis", ch: "许可证与许可" },
        text: { en: "Trading licence, sector licences and work permits. A first permit application must be filed within 15 days of arrival.", fr: "Patente, licences sectorielles et permis de travail. Une première demande de permis doit être déposée dans les 15 jours suivant l'arrivée.", ch: "营业执照、行业许可证和工作许可。首次许可申请须在抵达后15天内提交。" },
        time: { en: "Depends on the activity", fr: "Selon l'activité", ch: "视行业而定" },
      },
    ],
    note: {
      en: "Bank and licence times are set by the bank and the regulator, not by us. Your proposal states what applies to your case.",
      fr: "Les délais bancaires et de licence dépendent de la banque et du régulateur, pas de nous. Votre proposition précise ce qui s'applique à votre cas.",
      ch: "银行和许可证的办理时间由银行和监管机构决定。您的方案中会写明适用于您的具体情况。",
    },
  },
  packages: {
    heading: { en: "Three levels of service", fr: "Trois niveaux de service", ch: "三种服务方案" },
    lead: {
      en: "Take only the registration, or hand us the whole set-up. The fee for each is fixed in your written proposal before any work starts.",
      fr: "Confiez-nous la seule immatriculation ou l'ensemble de l'installation. Les honoraires de chaque formule sont fixés dans votre proposition écrite avant tout démarrage.",
      ch: "您可以只委托注册，也可以将整个设立工作交给我们。每种方案的费用在开始工作前于书面方案中确定。",
    },
    items: [
      {
        name: { en: "Registration", fr: "Immatriculation", ch: "注册" },
        forWhom: { en: "For founders who have their own accountant and only need the company formed.", fr: "Pour les fondateurs qui ont déjà leur comptable et veulent seulement constituer la société.", ch: "适合已有会计、只需设立公司的创始人。" },
        points: [
          { en: "Structure advice and name check", fr: "Conseil sur la structure et vérification du nom", ch: "公司形式建议与名称核查" },
          { en: "Articles of association", fr: "Statuts", ch: "公司章程" },
          { en: "RDB filing and certificate with TIN", fr: "Dépôt au RDB et certificat avec NIF", ch: "RDB递交及含税号的证书" },
        ],
      },
      {
        name: { en: "Registration and compliance", fr: "Immatriculation et conformité", ch: "注册与合规" },
        forWhom: { en: "For companies that will invoice and hire in Rwanda from the first month.", fr: "Pour les sociétés qui factureront et embaucheront au Rwanda dès le premier mois.", ch: "适合首月即在卢旺达开票和雇人的公司。" },
        points: [
          { en: "Everything in Registration", fr: "Tout le contenu de la formule Immatriculation", ch: "包含“注册”方案全部内容" },
          { en: "RRA e-tax account, VAT and EBM invoicing", fr: "Compte e-tax RRA, TVA et facturation EBM", ch: "RRA电子税务账户、增值税及EBM开票" },
          { en: "RSSB employer registration", fr: "Immatriculation employeur RSSB", ch: "RSSB雇主登记" },
          { en: "Bank account file and appointment", fr: "Dossier bancaire et rendez-vous", ch: "银行开户材料与预约" },
        ],
      },
      {
        name: { en: "Full establishment", fr: "Installation complète", ch: "全面落地" },
        forWhom: { en: "For investors moving people and capital to Rwanda.", fr: "Pour les investisseurs qui déplacent des équipes et des capitaux au Rwanda.", ch: "适合将人员和资金迁入卢旺达的投资者。" },
        points: [
          { en: "Everything in Registration and compliance", fr: "Tout le contenu de la formule Immatriculation et conformité", ch: "包含“注册与合规”方案全部内容" },
          { en: "Sector licences and trading licence", fr: "Licences sectorielles et patente", ch: "行业许可证与营业执照" },
          { en: "Investment certificate application", fr: "Demande de certificat d'investissement", ch: "投资证书申请" },
          { en: "Work and residence permits", fr: "Permis de travail et de séjour", ch: "工作与居留许可" },
          { en: "Recruitment of the first local staff", fr: "Recrutement des premiers salariés locaux", ch: "招聘首批本地员工" },
        ],
      },
    ],
    note: {
      en: "Government fees, such as the USD 500 investment registration fee or permit fees, are listed separately in the proposal and paid to the agency at cost.",
      fr: "Les frais administratifs, comme les 500 USD d'enregistrement de l'investissement ou les frais de permis, figurent séparément dans la proposition et sont réglés à l'administration au prix coûtant.",
      ch: "政府费用（如500美元的投资登记费或许可费）在方案中单独列明，按实际金额支付给相关机构。",
    },
  },
  documents: {
    heading: { en: "Documents we ask you for", fr: "Documents que nous vous demandons", ch: "需要您提供的文件" },
    lead: {
      en: "Scanned copies are enough to start. Documents issued abroad for a branch must be notarised.",
      fr: "Des copies numérisées suffisent pour commencer. Les documents émis à l'étranger pour une succursale doivent être notariés.",
      ch: "先提供扫描件即可。设立分公司所用的境外文件须经公证。",
    },
    items: [
      { en: "Passport of each shareholder and director", fr: "Passeport de chaque associé et dirigeant", ch: "每位股东和董事的护照" },
      { en: "Two or three proposed company names", fr: "Deux ou trois noms de société proposés", ch: "两到三个拟用公司名称" },
      { en: "The activities the company will carry out", fr: "Les activités que la société exercera", ch: "公司拟从事的经营活动" },
      { en: "Share split between the shareholders", fr: "Répartition des parts entre les associés", ch: "股东之间的持股比例" },
      { en: "An address in Rwanda (we can arrange one)", fr: "Une adresse au Rwanda (nous pouvons en fournir une)", ch: "卢旺达境内地址（我们可代为安排）" },
      { en: "For a branch: certificate of incorporation, articles and a board resolution of the parent company", fr: "Pour une succursale : certificat d'immatriculation, statuts et résolution du conseil de la société mère", ch: "设立分公司：母公司的注册证书、章程和董事会决议" },
    ],
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "RDB One Stop Centre: registration and investor services", fr: "RDB One Stop Centre : immatriculation et services aux investisseurs", ch: "RDB一站式中心：注册与投资者服务" }, url: "https://rdb.rw/one-stop-centre/" },
      { label: { en: "RRA: registering a business for tax", fr: "RRA : enregistrement fiscal d'une entreprise", ch: "RRA：企业税务登记" }, url: "https://www.rra.gov.rw/en/domestic-tax-services/registration-de-registration/default-title" },
      { label: { en: "RSSB: schemes and employer contributions", fr: "RSSB : régimes et cotisations employeur", ch: "RSSB：保险计划与雇主缴费" }, url: "https://www.rssb.rw" },
      { label: { en: "DGIE: work and residence permits", fr: "DGIE : permis de travail et de séjour", ch: "DGIE：工作与居留许可" }, url: "https://migration.gov.rw/our-services/permit/employment" },
    ],
  },
  faqs: [
    {
      q: { en: "How long does it take to register a company in Rwanda?", fr: "Combien de temps faut-il pour immatriculer une société au Rwanda ?", ch: "在卢旺达注册公司需要多长时间？" },
      a: {
        en: "RDB usually issues the certificate within one to two working days of a complete online application. Allow another one to three weeks for the tax set-up and the bank account before the company can trade normally.",
        fr: "Le RDB délivre en général le certificat sous un à deux jours ouvrables après une demande en ligne complète. Comptez encore une à trois semaines pour la mise en place fiscale et le compte bancaire avant que la société puisse fonctionner normalement.",
        ch: "在线申请材料齐全后，RDB通常在一至两个工作日内签发证书。税务办理和银行开户还需一至三周，之后公司方可正常经营。",
      },
    },
    {
      q: { en: "How much does it cost to register a company in Rwanda?", fr: "Combien coûte l'immatriculation d'une société au Rwanda ?", ch: "在卢旺达注册公司要多少钱？" },
      a: {
        en: "RDB charges no fee to register a domestic company. Your costs are our service fee, which is fixed in the written proposal, and any third-party costs such as notarisation, translations or sector licences.",
        fr: "Le RDB ne facture aucun frais pour immatriculer une société locale. Vos coûts sont nos honoraires, fixés dans la proposition écrite, et les éventuels frais de tiers comme la notarisation, les traductions ou les licences sectorielles.",
        ch: "RDB对本地公司注册不收费。您的支出包括我们在书面方案中确定的服务费，以及公证、翻译或行业许可证等第三方费用。",
      },
    },
    {
      q: { en: "Can a foreigner own 100% of a company in Rwanda?", fr: "Un étranger peut-il détenir 100 % d'une société au Rwanda ?", ch: "外国人可以100%持有卢旺达公司吗？" },
      a: {
        en: "Yes. No local shareholder is required in almost every sector. A few regulated activities, such as banking and insurance, need a licence from their own regulator.",
        fr: "Oui. Aucun associé local n'est exigé dans presque tous les secteurs. Quelques activités réglementées, comme la banque et l'assurance, nécessitent une licence de leur régulateur.",
        ch: "可以。几乎所有行业都不要求本地股东。银行、保险等少数受监管行业需向相应监管机构申请牌照。",
      },
    },
    {
      q: { en: "Do I need to be in Rwanda to register?", fr: "Dois-je être au Rwanda pour l'immatriculation ?", ch: "注册时我需要在卢旺达吗？" },
      a: {
        en: "No. Registration with RDB is done online from scanned documents. You will usually need to be present, or to give a notarised power of attorney, to open the bank account.",
        fr: "Non. L'immatriculation auprès du RDB se fait en ligne à partir de documents numérisés. Votre présence, ou une procuration notariée, est en général nécessaire pour ouvrir le compte bancaire.",
        ch: "不需要。RDB注册凭扫描件在线办理。开设银行账户时通常需要您到场，或出具经公证的授权书。",
      },
    },
    {
      q: { en: "Should I register a company or a branch?", fr: "Faut-il immatriculer une société ou une succursale ?", ch: "应该注册公司还是分公司？" },
      a: {
        en: "A private limited company is a separate legal person, so the parent's liability is limited to its shares. A branch is part of the foreign company, which stays liable for its debts, and it needs notarised documents from the head office. Most investors choose a company.",
        fr: "Une société à responsabilité limitée est une personne morale distincte : la responsabilité de la société mère se limite à ses parts. Une succursale fait partie de la société étrangère, qui reste responsable de ses dettes, et exige des documents notariés du siège. La plupart des investisseurs choisissent une société.",
        ch: "私人有限公司是独立法人，母公司仅以其持股为限承担责任。分公司属于外国公司的一部分，外国公司对其债务承担责任，且需提供总部的公证文件。多数投资者选择设立公司。",
      },
    },
    {
      q: { en: "What must the company do after registration?", fr: "Que doit faire la société après l'immatriculation ?", ch: "注册后公司需要做什么？" },
      a: {
        en: "File tax declarations with RRA even when there is no activity, issue invoices through the EBM system, declare staff to RSSB each month and renew its trading licence each year. We give you a calendar of these dates.",
        fr: "Déposer ses déclarations fiscales auprès de la RRA même sans activité, émettre ses factures via le système EBM, déclarer son personnel au RSSB chaque mois et renouveler sa patente chaque année. Nous vous remettons un calendrier de ces échéances.",
        ch: "即使没有业务也须向RRA报税，通过EBM系统开具发票，每月向RSSB申报员工，并每年更新营业执照。我们会为您提供这些日期的日历。",
      },
    },
  ],
  closing: {
    title: { en: "Ready to register your company?", fr: "Prêt à immatriculer votre société ?", ch: "准备注册公司了吗？" },
    lead: {
      en: "Send us the activity you plan and the names of the shareholders. We reply with the structure we recommend and a written proposal.",
      fr: "Indiquez-nous l'activité prévue et le nom des associés. Nous répondons avec la structure recommandée et une proposition écrite.",
      ch: "请告知拟从事的业务和股东姓名。我们会回复建议的公司形式和书面方案。",
    },
  },
};
