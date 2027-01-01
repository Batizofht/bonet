import type { ServiceContent } from "./types";

const DGIE = { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/employment" };
const DGIE_GENERAL = { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/general-information" };

/**
 * Classes, fees, validity and documents are those published on
 * migration.gov.rw (employment, business-investor, dependant and
 * general-information pages), read in December 2026.
 */
export const WORK_PERMITS: ServiceContent = {
  path: "/work-permits-rwanda",
  image: "/assets/photos/kigali-cbd-2.jpg",
  imageAlt: { en: "Office towers in central Kigali", fr: "Immeubles de bureaux dans le centre de Kigali", ch: "基加利市中心的办公楼" },
  crumb: { en: "Work permits", fr: "Permis de travail", ch: "工作许可" },
  title: { en: "Work permits and residence permits in Rwanda", fr: "Permis de travail et de séjour au Rwanda", ch: "卢旺达工作许可与居留许可" },
  lead: {
    en: "We prepare and file work permit applications with Rwanda's immigration directorate for foreign employees, investors and their families.",
    fr: "Nous préparons et déposons les demandes de permis de travail auprès de la direction de l'immigration du Rwanda, pour les salariés étrangers, les investisseurs et leur famille.",
    ch: "我们为外籍员工、投资者及其家属准备工作许可申请，并向卢旺达移民局递交。",
  },
  intro: [
    {
      en: "A foreigner who works in Rwanda needs a temporary residence permit that allows employment. It is issued by the Directorate General of Immigration and Emigration (DGIE), and the class depends on who the person is: an employee sponsored by a company, a skilled worker in a shortage occupation, an investor, or a family member.",
      fr: "Un étranger qui travaille au Rwanda doit détenir un permis de séjour temporaire autorisant l'emploi. Il est délivré par la Direction générale de l'immigration et de l'émigration (DGIE), et sa classe dépend de la personne : salarié parrainé par une entreprise, travailleur qualifié dans un métier en pénurie, investisseur ou membre de la famille.",
      ch: "外国人在卢旺达工作，须持有允许就业的临时居留许可。该许可由移民总局（DGIE）签发，类别取决于申请人身份：由公司担保的员工、从事紧缺职业的技术人员、投资者或家属。",
    },
    {
      en: "Most refusals and delays come from the file, not from the rules: a police clearance that is too old, a diploma that has not been translated, or a contract that does not match the permit class. We check each document before it is submitted and file the application through IremboGov on your behalf.",
      fr: "La plupart des refus et des retards tiennent au dossier et non aux règles : un extrait de casier judiciaire trop ancien, un diplôme non traduit ou un contrat qui ne correspond pas à la classe du permis. Nous vérifions chaque document avant le dépôt et soumettons la demande sur IremboGov pour votre compte.",
      ch: "多数拒签和延误源于材料问题，而非规定本身：无犯罪记录证明过期、学历未翻译，或合同与许可类别不符。我们在递交前逐一核对文件，并代您通过IremboGov提交申请。",
    },
  ],
  facts: {
    heading: { en: "Key figures", fr: "Chiffres clés", ch: "关键信息" },
    rows: [
      { label: { en: "Issued by", fr: "Délivré par", ch: "签发机构" }, value: { en: "Directorate General of Immigration and Emigration", fr: "Direction générale de l'immigration et de l'émigration", ch: "移民总局" }, source: DGIE },
      { label: { en: "Skilled worker permit (H1, H2)", fr: "Permis de travailleur qualifié (H1, H2)", ch: "技术人员许可（H1、H2）" }, value: { en: "RWF 150,000", fr: "150 000 RWF", ch: "150,000卢旺达法郎" }, source: DGIE },
      { label: { en: "Validity", fr: "Validité", ch: "有效期" }, value: { en: "Up to three years (H1) or two years (H2)", fr: "Jusqu'à trois ans (H1) ou deux ans (H2)", ch: "最长三年（H1）或两年（H2）" }, source: DGIE },
      { label: { en: "First application", fr: "Première demande", ch: "首次申请" }, value: { en: "Within 15 days of arriving in Rwanda", fr: "Dans les 15 jours suivant l'arrivée au Rwanda", ch: "抵达卢旺达后15天内" }, source: DGIE_GENERAL },
      { label: { en: "Dependant permit", fr: "Permis de personne à charge", ch: "家属许可" }, value: { en: "Half of the fee paid by the main applicant", fr: "La moitié des frais payés par le demandeur principal", ch: "主申请人费用的一半" }, source: { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/dependant" } },
      { label: { en: "East African Community citizens", fr: "Ressortissants de la Communauté d'Afrique de l'Est", ch: "东非共同体公民" }, value: { en: "No fee for a resident permit", fr: "Permis de séjour sans frais", ch: "居留许可免费" }, source: DGIE_GENERAL },
    ],
    note: {
      en: "Checked in December 2026. DGIE does not refund the fee if an application is refused or withdrawn.",
      fr: "Vérifié en décembre 2026. La DGIE ne rembourse pas les frais en cas de refus ou de retrait de la demande.",
      ch: "信息核实于2026年12月。申请被拒或撤回时，DGIE不退还费用。",
    },
  },
  table: {
    heading: { en: "Which permit class applies", fr: "Quelle classe de permis s'applique", ch: "适用哪一类许可" },
    lead: {
      en: "The classes foreign companies and investors use most, as listed by DGIE.",
      fr: "Les classes les plus utilisées par les entreprises et investisseurs étrangers, telles que répertoriées par la DGIE.",
      ch: "以下为外国企业和投资者最常用的类别，以DGIE公布为准。",
    },
    columns: [
      { en: "Class", fr: "Classe", ch: "类别" },
      { en: "Who it is for", fr: "Pour qui", ch: "适用对象" },
      { en: "Fee and validity", fr: "Frais et validité", ch: "费用与有效期" },
    ],
    rows: [
      [
        { en: "H1 Skilled worker", fr: "H1 Travailleur qualifié", ch: "H1 技术人员" },
        { en: "A worker whose occupation is on Rwanda's Occupations in Demand List and who has the qualifications and experience for it.", fr: "Travailleur dont le métier figure sur la liste rwandaise des métiers en demande et qui possède les qualifications et l'expérience requises.", ch: "职业列入卢旺达紧缺职业清单，且具备相应资历和经验的人员。" },
        { en: "RWF 150,000, up to three years", fr: "150 000 RWF, jusqu'à trois ans", ch: "150,000卢旺达法郎，最长三年" },
      ],
      [
        { en: "H2 Skilled worker, sponsored", fr: "H2 Travailleur qualifié parrainé", ch: "H2 雇主担保技术人员" },
        { en: "A qualified worker sponsored by an employer in Rwanda. This is the usual class for expatriate staff.", fr: "Travailleur qualifié parrainé par un employeur au Rwanda. C'est la classe habituelle du personnel expatrié.", ch: "由卢旺达雇主担保的合格人员。外派员工通常适用此类别。" },
        { en: "RWF 150,000, up to two years", fr: "150 000 RWF, jusqu'à deux ans", ch: "150,000卢旺达法郎，最长两年" },
      ],
      [
        { en: "Q1 Multinational staff", fr: "Q1 Personnel de multinationale", ch: "Q1 跨国公司员工" },
        { en: "An employee assigned to the Rwandan office of a multinational or regional company.", fr: "Salarié affecté au bureau rwandais d'une entreprise multinationale ou régionale.", ch: "被派往跨国或区域性公司卢旺达办事处的员工。" },
        { en: "RWF 150,000, one year", fr: "150 000 RWF, un an", ch: "150,000卢旺达法郎，一年" },
      ],
      [
        { en: "Investor classes (A1, B1, F1, O1, W1, X1, Z1)", fr: "Classes investisseur (A1, B1, F1, O1, W1, X1, Z1)", ch: "投资者类别（A1、B1、F1、O1、W1、X1、Z1）" },
        { en: "An investor, by sector: mining, agriculture, manufacturing, hospitality, IT, transport and logistics, or any other sector.", fr: "Investisseur, selon le secteur : mines, agriculture, industrie, hôtellerie, informatique, transport et logistique, ou autre secteur.", ch: "按行业划分的投资者：矿业、农业、制造业、酒店业、信息技术、交通物流或其他行业。" },
        { en: "RWF 150,000, up to two years", fr: "150 000 RWF, jusqu'à deux ans", ch: "150,000卢旺达法郎，最长两年" },
      ],
      [
        { en: "Investor renewal (classes ending 3-1)", fr: "Renouvellement investisseur (classes se terminant par 3-1)", ch: "投资者续签（以3-1结尾的类别）" },
        { en: "An investor who has already held a temporary permit twice. A tax clearance certificate from RRA is required.", fr: "Investisseur ayant déjà détenu deux fois un permis temporaire. Une attestation de régularité fiscale de la RRA est exigée.", ch: "已两次持有临时许可的投资者，须提供RRA出具的完税证明。" },
        { en: "RWF 250,000, up to five years", fr: "250 000 RWF, jusqu'à cinq ans", ch: "250,000卢旺达法郎，最长五年" },
      ],
      [
        { en: "M2 Dependant", fr: "M2 Personne à charge", ch: "M2 家属" },
        { en: "The spouse or child of a temporary residence permit holder.", fr: "Conjoint ou enfant du titulaire d'un permis de séjour temporaire.", ch: "临时居留许可持有人的配偶或子女。" },
        { en: "Half of the main applicant's fee, same validity", fr: "La moitié des frais du demandeur principal, même validité", ch: "主申请人费用的一半，有效期相同" },
      ],
    ],
    note: {
      en: "DGIE lists further classes, for example for NGO staff (N2), journalists (H3) and semi-skilled workers from the region (H4).",
      fr: "La DGIE prévoit d'autres classes, par exemple pour le personnel d'ONG (N2), les journalistes (H3) et les travailleurs semi-qualifiés de la région (H4).",
      ch: "DGIE还设有其他类别，例如非政府组织人员（N2）、记者（H3）和来自本地区的半技术工人（H4）。",
    },
  },
  includes: {
    heading: { en: "What we do for you", fr: "Ce que nous faisons pour vous", ch: "我们为您做什么" },
    items: [
      {
        title: { en: "Choosing the class", fr: "Choix de la classe", ch: "确定类别" },
        text: { en: "We match the person's role, employer and qualifications to the right class before anything is filed, because a permit is tied to the class it was issued under.", fr: "Avant tout dépôt, nous déterminons la classe adaptée au poste, à l'employeur et aux qualifications, car un permis reste lié à la classe dans laquelle il a été délivré.", ch: "递交前，我们根据职位、雇主和资历确定合适的类别，因为许可与签发时的类别绑定。" },
      },
      {
        title: { en: "Document check", fr: "Vérification des documents", ch: "文件核对" },
        text: { en: "We review contracts, diplomas, CVs and police clearances against DGIE's list and arrange certified translations into English or French where needed.", fr: "Nous contrôlons contrats, diplômes, CV et extraits de casier judiciaire au regard de la liste de la DGIE, et organisons si nécessaire les traductions certifiées en anglais ou en français.", ch: "我们对照DGIE清单审核合同、学历、简历和无犯罪记录证明，并在需要时安排英文或法文的认证翻译。" },
      },
      {
        title: { en: "Filing and follow-up", fr: "Dépôt et suivi", ch: "递交与跟进" },
        text: { en: "We submit the application on IremboGov, pay the fee, answer DGIE's requests and collect the permit.", fr: "Nous soumettons la demande sur IremboGov, réglons les frais, répondons aux demandes de la DGIE et retirons le permis.", ch: "我们在IremboGov提交申请、缴纳费用、答复DGIE的要求并领取许可。" },
      },
      {
        title: { en: "Families", fr: "Familles", ch: "家属" },
        text: { en: "Dependant permits for spouses and children are filed together with the main application so that the validity dates match.", fr: "Les permis du conjoint et des enfants sont déposés en même temps que la demande principale, afin que les dates de validité coïncident.", ch: "配偶和子女的家属许可与主申请一并递交，使有效期保持一致。" },
      },
      {
        title: { en: "Renewals", fr: "Renouvellements", ch: "续签" },
        text: { en: "We track expiry dates and file renewals in time. DGIE allows five days after expiry to renew or leave without a penalty.", fr: "Nous suivons les dates d'expiration et déposons les renouvellements à temps. La DGIE accorde cinq jours après l'expiration pour renouveler ou quitter le pays sans pénalité.", ch: "我们跟踪到期日并及时办理续签。DGIE允许在到期后五天内续签或离境而不受处罚。" },
      },
      {
        title: { en: "Investor permits", fr: "Permis investisseur", ch: "投资者许可" },
        text: { en: "For investors we first obtain the company registration and the RDB investment certificate that DGIE asks for.", fr: "Pour les investisseurs, nous obtenons d'abord l'immatriculation de la société et le certificat d'investissement du RDB exigés par la DGIE.", ch: "对于投资者，我们先取得DGIE要求的公司注册文件和RDB投资证书。" },
      },
    ],
  },
  timeline: {
    heading: { en: "How an application runs", fr: "Déroulement d'une demande", ch: "申请流程" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call, then a written proposal that names the permit class, the documents and the costs.", fr: "Un appel de 30 minutes, puis une proposition écrite indiquant la classe de permis, les documents et les coûts.", ch: "30分钟通话后，提供书面方案，列明许可类别、所需文件和费用。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Documents", fr: "Documents", ch: "准备文件" },
        text: { en: "You send the documents on the list. Police clearances and translations are usually what takes longest.", fr: "Vous nous envoyez les documents de la liste. Les extraits de casier judiciaire et les traductions sont en général les plus longs à obtenir.", ch: "您按清单提供文件。无犯罪记录证明和翻译通常耗时最长。" },
        time: { en: "1 to 4 weeks, depending on your home country", fr: "1 à 4 semaines, selon votre pays d'origine", ch: "1至4周，视您所在国家而定" },
      },
      {
        title: { en: "Arrival in Rwanda", fr: "Arrivée au Rwanda", ch: "抵达卢旺达" },
        text: { en: "The person enters Rwanda on a visa. A first permit application must be filed within 15 days of arrival.", fr: "La personne entre au Rwanda avec un visa. La première demande de permis doit être déposée dans les 15 jours suivant l'arrivée.", ch: "申请人持签证入境卢旺达。首次许可申请须在抵达后15天内递交。" },
        time: { en: "15-day deadline", fr: "Délai de 15 jours", ch: "15天期限" },
      },
      {
        title: { en: "Filing with DGIE", fr: "Dépôt auprès de la DGIE", ch: "向DGIE递交" },
        text: { en: "We submit the complete file on IremboGov and pay the government fee.", fr: "Nous soumettons le dossier complet sur IremboGov et réglons les frais administratifs.", ch: "我们在IremboGov提交完整材料并缴纳政府费用。" },
        time: { en: "1 to 2 working days", fr: "1 à 2 jours ouvrés", ch: "1至2个工作日" },
      },
      {
        title: { en: "Decision", fr: "Décision", ch: "审批结果" },
        text: { en: "DGIE reviews the file and issues the permit, or asks for more information.", fr: "La DGIE examine le dossier et délivre le permis, ou demande des informations complémentaires.", ch: "DGIE审核材料后签发许可，或要求补充信息。" },
        time: { en: "Set by DGIE", fr: "Fixé par la DGIE", ch: "由DGIE决定" },
      },
    ],
    note: {
      en: "DGIE does not publish a fixed processing time. We give you the current waiting time when we send the proposal.",
      fr: "La DGIE ne publie pas de délai de traitement fixe. Nous vous indiquons le délai d'attente actuel dans la proposition.",
      ch: "DGIE未公布固定办理时限。我们会在方案中告知当前的等待时间。",
    },
  },
  documents: {
    heading: { en: "Documents for an H2 permit", fr: "Documents pour un permis H2", ch: "H2许可所需文件" },
    lead: {
      en: "DGIE's list for a first application. Diplomas, police clearances and civil-status certificates must be officially translated into English or French.",
      fr: "Liste de la DGIE pour une première demande. Diplômes, extraits de casier judiciaire et actes d'état civil doivent être officiellement traduits en anglais ou en français.",
      ch: "以下为DGIE对首次申请的要求。学历、无犯罪记录证明和民事身份证明须正式翻译成英文或法文。",
    },
    items: [
      { en: "Employment contract", fr: "Contrat de travail", ch: "劳动合同" },
      { en: "Recommendation letter from the employer", fr: "Lettre de recommandation de l'employeur", ch: "雇主推荐信" },
      { en: "Certified copies of academic certificates", fr: "Copies certifiées des diplômes", ch: "学历证书认证副本" },
      { en: "Detailed curriculum vitae", fr: "Curriculum vitae détaillé", ch: "详细简历" },
      { en: "Original police clearance from the country where the person lived for the previous six months", fr: "Original de l'extrait de casier judiciaire du pays de résidence des six derniers mois", ch: "过去六个月居住国出具的无犯罪记录证明原件" },
      { en: "For dependants: marriage certificate, birth certificates and a copy of the main applicant's permit", fr: "Pour les personnes à charge : acte de mariage, actes de naissance et copie du permis du demandeur principal", ch: "家属：结婚证、出生证明及主申请人许可的复印件" },
    ],
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方来源" },
    items: [
      { label: { en: "DGIE: employment permit classes, fees and requirements", fr: "DGIE : classes, frais et conditions des permis de travail", ch: "DGIE：就业许可类别、费用与要求" }, url: "https://migration.gov.rw/our-services/permit/employment" },
      { label: { en: "DGIE: investor permits", fr: "DGIE : permis investisseur", ch: "DGIE：投资者许可" }, url: "https://migration.gov.rw/our-services/business-investor" },
      { label: { en: "DGIE: dependant permits", fr: "DGIE : permis de personne à charge", ch: "DGIE：家属许可" }, url: "https://migration.gov.rw/our-services/permit/dependant" },
      { label: { en: "DGIE: general information on permits", fr: "DGIE : informations générales sur les permis", ch: "DGIE：许可一般信息" }, url: "https://migration.gov.rw/our-services/permit/general-information" },
      { label: { en: "IremboGov: apply for a permit", fr: "IremboGov : demander un permis", ch: "IremboGov：申请许可" }, url: "https://irembo.gov.rw" },
    ],
  },
  faqs: [
    {
      q: { en: "How much does a work permit cost in Rwanda?", fr: "Combien coûte un permis de travail au Rwanda ?", ch: "卢旺达工作许可费用是多少？" },
      a: {
        en: "DGIE charges RWF 150,000 for the skilled worker classes H1 and H2. Dependants pay half of the main applicant's fee, and citizens of East African Community countries do not pay for a resident permit.",
        fr: "La DGIE facture 150 000 RWF pour les classes de travailleur qualifié H1 et H2. Les personnes à charge paient la moitié des frais du demandeur principal, et les ressortissants des pays de la Communauté d'Afrique de l'Est ne paient pas leur permis de séjour.",
        ch: "DGIE对H1和H2技术人员类别收取150,000卢旺达法郎。家属支付主申请人费用的一半，东非共同体国家公民的居留许可免费。",
      },
    },
    {
      q: { en: "How long is a Rwandan work permit valid?", fr: "Quelle est la durée de validité d'un permis de travail rwandais ?", ch: "卢旺达工作许可有效期多长？" },
      a: {
        en: "An H1 permit is valid for up to three years and an H2 permit for up to two years. A Q1 permit for staff of a multinational is valid for one year. All can be renewed.",
        fr: "Le permis H1 est valable jusqu'à trois ans et le permis H2 jusqu'à deux ans. Le permis Q1, destiné au personnel d'une multinationale, est valable un an. Tous sont renouvelables.",
        ch: "H1许可最长三年，H2许可最长两年。面向跨国公司员工的Q1许可有效期一年。以上均可续签。",
      },
    },
    {
      q: { en: "Can I start working before the permit is issued?", fr: "Puis-je commencer à travailler avant la délivrance du permis ?", ch: "许可签发前可以开始工作吗？" },
      a: {
        en: "A first-time applicant has 15 days from arrival in Rwanda to apply for a residence permit. After that, DGIE applies penalties. We file within that period so that the application is on record.",
        fr: "Un premier demandeur dispose de 15 jours après son arrivée au Rwanda pour demander un permis de séjour. Passé ce délai, la DGIE applique des pénalités. Nous déposons la demande dans ce délai afin qu'elle soit enregistrée.",
        ch: "首次申请人须在抵达卢旺达后15天内申请居留许可，逾期DGIE将处以罚款。我们会在该期限内递交，确保申请已登记在案。",
      },
    },
    {
      q: { en: "What is the difference between H1 and H2?", fr: "Quelle est la différence entre H1 et H2 ?", ch: "H1和H2有何区别？" },
      a: {
        en: "H1 is for a skilled worker whose occupation is on the Occupations in Demand List. H2 is for a qualified worker sponsored by an employer in Rwanda, whatever the occupation. Most expatriate staff apply under H2.",
        fr: "H1 concerne un travailleur qualifié dont le métier figure sur la liste des métiers en demande. H2 concerne un travailleur qualifié parrainé par un employeur au Rwanda, quel que soit le métier. La plupart des expatriés relèvent de H2.",
        ch: "H1适用于职业列入紧缺职业清单的技术人员。H2适用于由卢旺达雇主担保的合格人员，不限职业。多数外派员工申请H2。",
      },
    },
    {
      q: { en: "Do investors need a work permit?", fr: "Les investisseurs ont-ils besoin d'un permis de travail ?", ch: "投资者需要工作许可吗？" },
      a: {
        en: "An investor who lives in Rwanda needs an investor residence permit. DGIE asks for the company's registration certificate and its RDB investment certificate, and advises investors to arrange a field visit with its inspection department before applying.",
        fr: "Un investisseur qui vit au Rwanda doit détenir un permis de séjour investisseur. La DGIE demande le certificat d'immatriculation de la société et son certificat d'investissement RDB, et conseille d'organiser une visite de terrain avec son service d'inspection avant la demande.",
        ch: "在卢旺达居住的投资者需要投资者居留许可。DGIE要求提供公司注册证书和RDB投资证书，并建议投资者在申请前与其稽查部门安排实地考察。",
      },
    },
    {
      q: { en: "Can my family come with me?", fr: "Ma famille peut-elle m'accompagner ?", ch: "家人可以随行吗？" },
      a: {
        en: "Yes. A spouse and children apply for an M2 dependant permit, which has the same validity as the main permit and costs half of its fee. Applicants over 18 need their own police clearance.",
        fr: "Oui. Le conjoint et les enfants demandent un permis M2 de personne à charge, de même validité que le permis principal et à moitié prix. Les demandeurs de plus de 18 ans doivent fournir leur propre extrait de casier judiciaire.",
        ch: "可以。配偶和子女申请M2家属许可，有效期与主许可相同，费用为其一半。18岁以上的申请人须提供本人的无犯罪记录证明。",
      },
    },
  ],
  closing: {
    title: { en: "Need a permit for yourself or your staff?", fr: "Besoin d'un permis pour vous ou votre personnel ?", ch: "需要为自己或员工办理许可？" },
    lead: {
      en: "Tell us the nationality, the role and the planned arrival date. We reply with the permit class and the document list.",
      fr: "Indiquez-nous la nationalité, le poste et la date d'arrivée prévue. Nous vous répondons avec la classe de permis et la liste des documents.",
      ch: "请告知国籍、职位和计划抵达日期，我们将回复适用的许可类别和文件清单。",
    },
  },
};
