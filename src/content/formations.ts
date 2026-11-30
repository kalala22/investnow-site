// Données fictives. À remplacer par l'appel à l'API AdonisJS.
// Textes repris des maquettes design/maquettes/Fiche-*.dc.html et Formations.dc.html.
// Ordre du tableau = ordre du catalogue (Formations.dc.html).

import type { Formation } from "@/lib/types";

const FORMATEUR = "[Nom du formateur]";
const NOTE_ORGANISMES =
  "Les conditions, frais et formats d'examen évoluent : vérifiez-les sur le site de chaque organisme avant de vous inscrire.";
const SEUIL_60 = "Seuil de réussite : 60 %.";

export const formations: Formation[] = [
  {
    disponibilite: "disponible",
    slug: "gestion-des-ressources-humaines",
    titre: "Gestion des ressources humaines",
    niveau: "Débutant à intermédiaire",
    duree: {
      heures: 80,
      semaines: 10,
      parNiveau: false,
      libelle: "80 heures, sur 10 semaines (8 h par semaine)",
      court: "80 h",
    },
    accroche:
      "Gérez le personnel d'une organisation, du recrutement à la paie, dans le respect du droit du travail.",
    resumeCarte:
      "Gérer le personnel d'une organisation, du recrutement à la paie, dans le respect du droit du travail.",
    prepareA: "aPHR / PHR, SHRM-CP, CIPD niveau 3",
    prerequis: "Niveau secondaire (diplôme d'État). Bases en bureautique (Word, Excel).",
    attestation: "Attestation de compétence en gestion des ressources humaines et paie",
    formateur: FORMATEUR,
    objectifs: [
      "Recruter, intégrer et tenir le dossier administratif du personnel.",
      "Construire une gestion des carrières et des compétences (GPEC).",
      "Établir une paie complète avec charges sociales et fiscales.",
      "Appliquer le Code du travail et gérer les relations sociales.",
    ],
    publics: ["Assistants RH", "Gestionnaires du personnel", "Chefs d'entreprise", "Étudiants en gestion"],
    modules: [
      {
        titre: "Fondamentaux de la GRH",
        contenu: "Rôle de la fonction RH, organigramme, fiches de poste, politique RH",
        heures: 8,
      },
      {
        titre: "Recrutement et intégration",
        contenu: "Analyse du besoin, annonce, sélection, entretien, contrat, accueil",
        heures: 10,
      },
      {
        titre: "Administration du personnel",
        contenu: "Dossier du salarié, contrats (CDD, CDI), congés, absences, discipline, fin de contrat",
        heures: 10,
      },
      {
        titre: "Droit du travail",
        contenu: "Code du travail, conventions collectives, inspection du travail, contentieux",
        heures: 10,
      },
      {
        titre: "Gestion des carrières et compétences",
        contenu: "GPEC, évaluation annuelle, plan de formation, mobilité, promotion",
        heures: 10,
      },
      {
        titre: "Paie",
        contenu:
          "Salaire de base, primes, heures supplémentaires, cotisations sociales (CNSS, INPP, ONEM), impôt sur salaire (IPR), bulletin de paie, déclarations",
        heures: 16,
      },
      {
        titre: "Relations sociales et climat",
        contenu: "Délégation syndicale, communication interne, gestion des conflits",
        heures: 6,
      },
      {
        titre: "Outils et tableaux de bord RH",
        contenu: "Excel RH, logiciel de paie, indicateurs (absentéisme, turnover, masse salariale)",
        heures: 6,
      },
      {
        titre: "Projet final",
        contenu: "Cas pratique : dossier RH et paie d'une PME de 20 salariés",
        heures: 4,
      },
    ],
    methodes: ["Exposés", "Études de cas", "Simulations d'entretien", "Travaux pratiques de paie sur Excel"],
    evaluation: [
      { libelle: "Contrôle continu", pourcentage: 30 },
      { libelle: "Examen écrit", pourcentage: 40 },
      { libelle: "Projet final", pourcentage: 30 },
    ],
    seuil: SEUIL_60,
    certificationTitre: "Une attestation en RH et paie, puis l'international.",
    certifications: [
      { organisme: "HRCI", nom: "aPHR puis PHR" },
      { organisme: "SHRM", nom: "SHRM-CP" },
      { organisme: "CIPD", nom: "CIPD niveau 3" },
    ],
    noteCertification: NOTE_ORGANISMES,
  },
  {
    disponibilite: "disponible",
    slug: "gestion-de-projet",
    titre: "Gestion de projet",
    niveau: "Intermédiaire",
    duree: {
      heures: 60,
      semaines: 8,
      parNiveau: false,
      libelle: "60 heures, sur 8 semaines",
      court: "60 h",
    },
    accroche: "Planifiez, pilotez et clôturez un projet dans les délais, le budget et la qualité attendus.",
    resumeCarte: "Planifier, piloter et clôturer un projet dans les délais, le budget et la qualité attendus.",
    prepareA: "CAPM / PMP, PRINCE2 Foundation, PSM I",
    prerequis: "Niveau Bac+2 ou 2 ans d'expérience professionnelle. Excel de base.",
    attestation: "Attestation de chef de projet",
    formateur: FORMATEUR,
    objectifs: [
      "Définir le périmètre, les livrables et les parties prenantes d'un projet.",
      "Élaborer un planning (WBS, Gantt, chemin critique) et un budget.",
      "Identifier et maîtriser les risques.",
      "Piloter une équipe en mode classique et agile (Scrum).",
    ],
    publics: ["Chefs de projet", "Coordinateurs d'ONG", "Responsables techniques", "Entrepreneurs"],
    modules: [
      {
        titre: "Introduction au management de projet",
        contenu: "Cycle de vie, rôles, référentiels (PMBOK, PRINCE2, Agile)",
        heures: 4,
      },
      {
        titre: "Initialisation",
        contenu: "Charte de projet, étude de faisabilité, cadre logique, parties prenantes",
        heures: 6,
      },
      {
        titre: "Planification du contenu et des délais",
        contenu: "WBS, estimation des charges, Gantt, PERT, chemin critique",
        heures: 10,
      },
      {
        titre: "Coûts et budget",
        contenu: "Estimation, budget, suivi des dépenses, valeur acquise",
        heures: 8,
      },
      {
        titre: "Risques et qualité",
        contenu: "Registre des risques, matrice probabilité × impact, plan qualité",
        heures: 6,
      },
      {
        titre: "Pilotage et communication",
        contenu: "Tableaux de bord, réunions, reporting, gestion des changements",
        heures: 6,
      },
      {
        titre: "Leadership et équipe",
        contenu: "Motivation, délégation, négociation, gestion des conflits",
        heures: 6,
      },
      {
        titre: "Méthodes agiles",
        contenu: "Scrum, Kanban, sprints, backlog, rétrospectives",
        heures: 6,
      },
      {
        titre: "Outils numériques",
        contenu: "MS Project, Trello, GanttProject",
        heures: 4,
      },
      {
        titre: "Clôture et projet final",
        contenu: "Bilan, leçons apprises ; présentation d'un plan de projet complet",
        heures: 4,
      },
    ],
    methodes: [
      "Cours interactifs",
      "Ateliers en groupe",
      "Jeux de rôle",
      "Projet fil rouge, du début à la fin de la formation",
    ],
    evaluation: [
      { libelle: "QCM type examen", pourcentage: 40 },
      { libelle: "Projet fil rouge", pourcentage: 40 },
      { libelle: "Participation", pourcentage: 20 },
    ],
    seuil: SEUIL_60,
    certificationTitre: "Une attestation de chef de projet, puis l'international.",
    certifications: [
      {
        organisme: "PMI",
        nom: "CAPM ou PMP",
        precision: "CAPM pour les débutants. PMP avec 3 ans d'expérience en projet.",
      },
      {
        organisme: "PRINCE2",
        nom: "PRINCE2 Foundation",
        precision: "Le premier niveau du référentiel PRINCE2.",
      },
      {
        organisme: "Scrum",
        nom: "PSM I",
        precision: "La certification Scrum, en lien avec le module Méthodes agiles.",
      },
    ],
    noteCertification:
      "Les 35 heures de formation exigées par le PMI peuvent être couvertes si l'organisme est reconnu. " +
      NOTE_ORGANISMES,
  },
  {
    disponibilite: "disponible",
    slug: "achats-et-approvisionnement",
    titre: "Achats et approvisionnement",
    niveau: "Débutant à intermédiaire",
    duree: {
      heures: 80,
      semaines: 10,
      parNiveau: false,
      libelle: "80 heures, sur 10 semaines",
      court: "80 h",
    },
    accroche:
      "Achetez au meilleur rapport qualité-prix, gérez un magasin et ses stocks, et suivez le matériel de l'organisation.",
    resumeCarte:
      "Acheter au meilleur rapport qualité-prix, gérer un magasin et ses stocks, suivre le matériel de l'organisation.",
    prepareA: "CIPS niveau 4, CPIM, CPSM",
    prerequis: "Niveau secondaire. Notions de calcul commercial et d'Excel.",
    attestation: "Attestation de gestionnaire achats et stocks",
    formateur: FORMATEUR,
    objectifs: [
      "Conduire un processus d'achat complet, de l'expression du besoin au paiement.",
      "Sélectionner les fournisseurs, négocier avec eux et les évaluer.",
      "Organiser un magasin et tenir les stocks (entrées, sorties, inventaires).",
      "Gérer le parc matériel et les immobilisations.",
    ],
    publics: ["Acheteurs", "Magasiniers", "Logisticiens", "Gestionnaires de dépôt", "Commerçants"],
    modules: [
      {
        titre: "Fonction achats et supply chain",
        contenu: "Rôle des achats, chaîne logistique, organisation du service",
        heures: 6,
      },
      {
        titre: "Processus d'achat",
        contenu:
          "Expression du besoin, demande d'achat, appel d'offres, bon de commande, réception, facture",
        heures: 10,
      },
      {
        titre: "Sourcing et fournisseurs",
        contenu:
          "Recherche, cahier des charges, comparaison des offres, évaluation et suivi fournisseurs",
        heures: 8,
      },
      {
        titre: "Négociation et contrats",
        contenu: "Techniques de négociation, Incoterms, clauses contractuelles, litiges",
        heures: 8,
      },
      {
        titre: "Gestion de magasin",
        contenu:
          "Aménagement, codification des articles, étiquetage, sécurité, réception et expédition",
        heures: 8,
      },
      {
        titre: "Gestion des stocks",
        contenu:
          "Fiches de stock, méthodes FIFO / CMUP, stock de sécurité, point de commande, quantité économique (Wilson), méthode ABC",
        heures: 14,
      },
      {
        titre: "Inventaires",
        contenu: "Inventaire tournant et annuel, écarts, régularisation",
        heures: 6,
      },
      {
        titre: "Gestion du matériel",
        contenu:
          "Registre des immobilisations, affectation, maintenance, amortissement, mise au rebut",
        heures: 8,
      },
      {
        titre: "Outils et indicateurs",
        contenu: "Excel stocks, logiciel de gestion, KPI (rotation, ruptures, délais fournisseurs)",
        heures: 6,
      },
      {
        titre: "Projet final",
        contenu: "Audit du circuit achats-stock d'un dépôt réel et plan d'amélioration",
        heures: 6,
      },
    ],
    methodes: [
      "Cours",
      "Exercices de calcul de stock",
      "Simulation de négociation",
      "Visite de dépôt ou d'entrepôt",
    ],
    evaluation: [
      { libelle: "Exercices pratiques", pourcentage: 30 },
      { libelle: "Examen écrit", pourcentage: 40 },
      { libelle: "Projet final", pourcentage: 30 },
    ],
    seuil: SEUIL_60,
    certificationTitre: "Une attestation de gestionnaire achats et stocks, puis l'international.",
    certifications: [
      { organisme: "CIPS", nom: "CIPS niveau 4", precision: "Diploma in Procurement and Supply." },
      { organisme: "ASCM (ex-APICS)", nom: "CPIM" },
      { organisme: "ISM", nom: "CPSM" },
    ],
    noteCertification: NOTE_ORGANISMES,
  },
  {
    disponibilite: "disponible",
    slug: "qhse",
    titre: "QHSE",
    niveau: "Intermédiaire",
    domaines: "Qualité, hygiène, santé, sécurité, environnement",
    duree: {
      heures: 80,
      semaines: 10,
      parNiveau: false,
      libelle: "80 heures, sur 10 semaines",
      court: "80 h",
    },
    accroche:
      "Mettez en place, animez et auditez un système de management intégré : qualité, santé-sécurité et environnement.",
    resumeCarte:
      "Mettre en place, animer et auditer un système de management intégré : qualité, hygiène, santé-sécurité et environnement.",
    prepareA: "ISO 9001 / 14001 / 45001 Lead Auditor, NEBOSH IGC",
    prerequis: "Niveau Bac+2 ou expérience en production, chantier ou logistique.",
    attestation: "Attestation d'animateur QHSE",
    formateur: FORMATEUR,
    objectifs: [
      "Comprendre et appliquer les normes ISO 9001, ISO 45001 et ISO 14001.",
      "Évaluer les risques professionnels et rédiger le document d'évaluation.",
      "Appliquer les règles d'hygiène sur le lieu de travail.",
      "Conduire un audit interne et suivre les actions correctives.",
    ],
    publics: [
      "Responsables et animateurs QHSE",
      "Superviseurs de chantier",
      "Chefs d'atelier",
      "Responsables de sites industriels ou miniers",
    ],
    modules: [
      {
        titre: "Fondamentaux QHSE",
        contenu:
          "Enjeux, réglementation, structure HLS commune aux normes ISO, roue de Deming (PDCA)",
        heures: 6,
      },
      {
        titre: "Management de la qualité, ISO 9001",
        contenu: "Approche processus, satisfaction client, documentation, non-conformités",
        heures: 12,
      },
      {
        titre: "Hygiène",
        contenu:
          "Hygiène des locaux et du personnel, sanitaires, hygiène alimentaire (bases HACCP / ISO 22000)",
        heures: 6,
      },
      {
        titre: "Santé et sécurité au travail, ISO 45001",
        contenu:
          "Identification des dangers, évaluation des risques, EPI, permis de travail, consignation",
        heures: 14,
      },
      {
        titre: "Environnement, ISO 14001",
        contenu: "Aspects et impacts environnementaux, gestion des déchets, conformité légale",
        heures: 10,
      },
      {
        titre: "Urgences et premiers secours",
        contenu: "Plan d'urgence, incendie, évacuation, gestes de premiers secours",
        heures: 6,
      },
      {
        titre: "Accidents et incidents",
        contenu:
          "Déclaration, analyse des causes (arbre des causes, 5 pourquoi), statistiques (taux de fréquence et de gravité)",
        heures: 8,
      },
      {
        titre: "Audit interne, ISO 19011",
        contenu: "Préparation, conduite, rapport d'audit, suivi des actions",
        heures: 12,
      },
      {
        titre: "Projet final",
        contenu: "Diagnostic QHSE d'un site et plan d'action",
        heures: 6,
      },
    ],
    methodes: [
      "Cours",
      "Études de cas",
      "Visites de terrain",
      "Exercices de simulation d'urgence",
      "Audit à blanc",
    ],
    evaluation: [
      { libelle: "Examen écrit", pourcentage: 40 },
      { libelle: "Audit pratique", pourcentage: 30 },
      { libelle: "Projet final", pourcentage: 30 },
    ],
    seuil: SEUIL_60,
    certificationTitre: "Une attestation d'animateur QHSE, puis l'international.",
    certifications: [
      {
        organisme: "ISO",
        nom: "Lead Auditor ISO 9001 / 14001 / 45001",
        precision: "Cours certifiés IRCA ou Exemplar Global.",
      },
      { organisme: "NEBOSH", nom: "NEBOSH IGC", precision: "International General Certificate." },
    ],
    noteCertification: NOTE_ORGANISMES,
  },
  {
    disponibilite: "disponible",
    slug: "langues",
    titre: "Langues",
    titreCarte: "Langues : anglais, français, espagnol",
    niveau: "A1 à C1 (CECRL)",
    niveauCarte: "A1 à C1",
    domaines: "Anglais · Français · Espagnol",
    duree: {
      heures: 120,
      semaines: 12,
      parNiveau: true,
      libelle: "120 heures par niveau, sur 12 semaines (10 h par semaine)",
      court: "120 h par niveau",
    },
    accroche:
      "Progressez d'un niveau du cadre européen (CECRL) par session, à l'oral comme à l'écrit, avec un accent sur la langue professionnelle.",
    resumeCarte:
      "Progresser d'un niveau du cadre européen (CECRL) par session, à l'oral comme à l'écrit, avec un accent sur la langue professionnelle.",
    prepareA: "TOEIC, IELTS, DELF / DALF, TCF, DELE, SIELE",
    prerequis: "Test de positionnement à l'entrée, pour déterminer le niveau de départ.",
    attestation: "Validation du niveau atteint",
    formateur: FORMATEUR,
    objectifs: [
      "Comprendre et produire des messages oraux et écrits adaptés au niveau visé.",
      "Communiquer en situation professionnelle : réunion, téléphone, e-mail, présentation.",
      "Maîtriser la grammaire et le vocabulaire du niveau.",
      "Se préparer au format de l'examen international choisi.",
    ],
    publics: [
      "Professionnels",
      "Étudiants",
      "Candidats à un emploi à l'étranger",
      "Candidats à des études à l'étranger",
    ],
    niveauxCecrl: [
      {
        code: "A1",
        nom: "Découverte",
        description: "Se présenter, poser des questions simples, comprendre des phrases courantes",
      },
      {
        code: "A2",
        nom: "Survie",
        description: "Parler de son travail et de son environnement, échanges simples du quotidien",
      },
      {
        code: "B1",
        nom: "Seuil",
        description: "Raconter, donner son avis, se débrouiller en voyage et au travail",
      },
      {
        code: "B2",
        nom: "Avancé",
        description: "Argumenter, suivre une réunion, rédiger un rapport clair",
      },
      {
        code: "C1",
        nom: "Autonome",
        description: "S'exprimer couramment sur des sujets complexes, négocier, présenter",
      },
    ],
    modules: [
      {
        titre: "Compréhension orale",
        contenu: "Écoutes audio et vidéo, prise de notes",
        heures: 24,
      },
      {
        titre: "Expression orale",
        contenu: "Dialogues, jeux de rôle, exposés, prononciation",
        heures: 30,
      },
      {
        titre: "Compréhension écrite",
        contenu: "Articles, documents professionnels, contrats simples",
        heures: 18,
      },
      {
        titre: "Expression écrite",
        contenu: "E-mails, lettres, comptes rendus, rapports",
        heures: 18,
      },
      {
        titre: "Grammaire et vocabulaire",
        contenu: "Structures du niveau, lexique professionnel (commerce, administration, technique)",
        heures: 18,
      },
      {
        titre: "Préparation à l'examen",
        contenu: "Tests blancs au format de la certification visée",
        heures: 12,
      },
    ],
    methodes: [
      "Approche communicative et actionnelle",
      "Travail en binôme",
      "Laboratoire de langue",
      "Applications d'apprentissage",
      "Clubs de conversation",
    ],
    evaluation: [
      { libelle: "Test d'entrée" },
      { libelle: "Évaluation à mi-parcours" },
      { libelle: "Test final sur les 4 compétences : écouter, parler, lire, écrire" },
    ],
    seuil: "Validation du niveau à 60 %.",
    certificationTitre: "Une validation de niveau, puis un examen international.",
    certifications: [
      {
        organisme: "Anglais",
        nom: "TOEIC, IELTS, Cambridge English",
        precision: "ETS, British Council / IDP, Cambridge.",
      },
      {
        organisme: "Français",
        nom: "DELF, DALF, TCF",
        precision: "France Éducation international, via l'Institut français.",
      },
      { organisme: "Espagnol", nom: "DELE, SIELE", precision: "Instituto Cervantes." },
    ],
    noteCertification: NOTE_ORGANISMES,
  },
  {
    disponibilite: "disponible",
    slug: "finance",
    titre: "Finance",
    niveau: "Débutant à intermédiaire",
    domaines: "Finances personnelles, investissement, développement financier",
    duree: {
      heures: 60,
      semaines: 8,
      parNiveau: false,
      libelle: "60 heures, sur 8 semaines",
      court: "60 h",
    },
    accroche:
      "Gérez vos finances personnelles, analysez un investissement et pilotez la croissance financière d'une activité.",
    resumeCarte:
      "Gérer ses finances personnelles, analyser un investissement et piloter la croissance financière d'une activité.",
    prepareA: "FMVA, orientation CFA niveau I, CFP",
    prerequis: "Niveau secondaire. Calculs de base (pourcentages). Excel recommandé.",
    attestation: "Attestation en gestion financière et investissement",
    formateur: FORMATEUR,
    objectifs: [
      "Établir un budget personnel, constituer une épargne et maîtriser l'endettement.",
      "Lire et analyser des états financiers (bilan, compte de résultat, trésorerie) selon le SYSCOHADA.",
      "Évaluer la rentabilité d'un projet d'investissement (VAN, TRI, délai de récupération).",
      "Construire un plan de financement et de développement d'une entreprise.",
    ],
    publics: [
      "Entrepreneurs",
      "Commerçants",
      "Cadres",
      "Membres de coopératives et d'associations d'épargne",
      "Étudiants",
    ],
    modules: [
      {
        titre: "Finances personnelles",
        contenu:
          "Budget, suivi des dépenses, fonds d'urgence, épargne, gestion des dettes, séparation caisse personnelle / caisse de l'entreprise",
        heures: 8,
      },
      {
        titre: "Mathématiques financières",
        contenu:
          "Intérêts simples et composés, actualisation, inflation, taux de change (CDF / USD)",
        heures: 6,
      },
      {
        titre: "Comptabilité et états financiers",
        contenu:
          "Bases du SYSCOHADA, bilan, compte de résultat, tableau des flux de trésorerie",
        heures: 8,
      },
      {
        titre: "Analyse financière",
        contenu:
          "Ratios de rentabilité, de liquidité et d'endettement, seuil de rentabilité, BFR",
        heures: 8,
      },
      {
        titre: "Gestion de trésorerie",
        contenu:
          "Plan de trésorerie, délais clients et fournisseurs, gestion du cash au quotidien",
        heures: 6,
      },
      {
        titre: "Investissement",
        contenu:
          "Choix d'investissement (VAN, TRI), actifs financiers (actions, obligations, dépôts à terme), immobilier, notion de risque et de diversification",
        heures: 10,
      },
      {
        titre: "Financement et développement",
        contenu:
          "Crédit bancaire, microfinance, tontines (likelemba), capital-investissement, subventions ; business plan financier",
        heures: 8,
      },
      {
        titre: "Projet final",
        contenu: "Plan financier sur 3 ans d'une activité réelle ou d'un projet personnel",
        heures: 6,
      },
    ],
    methodes: [
      "Cours",
      "Exercices sur Excel",
      "Études de cas d'entreprises locales",
      "Simulations de portefeuille",
    ],
    evaluation: [
      { libelle: "Exercices", pourcentage: 30 },
      { libelle: "Examen écrit", pourcentage: 40 },
      { libelle: "Projet final", pourcentage: 30 },
    ],
    seuil: SEUIL_60,
    certificationTitre: "Une attestation en gestion financière, puis l'international.",
    certifications: [
      {
        organisme: "Corporate Finance Institute",
        nom: "FMVA",
        precision: "Modélisation financière, en ligne.",
      },
      { organisme: "CFA Institute", nom: "CFA niveau I", precision: "Une orientation vers le niveau I." },
      {
        organisme: "CFP",
        nom: "CFP",
        precision: "Pour les profils qui visent la gestion de patrimoine.",
      },
    ],
    noteCertification:
      "Cette formation transmet des connaissances ; elle ne remplace pas le conseil d'un professionnel agréé pour une décision d'investissement précise. " +
      NOTE_ORGANISMES,
  },
  {
    disponibilite: "bientot",
    slug: "developpement-personnel-d-un-leader",
    titre: "Développement personnel d'un leader",
    statut: "Bientôt disponible",
    mention: "Fiche de formation en préparation",
  },
];

