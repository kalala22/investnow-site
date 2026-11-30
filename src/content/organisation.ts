// Données fictives. À remplacer par l'appel à l'API AdonisJS.
// Textes repris des maquettes Main.dc.html, Accueil-mobile.dc.html, En-savoir-plus.dc.html,
// Nos-actions.dc.html et Contact.dc.html. Les emplacements entre crochets restent tels quels.

/** Coordonnées de l'organisation (pied de page de toutes les pages). */
export const coordonnees = {
  nom: "Investnow",
  description:
    "ONG sans but lucratif basée à Kinshasa, au service de l'écosystème entrepreneurial africain.",
  adresse: "Kinshasa, République démocratique du Congo",
  telephone: "[Numéro officiel]",
  email: "[Adresse e-mail officielle]",
  reseauxSociaux: "[Liens des réseaux sociaux]",
  copyright: "© 2026 Investnow",
  actionContact: "Nous écrire",
};

/** Page Contact (Contact.dc.html). Les emplacements diffèrent légèrement du pied de page. */
export const contact = {
  titre: "Contactez-nous.",
  introduction:
    "Une question sur nos activités, nos formations ou nos programmes d'accompagnement ? Une proposition de partenariat ? L'équipe Investnow reste à votre disposition pour vous répondre.",
  coordonnees: [
    { libelle: "Adresse", valeur: "Kinshasa, République démocratique du Congo" },
    { libelle: "Téléphone", valeur: "[Numéro officiel]" },
    { libelle: "Adresse e-mail", valeur: "[Adresse officielle]" },
    { libelle: "Réseaux sociaux", valeur: "[Liens vers les comptes officiels]" },
  ],
  formulaire: {
    titre: "Écrivez-nous",
    nom: "Nom et prénom",
    email: "Adresse e-mail",
    emailExemple: "nom@exemple.com",
    objet: "Objet du message",
    message: "Votre message",
    action: "Envoyer",
  },
};

/** Bloc d'abonnement à la newsletter (accueil, Nos actions, Actualités, article). */
export const newsletter = {
  titre: "Restez informés.",
  texte:
    "Activités, événements, appels à candidatures et nouvelles formations : recevez les actualités d'Investnow par e-mail.",
  libelleChamp: "Votre adresse e-mail",
  exemple: "nom@exemple.com",
  action: "S'abonner",
  note: "Vous recevrez un e-mail de confirmation. Désabonnement possible à tout moment.",
};

/** Accueil (Main.dc.html ; Accueil-mobile.dc.html pour la variante mobile du surtitre). */
export const accueil = {
  hero: {
    surtitre: "ONG · Kinshasa, République démocratique du Congo",
    surtitreMobile: "ONG · Kinshasa, RDC",
    titre: "Investir dans la jeunesse africaine,",
    /** Fin du titre, en couleur d'accent. */
    titreAccent: "maintenant.",
    texte:
      "Investnow accompagne les jeunes, les entrepreneurs et les organisations qui veulent transformer leurs idées en projets concrets : formation, encadrement et accès au financement.",
    actionPrincipale: "Créer un compte",
    actionSecondaire: "Découvrir nos formations",
    photo: "Photo à fournir : jeunes entrepreneurs accompagnés par Investnow",
  },
  mission: {
    surtitre: "Notre mission",
    titre: "De l'idée au projet concret, au bénéfice de votre communauté.",
    texte:
      "Nous croyons au potentiel de la jeunesse africaine. Investnow œuvre pour le développement de l'écosystème entrepreneurial en Afrique, et en République démocratique du Congo en particulier.",
    piliers: [
      {
        titre: "Se former",
        texte:
          "Des formations certifiantes pour développer vos compétences, de la gestion de projet à la finance.",
      },
      {
        titre: "Être accompagné",
        texte:
          "Un encadrement à chaque étape de votre parcours entrepreneurial, pour transformer une idée en projet solide.",
      },
      {
        titre: "Accéder au financement",
        texte:
          "Un accès au financement en équipements et en fonds de roulement pour lancer votre activité.",
      },
    ],
  },
  formations: {
    surtitre: "Nos formations",
    titre: "Des formations certifiantes, adaptées à nos réalités.",
    action: "Voir tout le catalogue",
    note: "Le catalogue est ouvert à tous. Les cours ont lieu en direct, en ligne : créez un compte pour vous inscrire gratuitement à une session.",
  },
  makizar: {
    surtitre: "Programme d'accompagnement",
    titre: "Makizar, la kermesse entrepreneuriale.",
    texte:
      "Un programme qui soutient les porteurs de projets et leur fait rencontrer celles et ceux qui peuvent les financer. Au programme : ateliers pratiques, conférences et networking.",
    action: "Découvrir Makizar",
    /** Résumé en trois étapes (le détail en six étapes est dans makizar.etapes). */
    etapes: [
      { titre: "Candidature", texte: "Présentez votre projet lors de l'appel à candidatures." },
      {
        titre: "Accompagnement",
        texte: "Formation, renforcement des capacités et suivi des porteurs de projets.",
      },
      {
        titre: "Financement",
        texte: "Les projets retenus accèdent à un financement, puis à un suivi de leurs résultats.",
      },
    ],
  },
  actualites: {
    titre: "Dernières actualités",
    action: "Toutes les actualités",
  },
};

