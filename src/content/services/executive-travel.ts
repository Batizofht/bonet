import type { ServiceContent } from "./types";

const DGIE_VISA = { name: "DGIE", url: "https://www.migration.gov.rw/visa/visitors-visa" };
const VISIT = { name: "Visit Rwanda", url: "https://visitrwanda.com" };

/** Visa rules from migration.gov.rw and permit prices from RDB / Visit Rwanda, checked December 2026 */
export const EXECUTIVE_TRAVEL: ServiceContent = {
  path: "/executive-travel",
  image: "/assets/photos/kivu-hill.jpg",
  imageAlt: { en: "Lake Kivu seen from the hills in western Rwanda", fr: "Le lac Kivu vu des collines de l'ouest du Rwanda", ch: "从卢旺达西部山丘眺望基伍湖" },
  crumb: { en: "Business travel", fr: "Voyages d'affaires", ch: "商务出行" },
  title: { en: "Business travel and visit programmes in Rwanda", fr: "Voyages d'affaires et programmes de visite au Rwanda", ch: "卢旺达商务出行与考察行程" },
  lead: {
    en: "Hotels, drivers, meeting schedules and park permits for investors, delegations and company teams visiting Rwanda.",
    fr: "Hôtels, chauffeurs, programmes de rendez-vous et permis de parc pour les investisseurs, délégations et équipes en visite au Rwanda.",
    ch: "为来访卢旺达的投资者、代表团和企业团队安排酒店、司机、会谈日程和国家公园许可。",
  },
  intro: [
    {
      en: "Most of our travel work is for people who come to Rwanda on business: an investor on a first visit, a board that wants to see a project site, or a team attending a conference in Kigali. We book the hotel and the car, set up the meetings and travel with you if you want us to.",
      fr: "L'essentiel de notre activité voyage concerne des personnes venues au Rwanda pour affaires : un investisseur en première visite, un conseil d'administration qui souhaite voir un site, ou une équipe participant à une conférence à Kigali. Nous réservons l'hôtel et la voiture, organisons les rendez-vous et vous accompagnons si vous le souhaitez.",
      ch: "我们的出行服务主要面向来卢旺达公干的人士：首次考察的投资者、希望查看项目现场的董事会，或赴基加利参会的团队。我们预订酒店和车辆、安排会谈，并可按需全程陪同。",
    },
    {
      en: "When the work is done, we add the days you want in the national parks. Gorilla permits are limited each day, so we book them before we confirm the rest of the programme.",
      fr: "Une fois le travail terminé, nous ajoutons les jours que vous souhaitez dans les parcs nationaux. Les permis gorilles sont limités chaque jour : nous les réservons avant de confirmer le reste du programme.",
      ch: "公务结束后，可按您的意愿加入国家公园行程。大猩猩许可每日限量，因此我们会先行预订，再确认其余安排。",
    },
  ],
  facts: {
    heading: { en: "Before you book", fr: "Avant de réserver", ch: "预订前须知" },
    rows: [
      { label: { en: "Visa on arrival", fr: "Visa à l'arrivée", ch: "落地签证" }, value: { en: "30 days, for citizens of every country", fr: "30 jours, pour les ressortissants de tous les pays", ch: "30天，适用于所有国家公民" }, source: DGIE_VISA },
      { label: { en: "Visa fee", fr: "Frais de visa", ch: "签证费" }, value: { en: "USD 50. Waived for citizens of African Union, Commonwealth and Francophonie member states", fr: "50 USD. Gratuit pour les ressortissants des États membres de l'Union africaine, du Commonwealth et de la Francophonie", ch: "50美元；非洲联盟、英联邦和法语国家组织成员国公民免费" }, source: DGIE_VISA },
      { label: { en: "Gorilla permit", fr: "Permis gorilles", ch: "大猩猩许可" }, value: { en: "USD 1,500 per person for international visitors", fr: "1 500 USD par personne pour les visiteurs internationaux", ch: "国际游客每人1,500美元" }, source: VISIT },
      { label: { en: "Airport", fr: "Aéroport", ch: "机场" }, value: { en: "Kigali International, about 20 minutes from the city centre", fr: "Kigali International, à environ 20 minutes du centre-ville", ch: "基加利国际机场，距市中心约20分钟" } },
      { label: { en: "Time zone", fr: "Fuseau horaire", ch: "时区" }, value: { en: "UTC+2 all year", fr: "UTC+2 toute l'année", ch: "全年UTC+2" } },
    ],
    note: {
      en: "Checked in December 2026. Park fees are set by RDB and can change.",
      fr: "Vérifié en décembre 2026. Les tarifs des parcs sont fixés par le RDB et peuvent évoluer.",
      ch: "信息核实于2026年12月。公园费用由RDB制定，可能调整。",
    },
  },
  includes: {
    heading: { en: "What we arrange", fr: "Ce que nous organisons", ch: "我们安排的事项" },
    items: [
      {
        title: { en: "Hotels", fr: "Hôtels", ch: "酒店" },
        text: { en: "Rooms in Kigali close to your meetings, and lodges near the parks.", fr: "Chambres à Kigali proches de vos rendez-vous et lodges près des parcs.", ch: "基加利会谈地点附近的客房，以及公园周边的度假屋。" },
      },
      {
        title: { en: "Airport transfers and drivers", fr: "Transferts et chauffeurs", ch: "机场接送与司机" },
        text: { en: "A driver who meets you at arrivals and stays with you for the visit, in a saloon car or a 4x4.", fr: "Un chauffeur qui vous attend aux arrivées et vous accompagne durant le séjour, en berline ou en 4x4.", ch: "司机在到达厅迎接并全程随行，可选轿车或四驱车。" },
      },
      {
        title: { en: "Meeting schedule", fr: "Programme de rendez-vous", ch: "会谈日程" },
        text: { en: "Appointments with RDB, banks, lawyers and possible partners, arranged in an order that makes sense on the road.", fr: "Rendez-vous avec le RDB, les banques, les avocats et d'éventuels partenaires, dans un ordre cohérent avec les trajets.", ch: "与RDB、银行、律师及潜在合作方的会面，按合理路线排序。" },
      },
      {
        title: { en: "Conferences and team events", fr: "Conférences et événements d'équipe", ch: "会议与团队活动" },
        text: { en: "Venue, group transport, interpreters in French and Chinese, and dinners.", fr: "Salle, transport de groupe, interprètes en français et en chinois, et dîners.", ch: "场地、团体交通、法语和中文口译及晚宴。" },
      },
      {
        title: { en: "Park permits", fr: "Permis de parc", ch: "公园许可" },
        text: { en: "Gorilla, chimpanzee and park entry permits booked in your name.", fr: "Permis gorilles, chimpanzés et entrées de parc réservés à votre nom.", ch: "以您的名义预订大猩猩、黑猩猩及公园入园许可。" },
      },
      {
        title: { en: "Guides", fr: "Guides", ch: "导游" },
        text: { en: "Guides who speak English, French or Chinese.", fr: "Guides parlant anglais, français ou chinois.", ch: "可提供英语、法语或中文服务的导游。" },
      },
    ],
  },
  gallery: {
    heading: { en: "Places to add to a business visit", fr: "À ajouter à un voyage d'affaires", ch: "商务行程可加入的目的地" },
    items: [
      {
        image: "/assets/photos/gorilla.jpg",
        alt: { en: "Mountain gorilla in Volcanoes National Park, Rwanda", fr: "Gorille de montagne dans le parc national des Volcans, Rwanda", ch: "卢旺达火山国家公园的山地大猩猩" },
        title: { en: "Volcanoes National Park", fr: "Parc national des Volcans", ch: "火山国家公园" },
        text: { en: "Mountain gorilla trekking, about two and a half hours by road from Kigali.", fr: "Trekking des gorilles de montagne, à environ deux heures et demie de route de Kigali.", ch: "山地大猩猩徒步，距基加利约两个半小时车程。" },
      },
      {
        image: "/assets/photos/akagera.jpg",
        alt: { en: "Savannah landscape in Akagera National Park, Rwanda", fr: "Savane du parc national de l'Akagera, Rwanda", ch: "卢旺达阿卡盖拉国家公园的草原" },
        title: { en: "Akagera National Park", fr: "Parc national de l'Akagera", ch: "阿卡盖拉国家公园" },
        text: { en: "Savannah game drives and a boat trip on Lake Ihema. Possible as a day trip.", fr: "Safaris en savane et sortie en bateau sur le lac Ihema. Faisable dans la journée.", ch: "草原游猎和伊赫马湖游船，可当日往返。" },
      },
      {
        image: "/assets/photos/kivu.jpg",
        alt: { en: "Shore of Lake Kivu, Rwanda", fr: "Rive du lac Kivu, Rwanda", ch: "卢旺达基伍湖畔" },
        title: { en: "Lake Kivu", fr: "Lac Kivu", ch: "基伍湖" },
        text: { en: "Lakeside hotels in Rubavu and Karongi for a weekend or a team retreat.", fr: "Hôtels au bord du lac à Rubavu et Karongi pour un week-end ou un séminaire.", ch: "鲁巴武和卡隆吉的湖畔酒店，适合周末休憩或团队活动。" },
      },
      {
        image: "/assets/photos/nyungwe.jpg",
        alt: { en: "Rainforest canopy in Nyungwe National Park, Rwanda", fr: "Canopée du parc national de Nyungwe, Rwanda", ch: "卢旺达纽恩威国家公园的雨林树冠" },
        title: { en: "Nyungwe National Park", fr: "Parc national de Nyungwe", ch: "纽恩威国家公园" },
        text: { en: "Rainforest, the canopy walkway and chimpanzee tracking in the south-west.", fr: "Forêt tropicale, passerelle de canopée et pistage des chimpanzés dans le sud-ouest.", ch: "西南部的热带雨林、树冠步道和黑猩猩追踪。" },
      },
    ],
  },
  table: {
    heading: { en: "Three sample programmes", fr: "Trois exemples de programmes", ch: "三个行程示例" },
    lead: {
      en: "Starting points that we adjust to your dates and meetings.",
      fr: "Des bases que nous adaptons à vos dates et à vos rendez-vous.",
      ch: "以下仅为参考，可根据您的日期和会谈调整。",
    },
    columns: [
      { en: "Programme", fr: "Programme", ch: "行程" },
      { en: "Length", fr: "Durée", ch: "天数" },
      { en: "What it covers", fr: "Contenu", ch: "内容" },
    ],
    rows: [
      [
        { en: "Investor visit", fr: "Visite d'investisseur", ch: "投资者考察" },
        { en: "3 days", fr: "3 jours", ch: "3天" },
        { en: "Meetings with RDB, a bank and a law firm, a site visit, and a tour of Kigali.", fr: "Rendez-vous avec le RDB, une banque et un cabinet d'avocats, visite de site et découverte de Kigali.", ch: "与RDB、银行和律师事务所会面，现场考察，并游览基加利。" },
      ],
      [
        { en: "Business and gorillas", fr: "Affaires et gorilles", ch: "商务与大猩猩" },
        { en: "4 days", fr: "4 jours", ch: "4天" },
        { en: "Two days of meetings in Kigali, then one night near Volcanoes National Park and a gorilla trek.", fr: "Deux jours de rendez-vous à Kigali, puis une nuit près du Parc des Volcans et un trekking gorilles.", ch: "在基加利会谈两天，随后在火山国家公园附近住宿一晚并进行大猩猩徒步。" },
      ],
      [
        { en: "Conference and Akagera", fr: "Conférence et Akagera", ch: "会议与阿卡盖拉" },
        { en: "Conference days plus 1", fr: "Jours de conférence plus 1", ch: "会期另加1天" },
        { en: "Hotel and transfers for the conference, then a day in Akagera National Park before your flight.", fr: "Hôtel et transferts pendant la conférence, puis une journée au Parc de l'Akagera avant votre vol.", ch: "会议期间的酒店和接送，返程前在阿卡盖拉国家公园游览一天。" },
      ],
    ],
    note: {
      en: "The cost of a programme depends on the hotel, the group size and the permits. We state it in the written proposal.",
      fr: "Le coût d'un programme dépend de l'hôtel, de la taille du groupe et des permis. Nous l'indiquons dans la proposition écrite.",
      ch: "行程费用取决于酒店、团队人数和许可，具体在书面方案中列明。",
    },
  },
  links: {
    heading: { en: "Official sources", fr: "Sources officielles", ch: "官方信息来源" },
    items: [
      { label: { en: "DGIE: visitor visas", fr: "DGIE : visas de visiteur", ch: "DGIE：访客签证" }, url: "https://www.migration.gov.rw/visa/visitors-visa" },
      { label: { en: "Visit Rwanda: national parks and permits", fr: "Visit Rwanda : parcs nationaux et permis", ch: "Visit Rwanda：国家公园与许可" }, url: "https://visitrwanda.com" },
      { label: { en: "IremboGov: permit booking", fr: "IremboGov : réservation des permis", ch: "IremboGov：许可预订" }, url: "https://irembo.gov.rw" },
    ],
  },
  faqs: [
    {
      q: { en: "Do business visitors need a visa for Rwanda?", fr: "Les voyageurs d'affaires ont-ils besoin d'un visa pour le Rwanda ?", ch: "商务访客前往卢旺达需要签证吗？" },
      a: {
        en: "Citizens of every country receive a 30-day visa on arrival, without applying in advance. It costs USD 50 and is free for citizens of African Union, Commonwealth and Francophonie member states.",
        fr: "Les ressortissants de tous les pays obtiennent un visa de 30 jours à l'arrivée, sans demande préalable. Il coûte 50 USD et il est gratuit pour les ressortissants des États membres de l'Union africaine, du Commonwealth et de la Francophonie.",
        ch: "所有国家公民无需提前申请，均可获得30天落地签证。费用为50美元，非洲联盟、英联邦和法语国家组织成员国公民免费。",
      },
    },
    {
      q: { en: "How much is a gorilla trekking permit in Rwanda?", fr: "Combien coûte un permis de trekking gorilles au Rwanda ?", ch: "卢旺达大猩猩徒步许可多少钱？" },
      a: {
        en: "USD 1,500 per person for international visitors. The price is set by RDB, and the number of permits per day is limited, so book several months ahead for June to September and for December.",
        fr: "1 500 USD par personne pour les visiteurs internationaux. Le prix est fixé par le RDB et le nombre de permis par jour est limité : réservez plusieurs mois à l'avance pour la période de juin à septembre et pour décembre.",
        ch: "国际游客每人1,500美元。价格由RDB制定，每日许可数量有限，6月至9月及12月出行建议提前数月预订。",
      },
    },
    {
      q: { en: "Can you organise meetings with RDB and banks during my visit?", fr: "Pouvez-vous organiser des rendez-vous avec le RDB et des banques pendant ma visite ?", ch: "考察期间可以安排与RDB和银行的会面吗？" },
      a: {
        en: "Yes. Tell us your sector and what you want to decide during the visit. We request the appointments and send you the confirmed schedule before you travel.",
        fr: "Oui. Indiquez-nous votre secteur et ce que vous souhaitez décider pendant la visite. Nous demandons les rendez-vous et vous envoyons le programme confirmé avant votre départ.",
        ch: "可以。请告知所属行业及本次考察希望确定的事项。我们会预约会面，并在您出发前发送确认的日程。",
      },
    },
    {
      q: { en: "Can I book a hotel or a car directly?", fr: "Puis-je réserver directement un hôtel ou une voiture ?", ch: "可以直接预订酒店或车辆吗？" },
      a: {
        en: "Yes. Use the reservations page on this site to request a hotel, a car or a tour without a call.",
        fr: "Oui. Utilisez la page Réservations de ce site pour demander un hôtel, une voiture ou une excursion sans appel préalable.",
        ch: "可以。无需通话，通过本站预订页面即可提交酒店、车辆或旅游需求。",
      },
    },
  ],
  closing: {
    title: { en: "Tell us your dates and who you need to meet", fr: "Indiquez vos dates et les personnes à rencontrer", ch: "告诉我们您的日期和希望会见的对象" },
    lead: {
      en: "Send your travel dates, the size of the group and the purpose of the visit. We reply with a written programme and its cost.",
      fr: "Envoyez vos dates, la taille du groupe et l'objet de la visite. Nous répondons par un programme écrit et son coût.",
      ch: "请发送出行日期、团队人数和访问目的。我们将回复书面行程及费用。",
    },
  },
};