/** Formations mises en avant sur l'accueil, dans l'ordre de Main.dc.html. */
export const slugsFormationsAccueil = ["gestion-de-projet", "gestion-des-ressources-humaines", "finance"];

/** Textes de la page catalogue (Formations.dc.html) et blocs communs des fiches. */
export const catalogue = {
  surtitre: "Nos formations",
  titre: "Des compétences pour entreprendre.",
  introduction:
    "Des formations certifiantes pour renforcer vos capacités dans les domaines liés à l'entrepreneuriat, à l'innovation et au développement personnel.",
  chiffres: [
    { valeur: "6", libelle: "parcours certifiants" },
    { valeur: "60 à 120 h", libelle: "par parcours, sur 8 à 12 semaines" },
    { valeur: "60 %", libelle: "seuil de réussite pour l'attestation" },
  ],
  titreListe: "Le catalogue",
  libellePrepareA: "Prépare à",
  libelleVoirFiche: "Voir la fiche",
  etapes: {
    titre: "Suivre une formation, en trois étapes.",
    liste: [
      {
        titre: "Choisissez une formation",
        texte: "Le catalogue et les fiches sont ouverts à tous, sans compte.",
      },
      {
        titre: "Créez votre compte",
        texte: "Nom, e-mail et mot de passe, puis confirmation par un lien reçu par e-mail.",
      },
      {
        titre: "Rejoignez une session",
        texte:
          "Inscrivez-vous gratuitement à une session. Vous recevez le lien Google Meet ou Zoom par e-mail et dans Mon espace.",
      },
    ],
  },
  certification: {
    surtitre: "Certification",
    titre: "Une attestation, et une porte vers l'international.",
    texte:
      "Chaque parcours délivre une attestation de fin de formation. Si vous le souhaitez, il vous prépare aussi à une certification internationale, passée auprès de l'organisme officiel.",
    note: "Les conditions, frais et formats d'examen de ces organismes évoluent : vérifiez-les sur leur site avant de vous inscrire.",
    action: "Créer un compte",
  },
};