/** Page En savoir plus (En-savoir-plus.dc.html). */
export const enSavoirPlus = {
  surtitre: "En savoir plus",
  titre: "Une jeunesse capable de conduire le développement de l'Afrique.",
  introduction:
    "Investnow est une organisation sans but lucratif basée à Kinshasa. Nous investissons dans les talents qui transforment leurs idées en projets concrets.",
  sommaire: ["Qui sommes-nous", "Mission et vision", "Équipe", "Partenaires"],
  photo: "Photo à fournir : l'équipe ou une activité d'Investnow à Kinshasa",
  quiSommesNous: {
    titre: "Qui sommes-nous ?",
    paragraphes: [
      "Investnow place la jeunesse, les entrepreneurs, les ONG et les institutions qui veulent concrétiser leurs projets au cœur du développement entrepreneurial africain.",
      "À travers ses initiatives, elle accompagne les jeunes dans leur parcours entrepreneurial : formation, encadrement, développement des compétences, et accès au financement en équipements et en fonds de roulement.",
      "Basée à Kinshasa, Investnow veut contribuer à former une génération de talents capables de transformer leurs idées en projets concrets et viables.",
    ],
  },
  missionVision: {
    titre: "Mission et vision",
    mission: {
      titre: "Notre mission",
      texte:
        "Contribuer à l'amélioration de l'écosystème entrepreneurial africain en accompagnant ses acteurs dans le développement de leurs compétences, la réalisation de leurs projets et la création de solutions innovantes aux défis de l'Afrique et du reste du monde.",
    },
    vision: {
      titre: "Notre vision",
      texte:
        "Construire une Afrique où chaque jeune, entrepreneur, organisation ou institution dispose des ressources, des connaissances et des opportunités nécessaires pour transformer ses idées en projets concrets, au bénéfice de sa communauté.",
    },
  },
  equipe: {
    titre: "Notre équipe",
    texte: "Les personnes qui travaillent au sein d'Investnow.",
    membres: Array.from({ length: 4 }, () => ({
      photo: "Photographie",
      nom: "[Nom et prénom]",
      fonction: "[Fonction occupée]",
      presentation: "[Brève présentation]",
    })),
  },
  partenaires: {
    titre: "Nos partenaires",
    texte: "Les organisations, entreprises et institutions qui collaborent avec Investnow.",
    liste: Array.from({ length: 4 }, () => ({
      logo: "Logo",
      nom: "[Nom de l'organisation]",
      domaine: "[Domaine d'intervention]",
      nature: "[Nature du partenariat]",
    })),
  },
  appel: {
    titre: "Travaillons ensemble.",
    texte:
      "Une proposition de partenariat ou une question ? L'équipe Investnow reste à votre disposition pour vous répondre.",
    action: "Nous contacter",
  },
};

/** Programme Makizar (Nos-actions.dc.html). */
export const makizar = {
  surtitre: "Programme d'accompagnement",
  titre: "Makizar, la kermesse entrepreneuriale.",
  description:
    "Makizar soutient les participants dans le développement de leurs initiatives entrepreneuriales. Le programme fait émerger des projets innovants et fait se rencontrer celles et ceux qui offrent un soutien et celles et ceux qui en cherchent.",
  programme: ["Ateliers pratiques", "Conférences", "Networking", "Financement de projets"],
  action: "Suivre les appels à candidatures",
  photo: "Photo à fournir : une édition de Makizar",
  etapesTitre: "Les étapes du programme",
  etapes: [
    "Appel à candidatures",
    "Sélection des projets",
    "Formation et renforcement des capacités",
    "Accompagnement des porteurs de projets",
    "Financement",
    "Suivi et évaluation des résultats",
  ],
};

/** Page Nos actions (Nos-actions.dc.html), hors Makizar. */
export const nosActions = {
  titre: "Des idées qui deviennent des projets.",
  introduction: "Les initiatives et les projets réalisés ou accompagnés par Investnow.",
  sommaire: ["Makizar", "Autres programmes", "Réalisations"],
  autresProgrammes: {
    titre: "Nos autres programmes",
    texte: "Les autres initiatives de l'organisation.",
    liste: Array.from({ length: 2 }, () => ({
      nom: "[Nom du programme]",
      details: [
        { libelle: "Objectifs", valeur: "[Objectifs du programme]" },
        { libelle: "Public cible", valeur: "[Public visé]" },
        { libelle: "Activités organisées", valeur: "[Activités]" },
        { libelle: "Résultats attendus", valeur: "[Résultats]" },
      ],
    })),
  },
  realisations: {
    titre: "Nos réalisations",
    texte: "Les résultats concrets du travail d'Investnow.",
    chiffres: [
      { valeur: "[Nombre]", libelle: "projets accompagnés" },
      { valeur: "[Nombre]", libelle: "participants formés" },
      { valeur: "[Nombre]", libelle: "activités et événements organisés" },
    ],
    temoignage: {
      citation: "[Témoignage d'un bénéficiaire]",
      auteur: "[Nom du bénéficiaire, projet accompagné]",
    },
    photos: ["Photo d'activité", "Photo d'activité"],
  },
};
