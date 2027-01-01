import type { ArticleText, HubText } from "./types";

/**
 * French text of the /guides hub and its five guides, by slug.
 * When a figure changes in rwanda.ts, change it here and in rwanda.ch.ts too.
 */
export const GUIDES_HUB_FR: HubText = {
  title: "Faire des affaires au Rwanda : guides pratiques",
  eyebrow: "Guides pratiques sur le Rwanda",
  intro:
    "Les questions que les investisseurs nous posent le plus, avec les chiffres publiés par les administrations rwandaises : le coût de l'immatriculation, le permis applicable, le coût d'un salarié et l'échéance de chaque impôt.",
  readLabel: "Lire le guide",
  allLabel: "Tous les guides sur le Rwanda",
  ctaTitle: "Une question à laquelle ces guides ne répondent pas ?",
  ctaLead: "Réservez un appel de 30 minutes. Vous recevez une proposition écrite sous 48 heures.",
  ctaButton: "Réserver un appel de 30 minutes",
  home: "Accueil",
};

export const RWANDA_FR: Record<string, ArticleText> = {
  "company-registration-rwanda-cost-and-timeline": {
    title: "Immatriculer une société au Rwanda : coût et délais en 2027",
    description:
      "Ce que coûte l'immatriculation d'une société au Rwanda en 2027 et le temps qu'elle prend : frais du RDB, documents, étapes après le certificat et causes de retard.",
    category: "Immatriculation de société",
    imageAlt: "Siège du Rwanda Development Board à Kigali",
    service: "Immatriculation de société au Rwanda",
    body: `
Immatriculer une société au Rwanda ne coûte rien en frais administratifs et prend en général un à deux jours ouvrés une fois le dossier complet. Voilà la réponse courte. La réponse longue compte davantage, car le certificat n'est que la première des choses dont une société a besoin avant de pouvoir facturer un client ou verser un salaire.

## Ce que facture le Rwanda Development Board

Le Rwanda Development Board (RDB) immatricule les sociétés en ligne et ne facture pas l'immatriculation d'une société locale. Aucun capital social minimum n'est exigé pour une société privée à responsabilité limitée : vous n'avez donc pas à déposer d'argent en banque avant la demande. Des étrangers peuvent détenir toutes les parts et aucun associé local n'est requis.

Les coûts que vous rencontrerez sont les suivants :

| Poste | Coût | Payé à |
| --- | --- | --- |
| Immatriculation de la société | Aucun | RDB |
| Capital social minimum | Non exigé | Sans objet |
| Documents notariés et traduits, si une société est associée | Variable selon le pays | Notaire, traducteur |
| Certificat d'investissement, si vous demandez des incitations | 500 USD | RDB |
| Permis de travail d'un dirigeant étranger qui vivra au Rwanda | 150 000 RWF | DGIE |
| Honoraires, si vous passez par un cabinet | Fixés dans la proposition | Le cabinet |

Ces chiffres proviennent du [guichet unique du RDB](https://rdb.rw/one-stop-centre/) et de la [direction de l'immigration](https://migration.gov.rw/our-services/permit/employment).

## Durée de chaque étape

| Étape | Délai habituel |
| --- | --- |
| Réunir les passeports, choisir un nom, rédiger les statuts | 1 à 3 jours |
| Immatriculation au RDB, une fois le dossier complet | 1 à 2 jours ouvrés |
| Compte fiscal, TVA si nécessaire, facturation électronique (EBM) | 2 à 5 jours ouvrés |
| Compte bancaire | 1 à 3 semaines |
| Licences sectorielles | Selon l'activité |

Une société simple peut donc exister dans la semaine qui suit votre premier appel et être pleinement opérationnelle, compte bancaire compris, en un mois environ. L'immatriculation est la partie rapide. Le compte bancaire est la partie lente, car chaque banque effectue ses propres vérifications sur les associés et les dirigeants.

## Ce que vous recevez du RDB

Le certificat d'immatriculation porte le code de la société, qui est aussi son numéro d'identification fiscale (NIF, ou TIN) auprès de la Rwanda Revenue Authority. Vous n'avez pas à demander un NIF séparément. En revanche, il faut ensuite activer le compte fiscal en ligne de la société, déterminer si l'enregistrement à la TVA s'applique et mettre en place le système de facturation électronique obligatoire pour toutes les entreprises.

## D'où viennent les retards

- **Un associé personne morale.** Si l'associé est une société étrangère et non une personne, le RDB demande le certificat d'immatriculation de cette société et une résolution approuvant l'investissement, notariés dans son pays d'origine.
- **Une succursale plutôt qu'une société.** La succursale d'une société étrangère exige une procuration notariée pour son représentant au Rwanda et demande plus de préparation.
- **Le nom.** Un nom qui ressemble à celui d'une société existante est refusé. Prévoyez deux ou trois options.
- **La banque.** La plupart des banques veulent qu'un dirigeant signe en personne ou désigne quelqu'un par procuration notariée.
- **Une activité réglementée.** La banque, l'assurance, les télécommunications, les mines, l'éducation et la santé exigent une licence de leur régulateur avant le début de l'activité.

## Ce qu'une société doit faire après l'immatriculation

Une société immatriculée a des obligations avant même de gagner quoi que ce soit. Elle doit déposer ses déclarations fiscales auprès de la RRA, y compris les déclarations à zéro, déclarer chaque mois ses salariés à la sécurité sociale et payer la patente annuelle. Notre [calendrier fiscal des sociétés au Rwanda](/guides/rwanda-tax-calendar-for-companies) indique chaque échéance.

## Faut-il passer par un cabinet ?

Non. Le système du RDB est ouvert à tous, et un fondateur présent à Kigali, avec un actionnariat simple et parlant anglais ou français, peut s'immatriculer seul. Un cabinet justifie ses honoraires lorsque les associés sont à l'étranger, lorsque l'un d'eux est une société, lorsqu'il faut aussi des permis et un compte bancaire, ou lorsque vous voulez que quelqu'un reste responsable des déclarations par la suite.
`,
    faqs: [
      { q: "Combien coûte l'immatriculation d'une société au Rwanda ?", a: "Le RDB ne facture rien pour une société locale et aucun capital minimum n'est exigé. Vos coûts sont les documents notariés si un associé est une société, les éléments facultatifs comme le certificat d'investissement à 500 USD, et les honoraires éventuels." },
      { q: "Combien de temps prend l'immatriculation d'une société au Rwanda ?", a: "Le RDB délivre en général le certificat un à deux jours ouvrés après une demande en ligne complète. Comptez environ un mois au total avec la mise en place fiscale et le compte bancaire." },
      { q: "Reçoit-on un NIF en immatriculant une société au Rwanda ?", a: "Oui. Le code de la société figurant sur le certificat du RDB est aussi son numéro d'identification fiscale auprès de la Rwanda Revenue Authority." },
      { q: "Peut-on immatriculer une société au Rwanda depuis l'étranger ?", a: "Oui. L'immatriculation se fait en ligne à partir de documents numérisés. L'ouverture du compte bancaire exige en général la présence d'un dirigeant ou une procuration notariée." },
    ],
  },
  "rwanda-work-permit-classes-fees-requirements": {
    title: "Permis de travail au Rwanda : classes, frais et conditions",
    description:
      "Les classes de permis de travail au Rwanda expliquées : H1, H2, Q1, investisseur et personne à charge, avec les frais de la DGIE, la validité, les documents et la règle des 15 jours.",
    category: "Permis de travail",
    imageAlt: "Immeubles de bureaux dans le centre de Kigali",
    service: "Permis de travail au Rwanda",
    body: `
Un étranger qui prend un emploi au Rwanda doit détenir un permis de séjour temporaire autorisant le travail. Il est délivré par la Direction générale de l'immigration et de l'émigration (DGIE). Le permis est lié à une classe, et le mauvais choix de classe est la raison la plus fréquente du renvoi d'une demande.

## Les classes les plus utilisées par les entreprises

| Classe | Pour qui | Frais | Validité |
| --- | --- | --- | --- |
| H1 | Travailleur qualifié dont le métier figure sur la liste des métiers en demande | 150 000 RWF | Jusqu'à trois ans |
| H2 | Travailleur qualifié parrainé par un employeur | 150 000 RWF | Jusqu'à deux ans |
| Q1 | Salarié d'une entreprise multinationale ou régionale ayant un bureau au Rwanda | 150 000 RWF | Un an |
| H4 | Travailleur semi-qualifié ou artisan d'un pays de la région | 50 000 RWF | Jusqu'à deux ans |
| Classes investisseur | Investisseurs, selon le secteur (par exemple W1 pour l'informatique, F1 pour l'industrie) | 150 000 RWF | Jusqu'à deux ans |
| M2 | Conjoint ou enfant du titulaire d'un permis | La moitié des frais principaux | Identique au permis principal |

Source : [permis de travail](https://migration.gov.rw/our-services/permit/employment), [permis investisseur](https://migration.gov.rw/our-services/business-investor) et [permis de personne à charge](https://migration.gov.rw/our-services/permit/dependant) de la DGIE.

Les ressortissants des pays de la Communauté d'Afrique de l'Est ne paient pas leur permis de séjour.

## H1 ou H2 ?

H1 s'adresse aux personnes dont le métier figure sur la liste rwandaise des métiers en demande, c'est-à-dire la liste officielle des compétences qui manquent au pays. Il est valable plus longtemps et reste lié au métier.

H2 s'adresse à une personne qualifiée parrainée par un employeur au Rwanda, quel que soit le métier. L'employeur fournit le contrat et une lettre de recommandation. La plupart des expatriés employés par des sociétés à capitaux étrangers demandent un permis H2.

## Documents pour une première demande H2

- Contrat de travail
- Lettre de recommandation de l'employeur
- Copies certifiées des diplômes
- Curriculum vitae détaillé
- Original de l'extrait de casier judiciaire du pays où vous avez vécu les six derniers mois

Diplômes, extraits de casier judiciaire et actes d'état civil doivent être officiellement traduits en anglais ou en français, et l'extrait de casier judiciaire doit être l'original. Cette liste provient de la page de la DGIE ; elle est plus courte pour un renouvellement : un contrat et une lettre de l'employeur.

## La règle des 15 jours

Un premier demandeur dispose de 15 jours après son arrivée au Rwanda pour demander un permis de séjour. Passé ce délai, des pénalités s'appliquent. Lorsqu'un permis expire, la DGIE accorde cinq jours pour le renouveler ou quitter le pays sans pénalité.

En pratique, les documents doivent donc être prêts avant le voyage. Un extrait de casier judiciaire ou une traduction commandés après l'arrivée n'arrivent souvent pas dans les 15 jours.

## Comment faire la demande

Les demandes se déposent en ligne sur [IremboGov](https://irembo.gov.rw), où les frais sont également réglés. La DGIE ne publie pas de délai de traitement fixe. Elle ne rembourse pas non plus les frais en cas de refus ou de retrait de la demande, ce qui est une bonne raison de vérifier le dossier avant de le soumettre.

## Investisseurs

Un investisseur qui vivra au Rwanda relève d'une classe investisseur et non de la classe H2. La DGIE demande le certificat complet d'immatriculation de la société et son certificat d'investissement RDB, ainsi qu'un CV, un extrait de casier judiciaire et une lettre de demande. Elle conseille de contacter son service d'inspection avant la demande afin d'organiser une visite de l'entreprise. Après avoir détenu deux fois un permis temporaire, un investisseur peut demander un permis de cinq ans pour 250 000 RWF, avec une attestation de régularité fiscale de la Rwanda Revenue Authority. Voir notre guide du [certificat d'investissement](/guides/rwanda-investment-certificate-requirements).

## Familles

Le conjoint et les enfants demandent un permis M2 de personne à charge. Il coûte la moitié des frais payés par le demandeur principal et a la même validité. Il faut un acte de mariage pour le conjoint et un acte de naissance ou d'adoption pour un enfant. Les personnes à charge de plus de 18 ans doivent fournir leur propre extrait de casier judiciaire.
`,
    faqs: [
      { q: "Combien coûte un permis de travail au Rwanda ?", a: "La DGIE facture 150 000 RWF pour les classes de travailleur qualifié H1 et H2, et 50 000 RWF pour la classe semi-qualifiée H4. Les personnes à charge paient la moitié des frais du demandeur principal et les ressortissants de la Communauté d'Afrique de l'Est ne paient rien." },
      { q: "Quelle est la durée de validité d'un permis de travail au Rwanda ?", a: "Jusqu'à trois ans pour H1, jusqu'à deux ans pour H2 et un an pour Q1. Les permis sont renouvelables." },
      { q: "Quand demander un permis de travail après l'arrivée au Rwanda ?", a: "Dans les 15 jours suivant l'arrivée pour une première demande. Passé ce délai, la DGIE applique des pénalités." },
      { q: "Quels documents faut-il pour un permis de travail au Rwanda ?", a: "Pour une première demande H2 : contrat de travail, lettre de recommandation de l'employeur, diplômes certifiés, CV détaillé et original de l'extrait de casier judiciaire couvrant les six derniers mois." },
    ],
  },
  "rwanda-payroll-2027-paye-rssb-rates": {
    title: "La paie au Rwanda en 2027 : tranches PAYE et cotisation retraite à 14 %",
    description:
      "Les taux de la paie au Rwanda en 2027 : tranches PAYE de 0 % à 30 %, cotisation retraite portée à 14 % au 1er janvier 2027, maternité et risques professionnels, avec un exemple chiffré.",
    category: "Paie",
    imageAlt: "Siège de la Rwanda Revenue Authority à Kigali",
    service: "Portage salarial et paie",
    body: `
Le 1er janvier 2027, la cotisation retraite au Rwanda passe de 12 % à 14 % du salaire brut, pour moitié à la charge de l'employeur et pour moitié à celle du salarié. Les tranches de l'impôt sur le revenu ne changent pas. Ce guide détaille chaque retenue figurant sur un bulletin de salaire rwandais en 2027 et ce qu'un salarié coûte à l'entreprise.

## Impôt sur le revenu : les tranches PAYE

Les employeurs retiennent chaque mois l'impôt sur les salaires dans le cadre du système Pay As You Earn (PAYE). Chaque taux ne s'applique qu'à la part du salaire comprise dans sa tranche.

| Salaire mensuel imposable | Taux |
| --- | --- |
| 0 à 60 000 RWF | 0 % |
| 60 001 à 100 000 RWF | 10 % |
| 100 001 à 200 000 RWF | 20 % |
| Au-delà de 200 000 RWF | 30 % |

Source : [calculateur PAYE de la Rwanda Revenue Authority](https://www.rra.gov.rw/en/tax-calculator/paye-calculator).

## Cotisations sociales en 2027

Les cotisations sont versées au Rwanda Social Security Board (RSSB).

| Cotisation | Employeur | Salarié | Assiette |
| --- | --- | --- | --- |
| Retraite | 7 % | 7 % | Salaire brut |
| Congé de maternité | 0,3 % | 0,3 % | Salaire brut |
| Risques professionnels | 2 % | Aucune | Salaire brut |
| Assurance maladie communautaire | Aucune | 0,5 % | Salaire net |

Le taux de retraite est resté à 6 % pendant des décennies. Un arrêté présidentiel l'a doublé à 12 % en janvier 2025 et a prévu des hausses de deux points par an à partir de 2027 : 14 % en 2027, 16 % en 2028, 18 % en 2029 et 20 % en 2030. La même réforme a élargi l'assiette du salaire de base au salaire brut, indemnités comprises. Le détail de chaque régime figure sur le [site du RSSB](https://www.rssb.rw/schemes/pension-scheme).

Les employeurs qui inscrivent leur personnel au régime médical du RSSB versent 15 % supplémentaires du salaire de base, partagés à parts égales. Les entreprises privées recourent souvent à un assureur privé.

## Un exemple chiffré

Prenons un salaire mensuel brut de 1 000 000 RWF en 2027.

| Ligne | Montant (RWF) |
| --- | --- |
| Salaire brut | 1 000 000 |
| PAYE : 0 sur les premiers 60 000, 4 000 sur les 40 000 suivants, 20 000 sur les 100 000 suivants, 240 000 sur les 800 000 restants | 264 000 |
| Retraite du salarié, 7 % | 70 000 |
| Maternité du salarié, 0,3 % | 3 000 |
| Net avant assurance maladie | 663 000 |
| Assurance maladie communautaire, 0,5 % du net | 3 315 |
| Salaire net versé | 659 685 |
| Retraite de l'employeur, 7 % | 70 000 |
| Maternité de l'employeur, 0,3 % | 3 000 |
| Risques professionnels de l'employeur, 2 % | 20 000 |
| Coût total pour l'employeur | 1 093 000 |

Les cotisations de l'employeur ajoutent 9,3 % au salaire brut. En 2026, le même salaire coûtait 8,3 % de plus à l'employeur : le changement de 2027 ajoute donc un point au coût de chaque salarié et retire un point au salaire net.

## Échéances

Le PAYE est déclaré et payé au plus tard le 15 du mois suivant le versement du salaire. Les cotisations RSSB suivent le même cycle mensuel. Les déclarations tardives entraînent des pénalités et des intérêts, et les deux administrations attendent une déclaration chaque mois tant que la société a du personnel.

## Ce qui change pour les employeurs au 1er janvier 2027

- Mettez à jour le taux de retraite à 7 % et 7 % dans votre logiciel avant la paie de janvier.
- Prévenez les salariés que leur net baisse d'un pour cent du brut.
- Revoyez les budgets 2027 : un point de plus sur la masse salariale brute.
- Relisez les contrats qui garantissent un salaire net, car l'employeur supporte alors toute la hausse.

Les sociétés qui ne veulent pas gérer elles-mêmes la paie peuvent l'externaliser, ou recourir au portage salarial si elles n'ont pas encore d'entité rwandaise.
`,
    faqs: [
      { q: "Quel est le taux de cotisation retraite du RSSB en 2027 ?", a: "14 % du salaire brut à partir du 1er janvier 2027, dont 7 % payés par l'employeur et 7 % par le salarié. Il était de 12 % en 2025 et 2026 et doit atteindre 20 % en 2030." },
      { q: "Quelles sont les tranches PAYE au Rwanda ?", a: "0 % sur le salaire mensuel jusqu'à 60 000 RWF, 10 % de 60 001 à 100 000 RWF, 20 % de 100 001 à 200 000 RWF et 30 % sur la part supérieure à 200 000 RWF." },
      { q: "Combien un salarié coûte-t-il à un employeur au Rwanda ?", a: "En 2027, l'employeur paie 9,3 % en plus du salaire brut : 7 % de retraite, 0,3 % de maternité et 2 % de risques professionnels. Un salaire brut de 1 000 000 RWF coûte 1 093 000 RWF." },
      { q: "Quand le PAYE est-il dû au Rwanda ?", a: "Au plus tard le 15 du mois suivant celui du versement du salaire." },
    ],
  },
  "rwanda-investment-certificate-requirements": {
    title: "Certificat d'investissement au Rwanda : conditions, coût et avantages",
    description:
      "Comment obtenir un certificat d'investissement du RDB au Rwanda : les frais de 500 USD, les cinq documents demandés, la question du montant minimum et les incitations qu'il ouvre.",
    category: "Investissement",
    imageAlt: "Kigali Convention Centre, Rwanda",
    service: "Certificat d'investissement et incitations fiscales",
    body: `
Le certificat d'investissement enregistre votre projet auprès du Rwanda Development Board (RDB) comme investissement au sens de la loi rwandaise. Une société peut exercer sans ce certificat. Il est nécessaire pour demander les incitations fiscales prévues par la loi et pour obtenir un permis de séjour investisseur.

## Existe-t-il un investissement minimum ?

Le RDB indique qu'aucun capital minimum n'est exigé des investisseurs qui enregistrent un projet à son guichet unique, qu'ils viennent du Rwanda, de la région ou d'ailleurs. D'anciens guides citent encore 250 000 USD pour les investisseurs étrangers. Ce n'est pas ce que [le RDB publie aujourd'hui](https://rdb.rw/one-stop-centre/).

Ce sont certaines incitations qui ont des seuils. Les plus connues :

| Incitation | Seuil |
| --- | --- |
| Impôt sur les sociétés à 0 % pour un siège international ou un bureau régional | 10 millions USD investis |
| Exonération d'impôt sur les sociétés pendant sept ans au maximum | 50 millions USD investis, dans les secteurs listés |
| Impôt sur les sociétés à 15 % | Investisseurs enregistrés dans des activités prioritaires comme l'exportation, l'énergie, le transport et les TIC |

Le taux normal de l'impôt sur les sociétés est de 28 %.

## Ce que demande le RDB

1. Une lettre de demande adressée au directeur général (CEO) du RDB
2. Un plan d'affaires ou une étude de faisabilité, avec des projections de revenus sur cinq ans
3. Le certificat d'immatriculation de la société
4. La licence du régulateur du secteur, lorsque l'activité en exige une
5. La preuve du paiement des frais d'enregistrement de 500 USD, ou leur équivalent en francs rwandais

Le plan d'affaires porte la demande. Le RDB le lit pour juger si le projet est réel, combien sera investi et quand, combien d'emplois il crée et s'il nécessite une étude d'impact environnemental.

## Ce que le certificat vous apporte

**Des incitations fiscales**, lorsque votre projet en remplit les conditions : les taux préférentiels ci-dessus, un amortissement accéléré de 50 % la première année, l'exonération de l'impôt sur les plus-values et le remboursement de la TVA sous 15 jours.

**Une aide pratique du RDB** : visas et permis de travail, évaluation environnementale, permis fonciers et de construire, raccordements à l'eau et à l'électricité.

**Un permis de séjour investisseur.** La direction de l'immigration demande le certificat d'investissement lorsqu'un investisseur sollicite un permis de séjour. Voir [les permis de travail au Rwanda](/guides/rwanda-work-permit-classes-fees-requirements).

## Combien de temps cela prend

Le RDB ne publie pas de délai de traitement fixe. Le demandeur doit être une société immatriculée, ce qui prend un à deux jours ouvrés. Préparer un plan d'affaires acceptable pour le RDB prend en général une à trois semaines, selon la modélisation financière dont vous disposez déjà. Le RDB peut ensuite poser des questions avant de décider.

## Erreurs fréquentes

- Faire la demande avant l'immatriculation de la société. Le certificat est délivré à une société.
- Supposer que le certificat donne automatiquement droit au taux de 15 %. Chaque incitation a ses conditions et certaines exigent un accord distinct.
- Des projections qui ne correspondent pas au montant indiqué dans la lettre de demande.
- Oublier la licence sectorielle. Si votre activité est réglementée, le RDB veut la licence du régulateur dans le dossier.

## La demande en vaut-elle la peine ?

Pour une petite entreprise de services qui n'a pas droit à un taux préférentiel, les principaux avantages sont le permis investisseur et l'aide pratique du RDB. Pour un exportateur, un industriel, un projet d'énergie ou de TIC, ou un siège régional, l'effet fiscal est important et les 500 USD de frais sont négligeables en comparaison. Un bref examen de votre projet au regard des conditions vous dira dans quel cas vous êtes.
`,
    faqs: [
      { q: "Quel est l'investissement minimum pour un certificat d'investissement au Rwanda ?", a: "Le RDB indique qu'aucun capital minimum n'est exigé pour enregistrer un projet. Des seuils s'appliquent à certaines incitations, comme 10 millions USD pour le taux de 0 % des sièges et 50 millions USD pour l'exonération de sept ans." },
      { q: "Combien coûte un certificat d'investissement au Rwanda ?", a: "Les frais d'enregistrement du RDB sont de 500 USD ou leur équivalent en francs rwandais." },
      { q: "Quels documents le RDB demande-t-il pour un certificat d'investissement ?", a: "Une lettre adressée au CEO du RDB, un plan d'affaires avec des projections sur cinq ans, le certificat d'immatriculation, une licence sectorielle le cas échéant et la preuve du paiement des 500 USD." },
      { q: "Le certificat d'investissement est-il obligatoire au Rwanda ?", a: "Non. Une société immatriculée peut exercer sans lui. Il est nécessaire pour demander des incitations et un permis de séjour investisseur." },
    ],
  },
  "rwanda-tax-calendar-for-companies": {
    title: "Calendrier fiscal des sociétés au Rwanda : toutes les échéances de 2027",
    description:
      "Toutes les échéances fiscales récurrentes d'une société au Rwanda en 2027 : PAYE, TVA, RSSB, retenue à la source, acomptes d'impôt sur les sociétés, déclaration annuelle et patente.",
    category: "Conformité fiscale",
    imageAlt: "Bureaux de la Rwanda Revenue Authority à Kigali",
    service: "Conseil aux entreprises et conformité fiscale",
    body: `
Une société au Rwanda a des échéances fiscales chaque mois, qu'elle ait ou non gagné de l'argent. En manquer une entraîne une pénalité fixe et des intérêts, et une société dont des déclarations manquent ne peut pas obtenir l'attestation de régularité fiscale exigée pour les appels d'offres, le renouvellement des permis et certaines opérations bancaires. Ce calendrier énumère les dates récurrentes de 2027.

## Chaque mois, au plus tard le 15

| Déclaration | Ce qu'elle couvre | Payé à |
| --- | --- | --- |
| PAYE | Impôt retenu sur les salaires versés le mois précédent | RRA |
| Cotisations RSSB | Retraite, maternité et risques professionnels du mois précédent | RSSB |
| TVA | Ventes et achats du mois précédent, pour les sociétés enregistrées à la TVA | RRA |
| Retenue à la source | 15 % retenus sur des paiements tels que dividendes, intérêts, redevances et prestations de services | RRA |

Les petites sociétés peuvent être autorisées à déclarer la TVA et le PAYE chaque trimestre. Vérifiez le régime attribué à votre société lors de son immatriculation.

## En cours d'année : acomptes d'impôt sur les sociétés

L'exercice fiscal est l'année civile. Une société paie l'impôt sur les sociétés par avance en trois acomptes, chacun égal au quart de l'impôt dû pour l'année précédente.

| Acompte | Échéance |
| --- | --- |
| Premier | 30 juin 2027 |
| Deuxième | 30 septembre 2027 |
| Troisième | 31 décembre 2027 |

Une société dans sa première année n'a pas d'impôt antérieur sur lequel calculer des acomptes.

## Une fois par an

| Obligation | Échéance |
| --- | --- |
| Patente de l'année | 31 janvier 2027 |
| Déclaration annuelle d'impôt sur les sociétés pour 2026, avec le solde | 31 mars 2027 |
| États financiers 2026, déposés avec la déclaration annuelle | 31 mars 2027 |

Le taux normal de l'impôt sur les sociétés est de 28 %. Les sociétés dont le chiffre d'affaires dépasse le seuil fixé par la RRA doivent faire certifier leurs états financiers par un comptable agréé.

## Lorsqu'une échéance tombe un week-end

L'échéance est reportée au jour ouvré suivant. La RRA annonce tout changement de date sur [son site](https://www.rra.gov.rw) ; il est utile de le consulter avant une période de congés.

## Déclarations à zéro

Une société sans activité déclare quand même. Une déclaration à zéro est une déclaration ; l'absence de dépôt est un manquement. C'est le piège le plus courant pour les nouvelles sociétés, en général parce que les propriétaires sont à l'étranger et pensent qu'il n'y a rien à déclarer avant le début de l'activité.

## Facturation électronique

Chaque vente doit être facturée au moyen du système de facturation électronique de la RRA, appelé EBM. Une facture émise hors de ce système n'est pas une facture fiscale valable, et votre client ne peut pas déduire la TVA correspondante. La TVA à 18 % est obligatoire dès que le chiffre d'affaires annuel dépasse 20 millions RWF, ou 5 millions RWF sur un trimestre, et facultative en dessous.

## Comment ne rien manquer

- Inscrivez la date mensuelle, le 15, dans l'agenda de la personne qui approuve les paiements.
- Rapprochez les ventes EBM de la déclaration de TVA avant le dépôt.
- Tirez les chiffres RSSB et PAYE de la même paie, afin que les deux administrations voient les mêmes salaires.
- Demandez une attestation de régularité fiscale une fois par an, même si personne ne la réclame. Elle confirme que les données de la RRA concordent avec les vôtres.

Si votre société vient d'être immatriculée, voyez [l'immatriculation d'une société au Rwanda : coût et délais](/guides/company-registration-rwanda-cost-and-timeline) pour ce qui précède la première déclaration, et [la paie au Rwanda en 2027](/guides/rwanda-payroll-2027-paye-rssb-rates) pour les retenues sur salaire.
`,
    faqs: [
      { q: "Quand l'impôt sur les sociétés est-il dû au Rwanda ?", a: "La déclaration annuelle et le solde sont dus au plus tard le 31 mars de l'année suivante. Trois acomptes sont dus au plus tard le 30 juin, le 30 septembre et le 31 décembre." },
      { q: "Quand les déclarations PAYE et TVA sont-elles dues au Rwanda ?", a: "Au plus tard le 15 du mois suivant la période concernée." },
      { q: "Une société sans activité doit-elle déposer des déclarations fiscales au Rwanda ?", a: "Oui. Une société immatriculée doit déposer ses déclarations même lorsque les montants sont nuls." },
      { q: "Quel est le seuil d'enregistrement à la TVA au Rwanda ?", a: "L'enregistrement à la TVA est obligatoire lorsque le chiffre d'affaires dépasse 20 millions RWF par an ou 5 millions RWF sur un trimestre. Le taux est de 18 %." },
    ],
  },
};
