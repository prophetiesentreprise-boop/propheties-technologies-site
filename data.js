/* =========================================================================
   PROPHETIES TECHNOLOGIES — DONNÉES DU SITE
   Ce fichier contient TOUT le contenu texte du site, en français et anglais.
   -> Modifie-le à la main, OU utilise admin.html pour l'éditer visuellement
      puis télécharger une version mise à jour de ce fichier.
   -> Après modification, remplace simplement ce fichier sur ton hébergement.
   ========================================================================= */

window.SITE_DATA = {

  hero: {
    eyebrow: { fr: "Réseaux · Cybersécurité · Technologie · IA", en: "Networks · Cybersecurity · Technology · AI" },
    title: { fr: "Nous bâtissons l'infrastructure numérique en laquelle vous pouvez avoir confiance.", en: "We build the digital infrastructure you can trust." },
    lead: { fr: "De la prise réseau à l'intelligence artificielle, Propheties Technologies conçoit, installe et sécurise les systèmes qui font tourner votre activité — hôtels, entreprises, institutions et administrations.", en: "From the network cable to artificial intelligence, Propheties Technologies designs, installs and secures the systems that run your business — hotels, companies, institutions and government bodies." },
    cta1: { fr: "Démarrer un projet", en: "Start a project" },
    cta2: { fr: "Voir nos réalisations", en: "See our work" },
    badges: [
      { fr: "Réseaux", en: "Networks" },
      { fr: "Cybersécurité", en: "Cybersecurity" },
      { fr: "Technologie", en: "Technology" },
      { fr: "Intelligence Artificielle", en: "Artificial Intelligence" }
    ]
  },

  services: [
    {
      icon: "◈", accent: "cyan",
      title: { fr: "Réseaux & Installations", en: "Networks & Installations" },
      desc: { fr: "L'infrastructure physique qui fait fonctionner vos espaces — câblage, connectivité et accès, installés avec précision.", en: "The physical infrastructure that powers your spaces — cabling, connectivity and access, installed with precision." },
      bullets: {
        fr: ["Câblage informatique & télévisuel (hôtels, résidences, bureaux)", "Réseaux Wi-Fi et hotspots avec portail captif", "Téléphonie classique et VoIP", "Serrures électroniques & contrôle d'accès RFID"],
        en: ["IT & TV cabling (hotels, homes, offices)", "Wi-Fi networks and hotspots with captive portal", "Landline and VoIP telephony", "Electronic locks & RFID access control"]
      }
    },
    {
      icon: "◆", accent: "magenta",
      title: { fr: "Cybersécurité", en: "Cybersecurity" },
      desc: { fr: "Protéger ce qui compte : vos données, vos systèmes et la continuité de votre activité.", en: "Protecting what matters: your data, your systems and the continuity of your business." },
      bullets: {
        fr: ["Gouvernance et conformité SSI", "Analyse et cartographie des risques", "Plans de résilience et de continuité (PCA/PRA)", "Formation et sensibilisation des équipes"],
        en: ["Governance and information security compliance", "Risk analysis and mapping", "Resilience and continuity plans (BCP/DRP)", "Team training and awareness"]
      }
    },
    {
      icon: "◇", accent: "amber",
      title: { fr: "Technologie & IA", en: "Technology & AI" },
      desc: { fr: "Concevoir des outils numériques modernes, intelligents et taillés pour votre croissance.", en: "Designing modern, intelligent digital tools built for your growth." },
      bullets: {
        fr: ["Conception et développement de sites web", "Applications web, mobiles et métier", "Intégration d'IA et d'automatisation", "Ingénierie logicielle & architecture système"],
        en: ["Website design and development", "Web, mobile and business applications", "AI integration and automation", "Software engineering & system architecture"]
      }
    },
    {
      icon: "✦", accent: "indigo",
      title: { fr: "Solutions sur-mesure", en: "Tailored solutions" },
      desc: { fr: "Chaque structure est différente. Nous concevons des solutions qui s'adaptent à votre réalité, pas l'inverse.", en: "Every organization is different. We design solutions that adapt to your reality, not the other way around." },
      bullets: {
        fr: ["Audit technique et recommandations", "Accompagnement de projet de A à Z", "Support et maintenance", "Veille technologique continue"],
        en: ["Technical audit and recommendations", "End-to-end project support", "Support and maintenance", "Continuous technology watch"]
      }
    }
  ],

  gallery: [
    {
      img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80&auto=format&fit=crop",
      caption: { fr: "Câblage et infrastructure réseau", en: "Cabling and network infrastructure" }
    },
    {
      img: "https://images.unsplash.com/photo-1618588845382-4267677cfc11?w=900&q=80&auto=format&fit=crop",
      caption: { fr: "Sécurité et protection des accès", en: "Security and access protection" }
    },
    {
      img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=80&auto=format&fit=crop",
      caption: { fr: "Développement logiciel & IA", en: "Software development & AI" }
    }
  ],

  process: [
    { title: { fr: "Audit & écoute", en: "Audit & listening" }, desc: { fr: "Nous analysons votre besoin réel, vos contraintes et vos risques avant toute proposition.", en: "We analyze your real needs, constraints and risks before any proposal." } },
    { title: { fr: "Conception", en: "Design" }, desc: { fr: "Nous concevons une solution technique adaptée, documentée et évolutive.", en: "We design a technical solution that is adapted, documented and scalable." } },
    { title: { fr: "Déploiement", en: "Deployment" }, desc: { fr: "Installation, développement et mise en service, avec rigueur et discrétion.", en: "Installation, development and go-live, carried out with rigor and discretion." } },
    { title: { fr: "Suivi & support", en: "Follow-up & support" }, desc: { fr: "Formation des équipes, maintenance et amélioration continue dans la durée.", en: "Team training, maintenance and continuous improvement over time." } }
  ],

  portfolio: [
    { category: "tech", tag: { fr: "Technologie & Web", en: "Technology & Web" }, title: { fr: "ROC Immobilier Services", en: "ROC Immobilier Services" }, desc: { fr: "Conception d'un site web pour accompagner la présence digitale et la génération de leads d'une agence immobilière.", en: "Website design to support the digital presence and lead generation of a real estate agency." } },
    { category: "reseaux", tag: { fr: "Réseaux", en: "Networks" }, title: { fr: "Grand Hôtel Abidjan", en: "Grand Hôtel Abidjan" }, desc: { fr: "Déploiement d'une infrastructure réseau et Wi-Fi complète pour un établissement hôtelier haut de gamme.", en: "Full network and Wi-Fi infrastructure deployment for a high-end hotel." } },
    { category: "reseaux", tag: { fr: "Réseaux", en: "Networks" }, title: { fr: "École administrative nationale", en: "National administrative school" }, desc: { fr: "Installation réseau et hotspot avec portail captif pour une grande école de formation administrative.", en: "Network and hotspot installation with captive portal for a major administrative training school." } },
    { category: "reseaux", tag: { fr: "Réseaux & Sécurité physique", en: "Networks & Physical security" }, title: { fr: "Réseau hôtelier multi-sites", en: "Multi-site hotel network" }, desc: { fr: "Déploiement de serrures électroniques à cartes RFID dans plusieurs établissements hôteliers.", en: "Deployment of RFID card-based electronic locks across several hotel properties." } },
    { category: "tech", tag: { fr: "Technologie & Web · NDA", en: "Technology & Web · NDA" }, title: { fr: "Organismes électoraux — Afrique de l'Ouest", en: "Electoral bodies — West Africa" }, desc: { fr: "Conception de plateformes web pour des administrations sous-régionales chargées de processus électoraux.", en: "Design of web platforms for sub-regional government bodies overseeing electoral processes." } },
    { category: "cyber", tag: { fr: "Cybersécurité & Formation", en: "Cybersecurity & Training" }, title: { fr: "Sociétés de gestion & d'intermédiation", en: "Investment & brokerage firms" }, desc: { fr: "Montage d'une plateforme de formation en cybersécurité pour des sociétés de gestion et d'intermédiation (SGI).", en: "Building a cybersecurity training platform for investment and brokerage firms (SGI)." } }
  ],

  about: {
    title: { fr: "Une équipe ivoirienne, une exigence internationale.", en: "An Ivorian team, an international standard." },
    p1: { fr: "Propheties Technologies est une entreprise basée à Bingerville (Abidjan), née d'une conviction simple : la technologie doit être fiable avant d'être impressionnante.", en: "Propheties Technologies is a company based in Bingerville (Abidjan), built on a simple conviction: technology must be reliable before it is impressive." },
    p2: { fr: "Nous accompagnons hôtels, entreprises, institutions et administrations dans la construction d'infrastructures numériques solides — des câbles jusqu'au cloud, du réseau jusqu'à l'intelligence artificielle.", en: "We support hotels, companies, institutions and government bodies in building solid digital infrastructure — from cables to the cloud, from networks to artificial intelligence." },
    image: "https://images.unsplash.com/photo-1622295023825-6e319464b810?w=900&q=80&auto=format&fit=crop",
    values: [
      { title: { fr: "Fiabilité", en: "Reliability" }, desc: { fr: "Des solutions qui tiennent dans la durée, pas seulement à la livraison.", en: "Solutions that hold up over time, not just at delivery." } },
      { title: { fr: "Confidentialité", en: "Confidentiality" }, desc: { fr: "Vos données et vos infrastructures traitées avec la plus grande discrétion.", en: "Your data and infrastructure handled with the utmost discretion." } },
      { title: { fr: "Rigueur", en: "Rigor" }, desc: { fr: "Chaque installation et chaque ligne de code, pensées pour durer.", en: "Every installation and every line of code, built to last." } },
      { title: { fr: "Réactivité", en: "Responsiveness" }, desc: { fr: "Une équipe présente sur le terrain, disponible quand vous en avez besoin.", en: "A team on the ground, available when you need us." } }
    ]
  },

  contact: {
    email: "prophetiesentreprise@gmail.com",
    phone_display: "+225 07 48 68 66 50",
    whatsapp_link: "https://wa.me/2250748686650",
    address: { fr: "Bingerville, près de la nouvelle gare — Abidjan, Côte d'Ivoire", en: "Bingerville, near the new train station — Abidjan, Côte d'Ivoire" },
    facebook: "https://web.facebook.com/profile.php?id=100070878528118"
  }

};