/** Textes communs à toutes les fiches de formation (Fiche-*.dc.html). */
export const ficheCommune = {
  badge: "Formation certifiante",
  actionInscription: "S'inscrire à une session",
  noteInscription: "Inscription gratuite. Un compte est nécessaire pour s'inscrire à une session.",
  libelles: {
    duree: "Durée",
    prerequis: "Prérequis",
    formateur: "Formateur",
    attestation: "À la clé",
  },
  sessions: {
    surtitre: "Prochaines sessions",
    titre: "En direct, en ligne.",
    texte:
      "Les cours ont lieu sur Google Meet ou Zoom. L'inscription est gratuite : choisissez une session, vous recevez le lien de connexion par e-mail et dans Mon espace.",
    inscriptionsOuvertes: "Inscriptions ouvertes",
    action: "S'inscrire",
    /** Suivi d'un lien « actualités » vers la page Actualités, puis d'un point. */
    annonce: "Les nouvelles sessions sont annoncées dans les",
    lienAnnonce: "actualités",
  },
  objectifsTitre: "Ce que vous saurez faire.",
  publicsTitre: "Pour qui",
  niveauxCecrl: {
    surtitre: "Cadre européen (CECRL)",
    titre: "Cinq niveaux.",
  },
  programme: {
    titre: "Le programme.",
    texte:
      "Les cours ont lieu en direct, en ligne. Le lien Google Meet ou Zoom est réservé aux membres inscrits à une session.",
    actionCompte: "Créer un compte",
    actionConnexion: "Se connecter",
  },
  methodesTitre: "Méthodes pédagogiques",
  evaluationTitre: "Évaluation",
  certification: {
    surtitre: "Certification",
    texte:
      "La formation vous prépare, si vous le souhaitez, à une certification internationale passée auprès de l'organisme officiel.",
    action: "Voir les sessions",
  },
};
