/**
 * Homepage questions. The same list is shown on the page and written into
 * the FAQ structured data, so the two can never disagree.
 * Figures were checked against rdb.rw, migration.gov.rw and PwC's Rwanda
 * tax summary in December 2026.
 */
export type Tri = { en: string; fr: string; ch: string };
export type HomeFaq = { q: Tri; a: Tri };

export const HOME_FAQS: HomeFaq[] = [
  {
    q: {
      en: "How long does it take to register a company in Rwanda?",
      fr: "Combien de temps faut-il pour immatriculer une société au Rwanda ?",
      ch: "在卢旺达注册公司需要多长时间？",
    },
    a: {
      en: "The Rwanda Development Board (RDB) registers companies online and charges no government fee. Once a complete file is submitted, the certificate is normally issued within one to two working days. Collecting the documents (passports, shareholder and director details, articles of association) usually takes longer than the registration itself. The certificate also carries the company's tax number (TIN).",
      fr: "Le Rwanda Development Board (RDB) immatricule les sociétés en ligne, sans frais administratifs. Une fois le dossier complet déposé, le certificat est en général délivré sous un à deux jours ouvrables. Réunir les pièces (passeports, informations sur les associés et dirigeants, statuts) prend souvent plus de temps que l'immatriculation elle-même. Le certificat porte aussi le numéro fiscal (NIF) de la société.",
      ch: "卢旺达发展局（RDB）在线办理公司注册，不收取政府费用。提交完整材料后，证书通常在一至两个工作日内签发。准备文件（护照、股东和董事信息、公司章程）往往比注册本身更费时。证书上同时载有公司的税号（TIN）。",
    },
  },
  {
    q: {
      en: "Can a foreigner own 100% of a company in Rwanda?",
      fr: "Un étranger peut-il détenir 100 % d'une société au Rwanda ?",
      ch: "外国人可以100%持有卢旺达公司吗？",
    },
    a: {
      en: "Yes. Rwanda allows full foreign ownership in almost every sector and does not require a local shareholder or director of Rwandan nationality. A few regulated activities, such as banking and insurance, need a separate licence from their regulator.",
      fr: "Oui. Le Rwanda autorise la détention à 100 % par des étrangers dans presque tous les secteurs et n'exige ni associé local ni dirigeant de nationalité rwandaise. Quelques activités réglementées, comme la banque et l'assurance, nécessitent une licence distincte de leur régulateur.",
      ch: "可以。卢旺达几乎所有行业都允许外资全资持有，不要求本地股东或卢旺达籍董事。银行、保险等少数受监管行业需另行向监管机构申请牌照。",
    },
  },
  {
    q: {
      en: "Is there a minimum capital to start a business in Rwanda?",
      fr: "Y a-t-il un capital minimum pour créer une entreprise au Rwanda ?",
      ch: "在卢旺达创业有最低资本要求吗？",
    },
    a: {
      en: "There is no minimum share capital for a private limited company, and RDB sets no minimum amount to register an investment project. Individual tax incentives do have their own thresholds: for example the 0% corporate tax rate for an international headquarters requires an investment of USD 10 million, and the seven-year tax holiday requires USD 50 million in a listed sector.",
      fr: "Il n'y a pas de capital social minimum pour une société à responsabilité limitée, et le RDB ne fixe aucun montant minimum pour enregistrer un projet d'investissement. Chaque incitation fiscale a en revanche ses propres seuils : le taux d'impôt sur les sociétés de 0 % pour un siège international exige un investissement de 10 millions USD, et l'exonération de sept ans, 50 millions USD dans un secteur éligible.",
      ch: "私人有限公司没有最低注册资本要求，RDB对登记投资项目也不设最低金额。但各项税收优惠有各自的门槛：例如国际总部适用的0%企业所得税税率要求投资1000万美元，七年免税期要求在指定行业投资5000万美元。",
    },
  },
  {
    q: {
      en: "What taxes does a company pay in Rwanda?",
      fr: "Quels impôts une société paie-t-elle au Rwanda ?",
      ch: "公司在卢旺达需缴纳哪些税？",
    },
    a: {
      en: "The standard corporate income tax rate is 28%. Qualifying investments in priority sectors such as exports, energy, transport and ICT can apply for a preferential 15% rate. VAT is 18%. Employers also withhold income tax (PAYE) from salaries and pay social security contributions to RSSB each month.",
      fr: "Le taux normal de l'impôt sur les sociétés est de 28 %. Les investissements éligibles dans des secteurs prioritaires comme l'exportation, l'énergie, le transport et les TIC peuvent demander un taux préférentiel de 15 %. La TVA est de 18 %. L'employeur retient aussi l'impôt sur les salaires (PAYE) et verse chaque mois les cotisations sociales au RSSB.",
      ch: "企业所得税标准税率为28%。出口、能源、交通和信息通信等优先行业的合格投资可申请15%的优惠税率。增值税为18%。雇主还须每月从工资中代扣个人所得税（PAYE），并向RSSB缴纳社会保险。",
    },
  },
  {
    q: {
      en: "Do you handle work permits and residence permits?",
      fr: "Gérez-vous les permis de travail et de séjour ?",
      ch: "你们办理工作许可和居留许可吗？",
    },
    a: {
      en: "Yes. We prepare and submit applications to the Directorate General of Immigration and Emigration (DGIE) for employees, investors and their dependants. A skilled worker permit (class H1 or H2) costs RWF 150,000, and a first application must be filed within 15 days of arriving in Rwanda.",
      fr: "Oui. Nous préparons et déposons les demandes auprès de la Direction générale de l'immigration et de l'émigration (DGIE) pour les salariés, les investisseurs et les personnes à leur charge. Un permis de travailleur qualifié (classe H1 ou H2) coûte 150 000 RWF, et une première demande doit être déposée dans les 15 jours suivant l'arrivée au Rwanda.",
      ch: "办理。我们为员工、投资者及其家属准备并向移民总局（DGIE）递交申请。技术工人许可（H1或H2类）费用为150,000卢旺达法郎，首次申请须在抵达卢旺达后15天内提交。",
    },
  },
  {
    q: {
      en: "How do I start working with Bonet Elite Services?",
      fr: "Comment commencer à travailler avec Bonet Elite Services ?",
      ch: "如何开始与Bonet Elite Services合作？",
    },
    a: {
      en: "Book a 30-minute call, which is free. Within 48 hours of the call we send a written proposal that lists the steps, the timeline, the government fees and our fee. You can reach us on WhatsApp at +250 726 300 260 or at info@bonet.rw, in English, French or Chinese.",
      fr: "Réservez un appel de 30 minutes, gratuit. Dans les 48 heures suivant l'appel, nous envoyons une proposition écrite qui détaille les étapes, le calendrier, les frais administratifs et nos honoraires. Vous pouvez nous joindre sur WhatsApp au +250 726 300 260 ou à info@bonet.rw, en français, en anglais ou en chinois.",
      ch: "预约一次30分钟的免费通话。通话后48小时内，我们会发送书面方案，列明步骤、时间表、政府费用和我们的服务费。您可以通过WhatsApp（+250 726 300 260）或邮箱 info@bonet.rw 联系我们，支持中文、英语和法语。",
    },
  },
];
