import type { ServiceContent } from "./types";

const DGIE_VISA = { name: "DGIE", url: "https://www.migration.gov.rw/visa/visitors-visa" };
const DGIE = { name: "DGIE", url: "https://migration.gov.rw" };

/** Entry and permit rules as published on migration.gov.rw, checked December 2026 */
export const RELOCATION: ServiceContent = {
  path: "/relocation-services",
  image: "/assets/photos/kigali-golf.jpg",
  imageAlt: { en: "Residential hills around Kigali Golf Club in Nyarutarama", fr: "Collines résidentielles autour du Kigali Golf Club, à Nyarutarama", ch: "尼亚鲁塔拉马基加利高尔夫俱乐部周边的住宅山丘" },
  crumb: { en: "Relocation", fr: "Relocalisation", ch: "搬迁安置" },
  title: { en: "Relocation to Kigali for executives and families", fr: "S'installer à Kigali : cadres et familles", ch: "高管及家属迁居基加利" },
  lead: {
    en: "We find the house and the school, file the residence permits and set up your bank account, utilities and transport in Kigali.",
    fr: "Nous trouvons le logement et l'école, déposons les permis de séjour et mettons en place votre compte bancaire, vos abonnements et vos déplacements à Kigali.",
    ch: "我们为您在基加利寻找住房和学校、办理居留许可，并安排银行账户、水电网络和出行。",
  },
  intro: [
    {
      en: "Moving to Kigali for work involves a fixed list of tasks: a residence permit for each member of the family, a lease, a school place, a bank account, electricity, water and internet. Most can only be done once you are in the country, and the permit has a legal deadline.",
      fr: "S'installer à Kigali pour le travail implique une liste de démarches précises : un permis de séjour pour chaque membre de la famille, un bail, une place à l'école, un compte bancaire, l'électricité, l'eau et internet. La plupart ne peuvent se faire qu'une fois sur place, et le permis est soumis à un délai légal.",
      ch: "因工作迁居基加利涉及一系列固定事项：为每位家庭成员办理居留许可、签订租约、落实学位、开立银行账户，以及开通水电和网络。多数事项须入境后办理，且居留许可有法定期限。",
    },
    {
      en: "We prepare what can be prepared before you travel, meet you at the airport and work through the rest with you in the first weeks. One person at Bonet is your contact from the first call until you have settled.",
      fr: "Nous préparons avant votre départ tout ce qui peut l'être, vous accueillons à l'aéroport et réglons le reste avec vous durant les premières semaines. Une seule personne chez Bonet est votre interlocuteur, du premier appel jusqu'à votre installation.",
      ch: "出发前能准备的我们提前办妥，抵达时到机场迎接，其余事项在最初几周内陪同您逐一办理。从首次通话到安顿完毕，Bonet始终由同一位联系人为您服务。",
    },
  ],
  facts: {
    heading: { en: "Arriving in Rwanda: key rules", fr: "Arriver au Rwanda : règles essentielles", ch: "入境卢旺达须知" },
    rows: [
      { label: { en: "Visa on arrival", fr: "Visa à l'arrivée", ch: "落地签证" }, value: { en: "30 days, for citizens of every country", fr: "30 jours, pour les ressortissants de tous les pays", ch: "30天，适用于所有国家公民" }, source: DGIE_VISA },
      { label: { en: "Visa fee", fr: "Frais de visa", ch: "签证费" }, value: { en: "USD 50. Waived for citizens of African Union, Commonwealth and Francophonie member states", fr: "50 USD. Gratuit pour les ressortissants des États membres de l'Union africaine, du Commonwealth et de la Francophonie", ch: "50美元；非洲联盟、英联邦和法语国家组织成员国公民免费" }, source: DGIE_VISA },
      { label: { en: "Residence permit", fr: "Permis de séjour", ch: "居留许可" }, value: { en: "Apply within 15 days of arrival", fr: "Demande dans les 15 jours suivant l'arrivée", ch: "须在抵达后15天内申请" }, source: DGIE },
      { label: { en: "Spouse and children", fr: "Conjoint et enfants", ch: "配偶与子女" }, value: { en: "Dependant permits at half the fee of the main permit", fr: "Permis de personne à charge à la moitié des frais du permis principal", ch: "家属许可费用为主申请人的一半" }, source: DGIE },
      { label: { en: "Time zone", fr: "Fuseau horaire", ch: "时区" }, value: { en: "UTC+2 all year", fr: "UTC+2 toute l'année", ch: "全年UTC+2" } },
    ],
    note: {
      en: "Checked in December 2026. Confirm the visa rule for your passport with DGIE before you book.",
      fr: "Vérifié en décembre 2026. Confirmez la règle applicable à votre passeport auprès de la DGIE avant de réserver.",
      ch: "信息核实于2026年12月。订票前请向DGIE确认您所持护照适用的签证规定。",
    },
  },
  includes: {
    heading: { en: "What we arrange", fr: "Ce que nous organisons", ch: "我们安排的事项" },
    items: [
      {
        title: { en: "Housing", fr: "Logement", ch: "住房" },
        text: { en: "A shortlist of houses or apartments that match your budget and commute, accompanied viewings, and a check of the lease before you sign.", fr: "Une sélection de maisons ou d'appartements adaptés à votre budget et à vos trajets, des visites accompagnées et une relecture du bail avant signature.", ch: "根据预算和通勤需求筛选住宅或公寓，陪同看房，并在签约前审核租约。" },
      },
      {
        title: { en: "Residence permits", fr: "Permis de séjour", ch: "居留许可" },
        text: { en: "Applications to DGIE for you, your spouse and your children, filed on IremboGov within the 15-day deadline.", fr: "Demandes auprès de la DGIE pour vous, votre conjoint et vos enfants, déposées sur IremboGov dans le délai de 15 jours.", ch: "在15天期限内通过IremboGov为您、配偶及子女向DGIE递交申请。" },
      },
      {
        title: { en: "Schools", fr: "Écoles", ch: "学校" },
        text: { en: "Visits to the international schools in Kigali, in English or French, and help with the admission file.", fr: "Visites des écoles internationales de Kigali, anglophones ou francophones, et aide au dossier d'admission.", ch: "参观基加利的英语或法语国际学校，并协助准备入学材料。" },
      },
      {
        title: { en: "Bank account and mobile money", fr: "Compte bancaire et mobile money", ch: "银行账户与移动支付" },
        text: { en: "A personal account at a Rwandan bank, a local SIM card and a mobile money wallet, which is how most daily payments are made.", fr: "Un compte personnel dans une banque rwandaise, une carte SIM locale et un portefeuille mobile money, moyen de paiement courant au quotidien.", ch: "开立卢旺达银行个人账户，办理本地SIM卡和移动钱包——日常支付大多通过后者完成。" },
      },
      {
        title: { en: "Utilities and household staff", fr: "Abonnements et personnel de maison", ch: "水电网络与家政人员" },
        text: { en: "Prepaid electricity, water and internet set up in your name, and household staff hired with a written contract.", fr: "Électricité prépayée, eau et internet à votre nom, et personnel de maison engagé avec un contrat écrit.", ch: "以您的名义开通预付费电力、自来水和网络，并以书面合同聘用家政人员。" },
      },
      {
        title: { en: "Transport", fr: "Transport", ch: "出行" },
        text: { en: "Airport pickup, a car and driver for the first weeks, and help with buying or leasing a vehicle.", fr: "Accueil à l'aéroport, voiture avec chauffeur les premières semaines et aide à l'achat ou à la location d'un véhicule.", ch: "机场接机，最初几周配备车辆和司机，并协助购车或租车。" },
        link: { label: { en: "Cars for sale on Inzira, our marketplace", fr: "Voitures à vendre sur Inzira, notre plateforme", ch: "在我们的平台Inzira上查看在售车辆" }, url: "https://inzira.co/explore" },
      },
    ],
  },
  gallery: {
    heading: { en: "Where foreign residents live in Kigali", fr: "Où vivent les résidents étrangers à Kigali", ch: "外籍人士在基加利的主要居住区" },
    lead: {
      en: "Four areas we show most often. We send current listings and rents with your proposal.",
      fr: "Quatre quartiers que nous faisons visiter le plus souvent. Nous joignons les annonces et loyers du moment à votre proposition.",
      ch: "以下是我们最常带看的四个区域。当前房源和租金随方案一并提供。",
    },
    items: [
      {
        image: "/assets/photos/kigali-golf.jpg",
        alt: { en: "Kigali Golf Club and the houses of Nyarutarama", fr: "Le Kigali Golf Club et les maisons de Nyarutarama", ch: "基加利高尔夫俱乐部与尼亚鲁塔拉马住宅" },
        title: "Nyarutarama",
        text: { en: "Large houses with gardens around the golf course. Quiet and green.", fr: "Grandes maisons avec jardin autour du golf. Calme et verdoyant.", ch: "高尔夫球场周边的带花园大宅，环境安静、绿意盎然。" },
      },
      {
        image: "/assets/photos/kacyiru.jpg",
        alt: { en: "Kacyiru district in Kigali", fr: "Le quartier de Kacyiru à Kigali", ch: "基加利卡奇鲁区" },
        title: "Kacyiru",
        text: { en: "Close to ministries, RDB and many company offices. Apartments and houses.", fr: "Proche des ministères, du RDB et de nombreux bureaux. Appartements et maisons.", ch: "邻近政府部门、RDB和众多公司办公室，公寓与独栋住宅兼有。" },
      },
      {
        image: "/assets/photos/kcc-aerial.jpg",
        alt: { en: "Kigali Convention Centre seen from above, Kimihurura", fr: "Le Kigali Convention Centre vu du ciel, Kimihurura", ch: "俯瞰基米胡鲁拉的基加利会议中心" },
        title: "Kimihurura",
        text: { en: "Restaurants, cafés and the Convention Centre within a short drive. Popular with newcomers.", fr: "Restaurants, cafés et Convention Centre à quelques minutes. Apprécié des nouveaux arrivants.", ch: "餐厅、咖啡馆和会议中心近在咫尺，深受新到人士欢迎。" },
      },
      {
        image: "/assets/photos/car-free-zone.jpg",
        alt: { en: "Car-free zone in Kigali city centre", fr: "Zone piétonne du centre de Kigali", ch: "基加利市中心步行区" },
        title: "Kiyovu",
        text: { en: "Older, leafy streets next to the city centre, near banks and head offices.", fr: "Rues anciennes et arborées à côté du centre-ville, près des banques et des sièges.", ch: "紧邻市中心的绿荫老街区，靠近银行和企业总部。" },
      },
    ],
  },
  timeline: {
    heading: { en: "A typical relocation, week by week", fr: "Une relocalisation type, semaine par semaine", ch: "搬迁流程（按周）" },
    steps: [
      {
        title: { en: "Call and proposal", fr: "Appel et proposition", ch: "通话与方案" },
        text: { en: "A 30-minute call about your family, budget and arrival date, then a written proposal.", fr: "Un appel de 30 minutes sur votre famille, votre budget et votre date d'arrivée, puis une proposition écrite.", ch: "就家庭情况、预算和抵达日期进行30分钟通话，随后提供书面方案。" },
        time: { en: "Within 48 hours", fr: "Sous 48 heures", ch: "48小时内" },
      },
      {
        title: { en: "Before you travel", fr: "Avant le départ", ch: "出发前" },
        text: { en: "Housing shortlist with photographs, school enquiries and the list of documents to bring for the permits.", fr: "Sélection de logements avec photos, prises de contact avec les écoles et liste des documents à apporter pour les permis.", ch: "附照片的房源清单、学校咨询，以及办理许可须携带的文件清单。" },
        time: { en: "2 to 4 weeks before", fr: "2 à 4 semaines avant", ch: "出发前2至4周" },
      },
      {
        title: { en: "Arrival week", fr: "Semaine d'arrivée", ch: "抵达当周" },
        text: { en: "Airport pickup, temporary accommodation, SIM card and mobile money, house viewings and school visits.", fr: "Accueil à l'aéroport, hébergement temporaire, carte SIM et mobile money, visites de logements et d'écoles.", ch: "机场接机、临时住宿、SIM卡和移动钱包、看房及参观学校。" },
        time: { en: "Week 1", fr: "Semaine 1", ch: "第1周" },
      },
      {
        title: { en: "Residence permits", fr: "Permis de séjour", ch: "居留许可" },
        text: { en: "Applications filed with DGIE for every member of the family.", fr: "Demandes déposées auprès de la DGIE pour chaque membre de la famille.", ch: "为每位家庭成员向DGIE递交申请。" },
        time: { en: "Within 15 days of arrival", fr: "Dans les 15 jours suivant l'arrivée", ch: "抵达后15天内" },
      },
      {
        title: { en: "Moving in", fr: "Emménagement", ch: "入住" },
        text: { en: "Lease signed, utilities connected, bank account opened and children enrolled.", fr: "Bail signé, abonnements ouverts, compte bancaire actif et enfants inscrits.", ch: "签订租约、开通水电网络、开立银行账户并办理子女入学。" },
        time: { en: "Weeks 2 to 4", fr: "Semaines 2 à 4", ch: "第2至4周" },
      },
    ],
    note: {
      en: "Typical times. The 15-day permit deadline is set by DGIE; the rest depends on the house you choose and the school calendar.",
      fr: "Délais habituels. Le délai de 15 jours pour le permis est fixé par la DGIE ; le reste dépend du logement choisi et du calendrier scolaire.",
      ch: "以上为通常周期。15天的许可申请期限由DGIE规定，其余取决于所选住房和学校校历。",
    },
  },
  packages: {
    heading: { en: "Three levels of service", fr: "Trois niveaux de service", ch: "三种服务方案" },
    lead: {
      en: "Take the level that matches what your employer already covers.",
      fr: "Choisissez le niveau adapté à ce que votre employeur prend déjà en charge.",
      ch: "可根据雇主已承担的内容选择相应方案。",
    },
    items: [
      {
        name: { en: "Arrival", fr: "Arrivée", ch: "抵达" },
        forWhom: { en: "For a professional arriving alone with housing already arranged.", fr: "Pour un professionnel arrivant seul et déjà logé.", ch: "适合独自抵达且住房已落实的专业人士。" },
        points: [
          { en: "Airport pickup", fr: "Accueil à l'aéroport", ch: "机场接机" },
          { en: "Residence permit application", fr: "Demande de permis de séjour", ch: "居留许可申请" },
          { en: "SIM card, mobile money and bank account", fr: "Carte SIM, mobile money et compte bancaire", ch: "SIM卡、移动钱包和银行账户" },
        ],
      },
      {
        name: { en: "Settling in", fr: "Installation", ch: "安顿" },
        forWhom: { en: "For a professional or couple who also need a home.", fr: "Pour un professionnel ou un couple qui doit aussi se loger.", ch: "适合同时需要找房的专业人士或夫妇。" },
        points: [
          { en: "Everything in Arrival", fr: "Tout le contenu d'Arrivée", ch: "包含“抵达”方案全部内容" },
          { en: "Housing shortlist, viewings and lease check", fr: "Sélection de logements, visites et relecture du bail", ch: "房源筛选、看房及租约审核" },
          { en: "Electricity, water and internet set up", fr: "Ouverture de l'électricité, de l'eau et d'internet", ch: "开通水、电和网络" },
          { en: "Car and driver for the first two weeks", fr: "Voiture avec chauffeur les deux premières semaines", ch: "前两周配备车辆和司机" },
        ],
      },
      {
        name: { en: "Family move", fr: "Famille", ch: "举家迁居" },
        forWhom: { en: "For a family moving with children.", fr: "Pour une famille qui s'installe avec des enfants.", ch: "适合携子女迁居的家庭。" },
        points: [
          { en: "Everything in Settling in", fr: "Tout le contenu d'Installation", ch: "包含“安顿”方案全部内容" },
          { en: "Dependant permits for spouse and children", fr: "Permis de personne à charge pour le conjoint et les enfants", ch: "配偶及子女的家属许可" },
          { en: "School visits and admission files", fr: "Visites d'écoles et dossiers d'admission", ch: "参观学校及入学申请" },
          { en: "Household staff hired with written contracts", fr: "Personnel de maison engagé avec contrats écrits", ch: "以书面合同聘用家政人员" },
        ],
      },
    ],
    note: {
      en: "The fee for each level is fixed in your written proposal. Rent, school fees and government fees are paid by you directly.",
      fr: "Les honoraires de chaque niveau sont fixés dans votre proposition écrite. Loyer, frais de scolarité et frais administratifs sont réglés directement par vous.",
      ch: "各方案的服务费在书面方案中确定。房租、学费和政府规费由您直接支付。",
    },
  },
  documents: {
    heading: { en: "Documents to bring with you", fr: "Documents à apporter", ch: "需随身携带的文件" },
    lead: {
      en: "DGIE asks for originals. Documents in other languages need a translation into English or French.",
      fr: "La DGIE exige les originaux. Les documents rédigés dans une autre langue doivent être traduits en anglais ou en français.",
      ch: "DGIE要求提供原件。其他语言的文件须译成英文或法文。",
    },
    items: [
      { en: "Passport valid for at least six months", fr: "Passeport valable au moins six mois", ch: "有效期不少于六个月的护照" },
      { en: "Police clearance certificate issued in the last six months", fr: "Extrait de casier judiciaire datant de moins de six mois", ch: "近六个月内出具的无犯罪记录证明" },
      { en: "Certified copies of your degree certificates", fr: "Copies certifiées de vos diplômes", ch: "学历证书的认证副本" },
      { en: "Marriage certificate and children's birth certificates", fr: "Acte de mariage et actes de naissance des enfants", ch: "结婚证和子女出生证明" },
      { en: "Children's recent school reports", fr: "Bulletins scolaires récents des enfants", ch: "子女近期成绩单" },
    ],
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "DGIE: visitor visas", fr: "DGIE : visas de visiteur", ch: "DGIE：访客签证" }, url: "https://www.migration.gov.rw/visa/visitors-visa" },
      { label: { en: "DGIE: residence permits", fr: "DGIE : permis de séjour", ch: "DGIE：居留许可" }, url: "https://migration.gov.rw/our-services/permit" },
      { label: { en: "IremboGov: online applications", fr: "IremboGov : démarches en ligne", ch: "IremboGov：在线申请" }, url: "https://irembo.gov.rw" },
    ],
  },
  faqs: [
    {
      q: { en: "Do I need a visa before I travel to Rwanda?", fr: "Faut-il un visa avant de se rendre au Rwanda ?", ch: "前往卢旺达需要提前办理签证吗？" },
      a: {
        en: "No. Citizens of every country receive a 30-day visa on arrival. The fee is USD 50, and it is waived for citizens of African Union, Commonwealth and Francophonie member states.",
        fr: "Non. Les ressortissants de tous les pays obtiennent un visa de 30 jours à l'arrivée. Il coûte 50 USD et il est gratuit pour les ressortissants des États membres de l'Union africaine, du Commonwealth et de la Francophonie.",
        ch: "不需要。所有国家公民均可获得30天落地签证。费用为50美元，非洲联盟、英联邦和法语国家组织成员国公民免费。",
      },
    },
    {
      q: { en: "When do I have to apply for a residence permit?", fr: "Quand faut-il demander le permis de séjour ?", ch: "何时必须申请居留许可？" },
      a: {
        en: "Within 15 days of arriving, if you come to work or to stay. The application is made online on IremboGov and decided by DGIE.",
        fr: "Dans les 15 jours suivant l'arrivée, si vous venez travailler ou vous installer. La demande se fait en ligne sur IremboGov et la DGIE statue.",
        ch: "如来卢工作或长期居住，须在抵达后15天内申请。申请通过IremboGov在线提交，由DGIE审批。",
      },
    },
    {
      q: { en: "Can my spouse and children get residence permits?", fr: "Mon conjoint et mes enfants peuvent-ils obtenir un permis de séjour ?", ch: "配偶和子女可以取得居留许可吗？" },
      a: {
        en: "Yes. DGIE issues dependant permits to the spouse and children of a permit holder, at half the fee of the main permit. You need the marriage certificate and the children's birth certificates.",
        fr: "Oui. La DGIE délivre des permis de personne à charge au conjoint et aux enfants du titulaire, pour la moitié des frais du permis principal. Il faut l'acte de mariage et les actes de naissance des enfants.",
        ch: "可以。DGIE向许可持有人的配偶和子女签发家属许可，费用为主许可的一半。需提供结婚证和子女出生证明。",
      },
    },
    {
      q: { en: "Which international schools are there in Kigali?", fr: "Quelles sont les écoles internationales à Kigali ?", ch: "基加利有哪些国际学校？" },
      a: {
        en: "In English: the International School of Kigali, Green Hills Academy and Kigali International Community School. In French: the École Belge de Kigali and the École Francophone Antoine de Saint-Exupéry. Places are limited in some year groups, so apply early.",
        fr: "En anglais : International School of Kigali, Green Hills Academy et Kigali International Community School. En français : l'École Belge de Kigali et l'École Francophone Antoine de Saint-Exupéry. Les places sont limitées dans certaines classes : inscrivez-vous tôt.",
        ch: "英语学校有International School of Kigali、Green Hills Academy和Kigali International Community School；法语学校有École Belge de Kigali和École Francophone Antoine de Saint-Exupéry。部分年级学位有限，建议尽早申请。",
      },
    },
    {
      q: { en: "Which areas of Kigali do foreign residents choose?", fr: "Quels quartiers de Kigali choisissent les résidents étrangers ?", ch: "外籍人士通常选择基加利哪些区域居住？" },
      a: {
        en: "Most choose Nyarutarama, Kacyiru, Kimihurura, Kiyovu, Gacuriro or Kibagabaga. The choice usually comes down to the distance to the office and to the school.",
        fr: "La plupart choisissent Nyarutarama, Kacyiru, Kimihurura, Kiyovu, Gacuriro ou Kibagabaga. Le choix dépend surtout de la distance au bureau et à l'école.",
        ch: "多数人选择Nyarutarama、Kacyiru、Kimihurura、Kiyovu、Gacuriro或Kibagabaga，主要取决于与办公室和学校的距离。",
      },
    },
  ],
  closing: {
    title: { en: "Tell us when you arrive and who is coming", fr: "Dites-nous quand vous arrivez et avec qui", ch: "告诉我们您的抵达时间和同行人员" },
    lead: {
      en: "Send your arrival date, the size of your family and your housing budget. We reply with a written proposal.",
      fr: "Envoyez votre date d'arrivée, la composition de votre famille et votre budget logement. Nous répondons par une proposition écrite.",
      ch: "请发送抵达日期、家庭人数和住房预算。我们将以书面方案回复。",
    },
  },
};
