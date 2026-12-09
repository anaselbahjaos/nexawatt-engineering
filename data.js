window.ATLAS_CONFIG = {
  // Optionnel : URL Webhook n8n / Make / Formspree si vous voulez connecter un vrai flux
  N8N_WEBHOOK_URL: "",
  WHATSAPP_NUMBER: "212636409870"
};

window.ATLAS_DATA = {
  poles: [
    {
      id: "solar",
      num: "01",
      icon: "bi-sun-fill",
      title: "Énergie Solaire Photovoltaïque",
      desc: "Centrales toitures industrielles, ombrières de parking et pompage solaire haute capacité en autoconsommation.",
      tags: ["20 à 500 kWc", "ROI 3–4 ans", "Monitoring Live"],
      image: "images/project-1.jpg"
    },
    {
      id: "electricity",
      num: "02",
      icon: "bi-lightning-charge-fill",
      title: "Électricité Industrielle BT/MT",
      desc: "Conception d'armoires TGBT, compensation d'énergie réactive, inverseurs de source et relamping LED normé.",
      tags: ["Normes NM", "TGBT 1600A", "Zéro arrêt"],
      image: "images/project-2.jpg"
    },
    {
      id: "maintenance",
      num: "03",
      icon: "bi-shield-check",
      title: "Maintenance & Support IT",
      desc: "Contrats SLA préventifs, thermographie infrarouge des tableaux et maintenance complète du parc informatique.",
      tags: ["Astreinte < 24h", "Thermographie", "Helpdesk IT"],
      image: "images/project-3.jpg"
    },
    {
      id: "network",
      num: "04",
      icon: "bi-router-fill",
      title: "Réseaux Fibre & Sécurité IP",
      desc: "Câblage structuré Cat6A/Fibre optique, Wi-Fi Pro maillé, vidéosurveillance IP HD et contrôle d'accès biométrique.",
      tags: ["Fibre Optique", "Caméras IP 4MP", "Baies 24U"],
      image: "images/project-6.jpg"
    }
  ],

  projects: [
    {
      id: 1,
      category: "solar",
      categoryLabel: "Énergie Solaire",
      title: "Centrale Solaire 180 kWc — Usine Agroalimentaire",
      client: "AgroMeknès Industries",
      location: "Meknès",
      impact: "-42% Facture ONEE",
      budget: "1 450 000 DH",
      image: "images/project-1.jpg",
      shortDesc: "Autoconsommation directe sur toiture industrielle avec monitoring en temps réel.",
      fullDesc: "Étude complète de productible, pose de 330 panneaux monocristallins 550W sur charpente métallique, 2 onduleurs triphasés et mise en conformité AC/DC sans aucune coupure de la ligne de production.",
      specs: "330 Panneaux 550Wc • 2 Onduleurs 90kW • Supervision Cloud 24/7"
    },
    {
      id: 2,
      category: "electricity",
      categoryLabel: "Électricité",
      title: "Armoire TGBT 1250A & Relamping LED — Entrepôt",
      client: "LogiNord Plateforme",
      location: "Tanger Med",
      impact: "-35% Éclairage • 0 Panne",
      budget: "280 000 DH",
      image: "images/project-2.jpg",
      shortDesc: "Tableau général basse tension avec compensation réactive et luminaires High-Bay.",
      fullDesc: "Conception et câblage en atelier d'une armoire TGBT 1250A, batterie de condensateurs automatique (Cos Phi 0.98) et installation de 95 projecteurs LED intelligents à détection.",
      specs: "Appareillage Schneider • Compensation 150 kVAR • 95 Projecteurs LED"
    },
    {
      id: 3,
      category: "maintenance",
      categoryLabel: "Maintenance & IT",
      title: "Contrat SLA Énergie & Réseau — Hôtel 4★",
      client: "Atlas Resort & Spa",
      location: "Marrakech",
      impact: "99,9% Disponibilité",
      budget: "4 200 DH / mois",
      image: "images/project-3.jpg",
      shortDesc: "Maintenance préventive électrique, Wi-Fi Pro 65 chambres et audit thermique.",
      fullDesc: "Reprise complète de l'infrastructure électrique et informatique de l'établissement : thermographie trimestrielle des tableaux, 40 bornes Wi-Fi 6 managées et astreinte technique 7j/7.",
      specs: "Thermographie FLIR • Wi-Fi 6 UniFi • Astreinte garantie < 12h"
    },
    {
      id: 4,
      category: "solar",
      categoryLabel: "Énergie Solaire",
      title: "Station de Pompage Solaire 45 kWc",
      client: "Coopérative Souss Primeurs",
      location: "Agadir",
      impact: "100% Sans Gasoil",
      budget: "390 000 DH",
      image: "images/project-4.jpg",
      shortDesc: "Alimentation photovoltaïque autonome pour forage agricole haute profondeur.",
      fullDesc: "Structures galvanisées ancrées au sol résistant aux vents, variateur de fréquence solaire 45 kW et automatisation du remplissage de deux bassins d'irrigation.",
      specs: "45 kWc Sol • Variateur Solaire 45kW • Protection Parafoudre DC/AC"
    },
    {
      id: 5,
      category: "electricity",
      categoryLabel: "Électricité",
      title: "Inverseur Automatique & ASI — Clinique Privée",
      client: "Clinique Al Amal",
      location: "Casablanca",
      impact: "Secours < 10 ms",
      budget: "195 000 DH",
      image: "images/project-5.jpg",
      shortDesc: "Continuité électrique absolue pour blocs opératoires et imagerie médicale.",
      fullDesc: "Séparation sélective des départs critiques, installation d'un inverseur normal/secours motorisé couplé au groupe électrogène et onduleurs On-Line double conversion 40 kVA.",
      specs: "Inverseur Socomec • ASI On-Line 40 kVA • Câblage ignifugé CR1"
    },
    {
      id: 6,
      category: "network",
      categoryLabel: "Réseaux & Sécurité",
      title: "Fibre Optique & 32 Caméras IP — Site Industriel",
      client: "TexMaroc Manufacturing",
      location: "Kénitra / Rabat",
      impact: "Débit 10 Gbps • 24/7",
      budget: "160 000 DH",
      image: "images/project-6.jpg",
      shortDesc: "Liaison fibre inter-hangars, vidéosurveillance IA et contrôle d'accès biométrique.",
      fullDesc: "Tirage et soudure de fibre optique multimode sur 3 bâtiments, déploiement de 32 caméras IP nocturnes 4MP sur NVR redondant et gestion centralisée des présences.",
      specs: "Fibre 12 Brins • Switchs Cisco PoE+ • 32 Caméras IP 4MP"
    }
  ],

  maintenancePacks: [
    {
      name: "Essentiel PME",
      monthly: 1900,
      desc: "Bureaux, cabinets médicaux et commerces (< 25 postes).",
      featured: false,
      features: [
        "1 visite préventive trimestrielle",
        "Contrôle tableaux électriques & terre",
        "Support informatique à distance illimité",
        "Intervention dépannage sous 48h",
        "Rapport numérique après chaque visite"
      ]
    },
    {
      name: "Business Pro SLA",
      monthly: 4200,
      desc: "PME industrielles, hôtels, cliniques et entrepôts.",
      featured: true,
      features: [
        "1 visite préventive mensuelle complète",
        "Thermographie infrarouge semestrielle",
        "Maintenance parc IT, réseau & caméras IP",
        "Intervention d'urgence garantie < 24h",
        "Suivi rendement centrale solaire inclus"
      ]
    },
    {
      name: "Industrie 24/7",
      monthly: null,
      desc: "Usines critiques et parcs multi-sites au Maroc.",
      featured: false,
      features: [
        "Astreinte technique dédiée 24h/24 et 7j/7",
        "Optimisation facteur de puissance (Cos Phi)",
        "Maintenance TGBT, groupes & centrales MW",
        "Stock tampon de pièces critiques dédié",
        "Audit annuel complet & DOE mis à jour"
      ]
    }
  ],

  articles: [
    {
      id: 1,
      category: "Solaire & ROI",
      readTime: "4 min",
      date: "Décembre 2026",
      author: "Pôle Énergie Nexawatt",
      image: "images/article-1.jpg",
      title: "Autoconsommation Solaire B2B au Maroc : Comment atteindre un ROI en moins de 4 ans ?",
      excerpt: "Analyse concrète des économies réalisables sur les tranches tarifaires ONEE et erreurs à éviter lors du dimensionnement d'une centrale industrielle.",
      content: [
        "<strong>1. Commencer par une lecture précise de la courbe de charge.</strong> Pour une entreprise marocaine, la rentabilité d'une centrale solaire dépend surtout de sa capacité à alimenter la consommation réelle pendant les heures d'ensoleillement. Une facture annuelle ne suffit pas : il faut analyser les puissances appelées, les demi-heures de pointe, les arrêts, les horaires de production et les variations saisonnières.",
        "Dans les hôtels, ateliers, entrepôts frigorifiques et unités agroalimentaires, une partie significative de l'électricité est consommée avant la fermeture du site. L'objectif n'est pas seulement d'installer le plus grand nombre possible de panneaux. Il faut rechercher le meilleur équilibre entre énergie produite, consommation instantanée et capacité du réseau.",
        "<strong>2. Dimensionner l'autoconsommation avant le surplus.</strong> Plus une centrale est dimensionnée pour produire exactement pendant les périodes actives du site, plus le taux d'autoconsommation est élevé. Surdimensionner au-delà des besoins diurnes peut réduire l'intérêt économique si la reprise ou la vente du surplus n'est pas prévue contractuellement.",
        "Une étude professionnelle prend en compte la surface disponible, l'orientation, les ombrages, les structures existantes, les contraintes de toiture, les pertes des câbles et la qualité des onduleurs. Elle vérifie aussi la compatibilité avec les protections BT, le TGBT et les contrats avec les gestionnaires d'énergie.",
        "<strong>3. Prévoir la sécurité, le raccordement et le zéro-injection.</strong> Selon la configuration du site, les systèmes de limitation d'injection peuvent empêcher toute exportation non autorisée vers le réseau. Cette fonction protège le projet lorsqu'une faible consommation intervient soudainement ou lors d'une journée d'arrêt de production.",
        "Les éléments de protection doivent être documentés dans une chaîne homogène : disjoncteurs DC et AC, parafoudres, sectionnement, mise à la terre, suivi des courants de fuite et conformité des transformateurs. Un dossier technique complet facilite l'exploitation, l'assurance et les contrôles.",
        "<strong>4. Maintenir la performance grâce au monitoring.</strong> Un encrassement, une ombre, un défaut de string ou une ventilation insuffisante peuvent réduire la production sans arrêt brutal du système. La supervision transforme les données de production en alertes exploitables pour l'équipe de maintenance.",
        "Pour les PME, le suivi doit rester simple : production quotidienne, rendement par onduleur, comparaison avec la météo et historique des alarmes. Le reporting mensuel permet de vérifier que les économies réelles correspondent au modèle économique du projet.",
        "<strong>Conclusion.</strong> Une centrale solaire B2B rentable au Maroc repose sur trois piliers : une courbe de charge fiable, une conception conforme aux contraintes du site et un plan de maintenance durable. Avant tout investissement, demandez une analyse technique incluant le coût global, les économies garanties ou estimées, la durée de retour et les scénarios de dégradation."
      ]
    },
    {
      id: 2,
      category: "Électricité & Normes",
      readTime: "5 min",
      date: "Novembre 2026",
      author: "Ingénierie BT/MT",
      image: "images/article-2.jpg",
      title: "Thermographie Infrarouge des Armoires TGBT : Éviter les Incendies et Arrêts de Production",
      excerpt: "Pourquoi un simple contrôle visuel ne suffit plus et comment la caméra thermique détecte les points chauds invisibles avant la panne.",
      content: [
        "<strong>1. Pourquoi les anomalies thermiques passent-elles souvent inaperçues ?</strong> Dans un TGBT chargé, une connexion peut être chaude tout en conservant son aspect normal. L'échauffement peut résulter d'un serrage insuffisant, d'un contact oxydé, d'un câble mal aligné, d'une phase déséquilibrée ou d'une surcharge prolongée.",
        "Un contrôle visuel ne révèle pas ces phénomènes internes. À température ambiante, une armoire peut sembler parfaitement sûre, tandis qu'elle atteint des niveaux dangereux dès que les machines démarrent. La caméra infrarouge permet justement d'observer le tableau en fonctionnement.",
        "<strong>2. La mesure thermique doit être réalisée dans des conditions représentatives.</strong> Pour obtenir un diagnostic fiable, l'installation doit être chargée suffisamment longtemps. L'ingénieur compare les départs identiques, les températures relatives et l'évolution des points chauds.",
        "Une différence importante entre deux phases, une borne anormalement chaude ou une température qui augmente avec le temps constituent des signaux d'alerte. Les anomalies sont classées selon leur criticité afin de distinguer l'urgence d'une simple surveillance.",
        "<strong>3. Une inspection ne remplace pas le retraitement des causes.</strong> La thermographie localise le défaut, mais elle ne doit pas être utilisée seule. Après mise hors tension et mesures de sécurité, les connexions sont resserrées selon les couples prescrits, les éléments défectueux sont remplacés et les charges sont vérifiées.",
        "Il est également nécessaire de contrôler la ventilation de l'armoire, l'humidité, la propreté, les ruptures d'isolation, les jeux mécaniques et la qualité des câbles. Ces vérifications évitent qu'une anomalie isolée masque une dégradation plus générale.",
        "<strong>4. Comment intégrer l'audit au calendrier de maintenance ?</strong> Les installations critiques gagnent à réaliser une thermographie annuelle, complétée avant les périodes de forte charge ou après toute modification importante. Le rapport doit comporter les photos, les températures, les emplacements exacts, les recommandations et les photos de correction.",
        "Conserver des mesures répétables permet de comparer les résultats d'une année à l'autre. Cette approche préventive réduit les arrêts imprévus, améliore la sécurité des équipes et facilite les échanges avec les assureurs.",
        "<strong>Conclusion.</strong> La thermographie transforme un TGBT invisible en données vérifiables. Elle permet d'agir avant qu'un point chaud ne devienne une panne coûteuse ou un départ de feu."
      ]
    },
    {
      id: 3,
      category: "IA & Automatisation",
      readTime: "3 min",
      date: "Novembre 2026",
      author: "Anas EL BAHJA — Solutions Digitales",
      image: "images/article-3.jpg",
      title: "Digitaliser la Maintenance B2B grâce à n8n, Firebase et l'Intelligence Artificielle",
      excerpt: "Comment les entreprises techniques gagnent 10 heures par semaine en automatisant les demandes de devis, alertes de maintenance et rapports clients.",
      content: [
        "<strong>1. La maintenance B2B ne peut pas être entièrement dépendante de saisies manuelles.</strong> Une demande arrive par téléphone, WhatsApp, formulaire ou e-mail. Sans outil centralisé, les informations sont dispersées, les relances sont oubliées et le technicien intervient parfois avec un contexte incomplet.",
        "La digitalisation commence par une source unique de vérité : chaque demande possède une référence, un client, un site, un niveau d'urgence, une équipe responsable et un état d'avancement. Cette organisation devient la base de la planification.",
        "<strong>2. n8n peut relier les applications déjà utilisées.</strong> Lorsqu'un formulaire est envoyé, un workflow peut créer automatiquement un dossier, notifier la bonne personne, vérifier les champs obligatoires, qualifier le besoin et générer un accusé de réception.",
        "Le même processus peut publier une alerte sur WhatsApp, envoyer un résumé à l'ingénieur ou créer une tâche dans un outil interne. Chaque étape est enregistrée afin que personne ne perde le suivi du dossier.",
        "<strong>3. Firebase apporte une donnée accessible en temps réel.</strong> Les demandes, interventions, documents, historiques et photos peuvent être centralisés dans une base structurée. Les utilisateurs autorisés consultent les informations depuis une interface web ou mobile.",
        "Pour un contrat SLA, cette approche permet de mesurer rapidement les temps de réponse, les retards, les causes de panne et la fréquence des interventions. Les tableaux de bord peuvent être adaptés à chaque responsable.",
        "<strong>4. L'intelligence artificielle peut accélérer, sans remplacer le jugement humain.</strong> Elle peut reformuler une demande confuse, extraire les informations utiles, proposer une catégorie de service ou rédiger un premier compte-rendu. L'agent doit toutefois soumettre les décisions sensibles à une validation.",
        "Une bonne automatisation reste transparente : elle explique la source des données, conserve les messages reçus et permet à un technicien de corriger toute information générée automatiquement.",
        "<strong>5. Mesurer le gain réel.</strong> Avant déploiement, définissez les indicateurs utiles : durée de traitement, nombre d'appels évités, demandes perdues, délais d'intervention et satisfaction client. Comparez ensuite les résultats avant et après l'automatisation.",
        "<strong>Conclusion.</strong> L'objectif n'est pas d'ajouter un outil complexe. Il s'agit de construire un flux simple, fiable et visible, qui aide les équipes techniques à intervenir plus vite tout en conservant un service humain."
      ]
    },
    {
      id: 4,
      category: "Électricité & Normes",
      readTime: "4 min",
      date: "Octobre 2026",
      author: "Pôle Énergie Nexawatt",
      image: "images/article-4.jpg",
      title: "Éliminer les Pénalités d'Énergie Réactive (Cos Phi) sur Votre Facture Industrielle",
      excerpt: "Comprendre les batteries de condensateurs automatiques et réduire immédiatement jusqu'à 10% de pénalités sur vos factures moyenne tension.",
      content: [
        "<strong>1. Comprendre l'énergie réactive.</strong> Les moteurs, compresseurs, transformateurs et alimentations peuvent créer une partie de courant nécessaire au fonctionnement magnétique sans fournir directement du travail utile. Cette consommation apparaît dans le facteur de puissance ou cos φ.",
        "Lorsque le cos φ reste sous le seuil requis par le contrat, l'installation peut subir des pénalités. Plus les charges sont inductives ou fortement sollicitées, plus la correction devient importante.",
        "<strong>2. Commencer par mesurer.</strong> Une analyse de 7 à 30 jours permet d'observer les variations du facteur de puissance selon les horaires, les démarrages moteurs, les cycles frigorifiques et les périodes de faible charge.",
        "Les mesures doivent distinguer le cos φ global des valeurs liées à certaines machines. Elles doivent aussi vérifier la présence d'harmoniques, les déséquilibres de phases et les pics de courant. Ces informations évitent de dimensionner une batterie inutilement ou de créer des résonances.",
        "<strong>3. Choisir une technologie adaptée.</strong> Les batteries automatiques utilisent des gradins condensateurs pilotés selon la charge. Elles doivent être configurées avec des contacteurs ou des selfs appropriés et protégées contre les surchauffes.",
        "Si le réseau comporte un taux élevé d'harmoniques, une batterie standard peut être inefficace voire endommagée. Une solution filtrée ou une analyse harmonique peut être nécessaire.",
        "<strong>4. Installer au bon emplacement.</strong> La compensation centralisée corrige généralement l'ensemble du tableau principal. Une compensation partielle peut être préférée près d'un moteur de forte puissance ou d'une charge répétitive.",
        "Le dimensionnement doit rester compatible avec le courant disponible, les protections, le mode de démarrage des machines et les recommandations du fournisseur d'énergie. Une mise en service doit inclure une vérification des régimes basse et forte charge.",
        "<strong>5. Calculer le retour sur investissement.</strong> Comparez les pénalités actuelles avec le coût des équipements, la maintenance, les pertes internes et la durée de vie prévue. Beaucoup de sites industriels amortissent la correction lorsque les pénalités et pertes de capacité sont significatives.",
        "<strong>Conclusion.</strong> La compensation du cos φ est un projet rentable lorsqu'elle est basée sur des mesures réelles, un dimensionnement harmonique adapté et une supervision régulière. Le suivi de la facture permet ensuite de confirmer les économies obtenues."
      ]
    }
  ]
};
