import { useState,useRef } from "react";
import CandidateFullForm from "./CandidateFullForm";
import { api } from "../../api/CandidatService";
import MatchList from "../MatchList";
import OfferDetailModal from "./OfferDetailModal";

const getId = (obj) =>
  obj?.id || obj?._id || obj?._id?.$oid || obj?._id?.toString?.() || "";

const toDisplay = (row) => {
  const off = row?.offre || row; 
  return {
    id: getId(off) || getId(row),
    title: off.titre || off.title || "Offre",
    company: off.entreprise || off.company || "(Entreprise)",
    location: off.lieu || off.location || off.ville || "—",
    score: typeof row?.score === "number" ? row.score : undefined,
    raw: off, 
  };
};

export default function CandidateImportPage() {
  const offersJson = [
  {
    
      "_id": "68aad89da517b82777d29b57",
      "titre": "GRAPHIC DESIGNER ANGLOPHONE",
      "entreprise": "NUKLEAR",
      "contrat": "Contrat CDI",
      "description": [
        "",
        " Concevoir des supports visuels créatifs, cohérents avec l’identité de l’entreprise et destinés à différents canaux de communication, en particulier numériques et print. ",
        " Travailler en étroite collaboration…"
      ],
      "date_limite": "Date limite non trouvée",
      "avantages_entreprise": "Entreprise de Service Numérique",
      "mission": [
        "- Concevoir des supports visuels créatifs, cohérents avec l’identité de l’entreprise et destinés à différents canaux de communication, en particulier numériques et print.",
        "- Travailler en étroite collaboration avec l’équipe marketing, communication et/ou commerciale.",
        "Responsabilités :",
        "- Maîtrise parfaite de la langue anglaise (oral et écrit)",
        "- Créer des présentations professionnelles sur PowerPoint pour des propositions commerciales, rapports, formations, etc.",
        "- Concevoir des visuels pour le web et le print (affiches, brochures, publications réseaux sociaux, bannières, etc.).",
        "- Participer à la création de chartes graphiques et à leur application sur tous les supports.",
        "- Adapter les visuels à différents formats et canaux (digitaux, impression, réseaux sociaux, etc.).",
        "- Garantir la qualité visuelle et la cohérence graphique des supports produits.",
        "- Respecter les délais de production fixés."
      ],
      "profil": [
        "-Maîtrise de PowerPoint (design de slides professionnels, animations, intégration de contenus variés).",
        "- Excellente connaissance de la suite Adobe et une bonne connaissance en utilisation d’intelligence artificielle :",
        "* Photoshop (retouche, montage photo)",
        "* Illustrator (illustration, vectoriel)",
        "* InDesign (mise en page, brochures, catalogues)",
        "(Facultatif) After Effects, Premiere Pro pour des projets animés/vidéo",
        "Chagpt, Ai de génération d’image, etc.",
        "- Bonne culture graphique et veille des tendances design.",
        "- Capacité à décliner un concept graphique sur différents supports.",
        "Qualités personnelles :",
        "Créativité, rigueur et souci du détail.",
        "Bonne gestion du temps et respect des délais.",
        "Esprit d'équipe et capacité à recevoir les retours.",
        "Sens de l’organisation et autonomie."
      ],
      "reference": "",
      "lien_offre": "https://www.portaljob-madagascar.com/emploi/view/nuklear15-graphic-designer-anglophone169070",
      "lien_description": "https://www.portaljob-madagascar.com/emploi/view/nuklear15-graphic-designer-anglophone169070",
      "contenu": "Titre: GRAPHIC DESIGNER ANGLOPHONE, Entreprise: NUKLEAR, Contrat: Contrat CDI, Date limite: Date limite non trouvée, Avantages: Entreprise de Service Numérique, Description: . Concevoir des supports visuels créatifs, cohérents avec l’identité de l’entreprise et destinés à différents canaux de communication, en particulier numériques et print. . Travailler en étroite collaboration…, Mission: - Concevoir des supports visuels créatifs, cohérents avec l’identité de l’entreprise et destinés à différents canaux de communication, en particulier numériques et print..- Travailler en étroite collaboration avec l’équipe marketing, communication et/ou commerciale..Responsabilités :.- Maîtrise parfaite de la langue anglaise (oral et écrit).- Créer des présentations professionnelles sur PowerPoint pour des propositions commerciales, rapports, formations, etc..- Concevoir des visuels pour le web et le print (affiches, brochures, publications réseaux sociaux, bannières, etc.)..- Participer à la création de chartes graphiques et à leur application sur tous les supports..- Adapter les visuels à différents formats et canaux (digitaux, impression, réseaux sociaux, etc.)..- Garantir la qualité visuelle et la cohérence graphique des supports produits..- Respecter les délais de production fixés., Profil: -Maîtrise de PowerPoint (design de slides professionnels, animations, intégration de contenus variés)..- Excellente connaissance de la suite Adobe et une bonne connaissance en utilisation d’intelligence artificielle :.* Photoshop (retouche, montage photo).* Illustrator (illustration, vectoriel).* InDesign (mise en page, brochures, catalogues).(Facultatif) After Effects, Premiere Pro pour des projets animés/vidéo.Chagpt, Ai de génération d’image, etc..- Bonne culture graphique et veille des tendances design..- Capacité à décliner un concept graphique sur différents supports..Qualités personnelles :.Créativité, rigueur et souci du détail..Bonne gestion du temps et respect des délais..Esprit d'équipe et capacité à recevoir les retours..Sens de l’organisation et autonomie., Lien offre: https://www.portaljob-madagascar.com/emploi/view/nuklear15-graphic-designer-anglophone169070, Lien description: https://www.portaljob-madagascar.com/emploi/view/nuklear15-graphic-designer-anglophone169070"
    ,
    "score": 0.6155853271484375
  },
  {
    
      "_id": "68aad89da517b82777d29e08",
      "titre": "GRAPHISTE & DESIGNER TEXTILE-réf:REC 2025/GRAPHISTE DESIGNER TEXTILE",
      "entreprise": "ARENA BUSINESS CENTER",
      "contrat": "Contrat CDI",
      "description": [
        "Vous êtes créatif, polyvalent, et passionné par la création visuelle et le design textile ? Nous recherchons pour notre client dans le domaine du textile un(e) Graphiste & Designer Textile pour les…"
      ],
      "date_limite": "Date limite non trouvée",
      "avantages_entreprise": "ARENA BUSINESS CENTER propose des services d’accompagnement destinés aux entrepreneurs, startups, TPE et PME.",
      "mission": [
        "Vous êtes créatif, polyvalent, et passionné par la création visuelle et le design textile ? Nous recherchons pour notre client dans le domaine du textile un(e) Graphiste & Designer Textile pour les projets textiles.",
        "- Concevoir des motifs, logos, illustrations et éléments graphiques destinés à être imprimés, brodés ou floqués",
        "- Adapter les créations graphiques en fonction des supports textiles",
        "Décliner les visuels selon les collections",
        "- Collaborer activement au développement de collections textile, de la phase de recherche jusqu’à la validation des prototypes.",
        "- Préparer les fichiers techniques nécessaires à la production et assurer leur conformité.",
        "- Travailler en étroite collaboration avec l’équipe de production pour assurer la cohérence entre design, faisabilité technique et esthétique finale.",
        "- Créer des visuels attractifs pour les réseaux sociaux, en lien avec les produits textiles et les valeurs de la marque.",
        "- Réaliser le montage de vidéos courtes et dynamiques (Réels, stories, teasers, etc.) pour animer les pages digitales",
        "- Assurer une veille active sur les tendances mode, textile, et communication visuelle pour nourrir l’inspiration de l’équipe."
      ],
      "profil": [
        "- Diplômé(e) en graphisme, design, arts visuels, communication visuelle, multimédia, ou toute autre formation similaire;",
        "- Expériences confirmées de 02 ans au minimum en graphisme.",
        "- Bon niveau en dessin ou conception textile (manuelle ou numérique), une expérience dans le domaine du textile est un grand atout.",
        "- Maîtrise des logiciels : Adobe Creative Suite (Photoshop, Illustrator, Première Pro, After Effects, etc.)",
        "- Créativité et sens artistique pour proposer des concepts visuels percutants;",
        "- Capacité à gérer plusieurs projets simultanément dans un environnement dynamique avec respect des délais;",
        "- Capacité à dialoguer avec des clients et des techniciens.",
        "- Poste en local à temps plein du lundi au vendredi de 8h à 17h."
      ],
      "reference": "REC 2025/GRAPHISTE DESIGNER TEXTILE",
      "lien_offre": "https://www.portaljob-madagascar.com/emploi/view/arena-business-center-graphiste-designer-textile-ref-rec-2025-graphiste-designer-textile166707",
      "lien_description": "https://www.portaljob-madagascar.com/emploi/view/arena-business-center-graphiste-designer-textile-ref-rec-2025-graphiste-designer-textile166707",
      "contenu": "Titre: GRAPHISTE & DESIGNER TEXTILE-réf:REC 2025/GRAPHISTE DESIGNER TEXTILE, Entreprise: ARENA BUSINESS CENTER, Contrat: Contrat CDI, Date limite: Date limite non trouvée, Avantages: ARENA BUSINESS CENTER propose des services d’accompagnement destinés aux entrepreneurs, startups, TPE et PME., Description: Vous êtes créatif, polyvalent, et passionné par la création visuelle et le design textile ? Nous recherchons pour notre client dans le domaine du textile un(e) Graphiste & Designer Textile pour les…, Mission: Vous êtes créatif, polyvalent, et passionné par la création visuelle et le design textile ? Nous recherchons pour notre client dans le domaine du textile un(e) Graphiste & Designer Textile pour les projets textiles..- Concevoir des motifs, logos, illustrations et éléments graphiques destinés à être imprimés, brodés ou floqués.- Adapter les créations graphiques en fonction des supports textiles.Décliner les visuels selon les collections.- Collaborer activement au développement de collections textile, de la phase de recherche jusqu’à la validation des prototypes..- Préparer les fichiers techniques nécessaires à la production et assurer leur conformité..- Travailler en étroite collaboration avec l’équipe de production pour assurer la cohérence entre design, faisabilité technique et esthétique finale..- Créer des visuels attractifs pour les réseaux sociaux, en lien avec les produits textiles et les valeurs de la marque..- Réaliser le montage de vidéos courtes et dynamiques (Réels, stories, teasers, etc.) pour animer les pages digitales.- Assurer une veille active sur les tendances mode, textile, et communication visuelle pour nourrir l’inspiration de l’équipe., Profil: - Diplômé(e) en graphisme, design, arts visuels, communication visuelle, multimédia, ou toute autre formation similaire;.- Expériences confirmées de 02 ans au minimum en graphisme..- Bon niveau en dessin ou conception textile (manuelle ou numérique), une expérience dans le domaine du textile est un grand atout..- Maîtrise des logiciels : Adobe Creative Suite (Photoshop, Illustrator, Première Pro, After Effects, etc.).- Créativité et sens artistique pour proposer des concepts visuels percutants;.- Capacité à gérer plusieurs projets simultanément dans un environnement dynamique avec respect des délais;.- Capacité à dialoguer avec des clients et des techniciens..- Poste en local à temps plein du lundi au vendredi de 8h à 17h., Référence: REC 2025/GRAPHISTE DESIGNER TEXTILE, Lien offre: https://www.portaljob-madagascar.com/emploi/view/arena-business-center-graphiste-designer-textile-ref-rec-2025-graphiste-designer-textile166707, Lien description: https://www.portaljob-madagascar.com/emploi/view/arena-business-center-graphiste-designer-textile-ref-rec-2025-graphiste-designer-textile166707"
    ,
    "score": 0.6046144962310791
  },
  {
    
      "_id": "68aad8a2a517b82777d2abc3",
      "titre": "Graphiste UI/UX-réf:Graphiste UI-UX/0824",
      "entreprise": "Human Talent Consulting",
      "contrat": "Contrat En local - à temps plein",
      "description": [
        "Réaliser des conception graphique pour le web et mobile : designs visuels pour sites web, applications mobiles et autres plateformes numériques. Développer des supports marketing numériques : bannières,…"
      ],
      "date_limite": "Date limite non trouvée",
      "avantages_entreprise": "Un groupe textile haut de gamme",
      "mission": [
        "Réaliser des conception graphique pour le web et mobile : designs visuels pour sites web, applications mobiles et autres plateformes numériques.",
        "Développer des supports marketing numériques : bannières, infographies et des publications sur les réseaux sociaux.",
        "Produire des vidéos et animations publicitaires et corporate.",
        "Garantir la gestion de l'identité visuelle à travers toutes les créations visuelles.",
        "Réaliser la mise en page et design éditorial : template pour documents internes et externes, rapports, des brochures et des présentations.",
        "Assurer la préparation de supports pour impression",
        "Maintenir la veille et l’innovation dans le domaine du design et création"
      ],
      "profil": [
        "Titulaire d’un bacc + 3 en multimédia, Arts graphic, design, génie logiciel ou équivalent",
        "3 années d’expérience en tant que graphiste, avec un portfolio démontrant des compétences en design graphique, vidéo et animation.",
        "Excellente maîtrise de la suite Adobe Creative pour la création graphique : Photoshop, Illustrator, InDesign.",
        "Excellente maîtrise de Adobe Premiere Pro et After Effects pour la production vidéo et les animations.",
        "Compétences en matière de conception visuelle, y compris la disposition, la typographie et la théorie des couleurs.",
        "Créativité, sens de l'esthétique et attention aux détails.",
        "Très bonne capacité d’adaptation et de collaboration",
        "Excellentes compétences en communication et relationnelle"
      ],
      "reference": "Graphiste UI-UX/0824",
      "lien_offre": "https://www.portaljob-madagascar.com/emploi/view/human-talent-consulting-graphiste-ui-ux147610",
      "lien_description": "https://www.portaljob-madagascar.com/emploi/view/human-talent-consulting-graphiste-ui-ux147610",
      "contenu": "Titre: Graphiste UI/UX-réf:Graphiste UI-UX/0824, Entreprise: Human Talent Consulting, Contrat: Contrat En local - à temps plein, Date limite: Date limite non trouvée, Avantages: Un groupe textile haut de gamme, Description: Réaliser des conception graphique pour le web et mobile : designs visuels pour sites web, applications mobiles et autres plateformes numériques. Développer des supports marketing numériques : bannières,…, Mission: Réaliser des conception graphique pour le web et mobile : designs visuels pour sites web, applications mobiles et autres plateformes numériques..Développer des supports marketing numériques : bannières, infographies et des publications sur les réseaux sociaux..Produire des vidéos et animations publicitaires et corporate..Garantir la gestion de l'identité visuelle à travers toutes les créations visuelles..Réaliser la mise en page et design éditorial : template pour documents internes et externes, rapports, des brochures et des présentations..Assurer la préparation de supports pour impression.Maintenir la veille et l’innovation dans le domaine du design et création, Profil: Titulaire d’un bacc + 3 en multimédia, Arts graphic, design, génie logiciel ou équivalent.3 années d’expérience en tant que graphiste, avec un portfolio démontrant des compétences en design graphique, vidéo et animation..Excellente maîtrise de la suite Adobe Creative pour la création graphique : Photoshop, Illustrator, InDesign..Excellente maîtrise de Adobe Premiere Pro et After Effects pour la production vidéo et les animations..Compétences en matière de conception visuelle, y compris la disposition, la typographie et la théorie des couleurs..Créativité, sens de l'esthétique et attention aux détails..Très bonne capacité d’adaptation et de collaboration.Excellentes compétences en communication et relationnelle, Référence: Graphiste UI-UX/0824, Lien offre: https://www.portaljob-madagascar.com/emploi/view/human-talent-consulting-graphiste-ui-ux147610, Lien description: https://www.portaljob-madagascar.com/emploi/view/human-talent-consulting-graphiste-ui-ux147610"
    ,
    "score": 0.5914651155471802
  },
  {
    
      "_id": "68aad8a1a517b82777d2a86a",
      "titre": "UN GRAPHISTE - TOAMASINA",
      "entreprise": "Print-impression",
      "contrat": "Contrat CDI",
      "description": [
        "Entreprise spécialisée dans l'impression, le graphisme et la création de site web cherche : UN GRAPHISTES CONFIRMÉ ",
        " TOAMASINA MISSIONS * Réalisation d’identité visuelle * Création et montage des…"
      ],
      "date_limite": "Date limite non trouvée",
      "avantages_entreprise": "Entreprise spécialisée dans l'impression",
      "mission": [
        "Entreprise spécialisée dans l'impression, le graphisme et la création de site web cherche : UN GRAPHISTES CONFIRMÉ - TOAMASINA",
        "MISSIONS",
        "* Réalisation d’identité visuelle",
        "* Création et montage des maquettes et outils de communication (brochure, plaquette, présentation, étiquette etc)",
        "* Suivi des supports jusqu’à la livraison",
        "* Vérification des fichiers avant envoi en fabrication"
      ],
      "profil": [
        "* Formation supérieure en arts graphiques",
        "* Expérience de 3 ans dans le domaine de l’édition",
        "* Bonne maîtrise de la chaîne graphique et Adobe",
        "* Connaissance des procédés et contraintes d'impression",
        "* Bonne maîtrise des logiciels Illustrator / Photoshop",
        "* Créatif(ve), curieux(se) et fort(e) de proposition",
        "* Personne très positif, autonome et ambitieux"
      ],
      "reference": "Graphiste",
      "lien_offre": "https://www.portaljob-madagascar.com/emploi/view/print-impression71-un-graphiste-toamasina151675",
      "lien_description": "https://www.portaljob-madagascar.com/emploi/view/print-impression71-un-graphiste-toamasina151675",
      "contenu": "Titre: UN GRAPHISTE - TOAMASINA, Entreprise: Print-impression, Contrat: Contrat CDI, Date limite: Date limite non trouvée, Avantages: Entreprise spécialisée dans l'impression, Description: Entreprise spécialisée dans l'impression, le graphisme et la création de site web cherche : UN GRAPHISTES CONFIRMÉ . TOAMASINA MISSIONS * Réalisation d’identité visuelle * Création et montage des…, Mission: Entreprise spécialisée dans l'impression, le graphisme et la création de site web cherche : UN GRAPHISTES CONFIRMÉ - TOAMASINA.MISSIONS.* Réalisation d’identité visuelle.* Création et montage des maquettes et outils de communication (brochure, plaquette, présentation, étiquette etc).* Suivi des supports jusqu’à la livraison.* Vérification des fichiers avant envoi en fabrication, Profil: * Formation supérieure en arts graphiques.* Expérience de 3 ans dans le domaine de l’édition.* Bonne maîtrise de la chaîne graphique et Adobe.* Connaissance des procédés et contraintes d'impression.* Bonne maîtrise des logiciels Illustrator / Photoshop.* Créatif(ve), curieux(se) et fort(e) de proposition.* Personne très positif, autonome et ambitieux, Référence: Graphiste, Lien offre: https://www.portaljob-madagascar.com/emploi/view/print-impression71-un-graphiste-toamasina151675, Lien description: https://www.portaljob-madagascar.com/emploi/view/print-impression71-un-graphiste-toamasina151675"
    ,
    "score": 0.5875387191772461
  },
  {
    
      "_id": "68aad899a517b82777d29621",
      "titre": "Community Manager (spécialisé.e Beauté Afro)",
      "entreprise": "Prestataire de service",
      "contrat": "Contrat Free-lance",
      "description": [
        "",
        " Développer et animer nos réseaux sociaux (Instagram, Facebook, TikTok, YouTube, etc.) autour des thématiques beauté, soins, cheveux afro, culture afro",
        "caribéenne. ",
        " Élaborer une stratégie éditoriale…"
      ],
      "date_limite": "Date limite non trouvée",
      "avantages_entreprise": "Prestataire de service",
      "mission": [
        "- Développer et animer nos réseaux sociaux (Instagram, Facebook, TikTok, YouTube, etc.) autour des thématiques beauté, soins, cheveux afro, culture afro-caribéenne.",
        "- Élaborer une stratégie éditoriale adaptée à notre audience cible (planning, thématiques, formats).",
        "- Créer, publier et programmer des contenus engageants : visuels, textes, reels, stories, carrousels, lives.",
        "- Interagir quotidiennement avec notre communauté : réponses aux messages, commentaires, modération, relances.",
        "- Collaborer avec des influenceurs afro, ambassadrices, clientes pour du contenu UGC ou des partenariats.",
        "- Assurer une veille concurrentielle et détecter les tendances du secteur beauté / afro / digital.",
        "- Suivre les indicateurs de performance (engagement, croissance, communauté, trafic généré, etc.) et faire des reportings réguliers.",
        "- Proposer des actions pour augmenter la notoriété, l’engagement, la fidélisation et les ventes (jeux concours, hashtags, campagnes, challenges...)."
      ],
      "profil": [
        "- Formation en communication digitale, marketing, médias sociaux ou équivalent.",
        "- Expérience prouvée en community management, idéalement dans le secteur beauté / cosmétique / lifestyle afro.",
        "- Bonne maîtrise des outils : Canva, Meta Business Suite, Later, Hootsuite, TikTok, CapCut, etc.",
        "- Bonne culture des réseaux sociaux et de l’univers de la beauté afro (marques, codes, langages, préoccupations).",
        "- Excellentes capacités rédactionnelles, créativité et aisance relationnelle.",
        "- Sens esthétique et capacité à produire des contenus attractifs.",
        "- Autonomie, rigueur, sens de l’organisation et proactivité.",
        "Les plus appréciés :",
        "- Avoir déjà géré une communauté afro (blog, page, compte perso ou pro).",
        "- Compétences en montage vidéo, photo, graphisme.",
        "- Intérêt pour les sujets autour de l’identité, empowerment, inclusion, culture afrodescendante."
      ],
      "reference": "",
      "lien_offre": "https://www.portaljob-madagascar.com/emploi/view/presta-good-community-manager-specialise-e-beaute-afro172650",
      "lien_description": "https://www.portaljob-madagascar.com/emploi/view/presta-good-community-manager-specialise-e-beaute-afro172650",
      "contenu": "Titre: Community Manager (spécialisé.e Beauté Afro), Entreprise: Prestataire de service, Contrat: Contrat Free-lance, Date limite: Date limite non trouvée, Avantages: Prestataire de service, Description: . Développer et animer nos réseaux sociaux (Instagram, Facebook, TikTok, YouTube, etc.) autour des thématiques beauté, soins, cheveux afro, culture afro.caribéenne. . Élaborer une stratégie éditoriale…, Mission: - Développer et animer nos réseaux sociaux (Instagram, Facebook, TikTok, YouTube, etc.) autour des thématiques beauté, soins, cheveux afro, culture afro-caribéenne..- Élaborer une stratégie éditoriale adaptée à notre audience cible (planning, thématiques, formats)..- Créer, publier et programmer des contenus engageants : visuels, textes, reels, stories, carrousels, lives..- Interagir quotidiennement avec notre communauté : réponses aux messages, commentaires, modération, relances..- Collaborer avec des influenceurs afro, ambassadrices, clientes pour du contenu UGC ou des partenariats..- Assurer une veille concurrentielle et détecter les tendances du secteur beauté / afro / digital..- Suivre les indicateurs de performance (engagement, croissance, communauté, trafic généré, etc.) et faire des reportings réguliers..- Proposer des actions pour augmenter la notoriété, l’engagement, la fidélisation et les ventes (jeux concours, hashtags, campagnes, challenges...)., Profil: - Formation en communication digitale, marketing, médias sociaux ou équivalent..- Expérience prouvée en community management, idéalement dans le secteur beauté / cosmétique / lifestyle afro..- Bonne maîtrise des outils : Canva, Meta Business Suite, Later, Hootsuite, TikTok, CapCut, etc..- Bonne culture des réseaux sociaux et de l’univers de la beauté afro (marques, codes, langages, préoccupations)..- Excellentes capacités rédactionnelles, créativité et aisance relationnelle..- Sens esthétique et capacité à produire des contenus attractifs..- Autonomie, rigueur, sens de l’organisation et proactivité..Les plus appréciés :.- Avoir déjà géré une communauté afro (blog, page, compte perso ou pro)..- Compétences en montage vidéo, photo, graphisme..- Intérêt pour les sujets autour de l’identité, empowerment, inclusion, culture afrodescendante., Lien offre: https://www.portaljob-madagascar.com/emploi/view/presta-good-community-manager-specialise-e-beaute-afro172650, Lien description: https://www.portaljob-madagascar.com/emploi/view/presta-good-community-manager-specialise-e-beaute-afro172650"
    ,
    "score": 0.5846529603004456
  }
  ];

  const [defaults, setDefaults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [offers, setOffers] = useState([]);
  const [rawOffers, setRawOffers] = useState(null); 
  const [selectedOffer, setSelectedOffer] = useState(null);

  const handleFile = async (file) => {
    setErr("");
    setLoading(true);
    setOffers([]); setRawOffers(null); setSelectedOffer(null);
    try {
      const textRes = await api.extractText(file);
      const structured = await api.extractStructured({
        filename: textRes.filename || file.name,
        mime: textRes.mime || file.type || "application/pdf",
        size_bytes: textRes.size_bytes ?? file.size,
        text: textRes.text || "",
        char_count: textRes.char_count ?? (textRes.text ? textRes.text.length : 0),
        sha256: textRes.sha256 || "",
      });
      setDefaults(structured);
    } catch (e) {
      console.error(e);
      const text = e?.message;
      let message = "";
        if (text.includes('"detail"')) {
          try {
            const parsed = JSON.parse(text);
            message = parsed.detail || message;
          } catch {
            const match = text.match(/"detail":"([^"]+)"/);
            if (match) message = match[1];
          }
        } else if (text) {
          message = text;
        }
        setErr(message || "Échec de l'extraction / structuration");
      } finally {
        setLoading(false);
      }
    };

  const handleUseSample = async () => {
    setErr("");
    setLoading(true);
    setOffers([]); setRawOffers(null); setSelectedOffer(null);
    try {
      const sampleBody = {
        filename: "11848 - Tendry Andriamilamina.pdf",
        mime: "application/pdf",
        size_bytes: 749772,
        text: "…(ton texte d'exemple)…",
        char_count: 1533,
        sha256: "4df366f447f6d4518eca653520675b5582a9933fa36c45fa048a8681abe3a901",
      };
      const structured = await api.extractStructured(sampleBody);
      setDefaults(structured);
    } catch (e) {
      console.error(e);
      setErr(e?.message || "Échec (exemple) de structuration");
    } finally {
      setLoading(false);
    }
  };

  const abortRef = useRef(null);

  const begin = (reason) => {
    abortRef.current?.abort(reason);
    abortRef.current = new AbortController();
    return abortRef.current.signal;
  };

  const handleSubmit = async (payload) => {
    setErr("");
    setLoading(true);
    setOffers([]); setRawOffers(null); setSelectedOffer(null);

    const signal = begin('submit');

    try {
      const created = await api.createCandidate(payload, { signal });
      const id = getId(created);
      if (!id) throw new Error("ID candidat introuvable dans la réponse.");

      // const matches = await api.matchByCv(id, { top: 20, signal });
      // const list = (Array.isArray(matches) ? matches : []).map(toDisplay);
      setOffers(offersJson.map(o => toDisplay({ offre: o, score: o.score })));
      setRawOffers(offersJson); 
      console.log(offersJson)
    } catch (e) {
      if (e.name !== 'AbortError') setErr(e.message || "Échec lors de la création/matching");
    } finally {
      setLoading(false);
    }
  };

  const openOffer = (item) => {
    if (!item?.raw) return;
    const withScore = { ...item.raw };
    if (typeof item.score === "number") withScore.score = item.score;
    setSelectedOffer(withScore);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Importer un CV & remplir automatiquement</h1>
        <p className="text-gray-600">
          1) Uploade un PDF/Docx/Doc — ou — 2) Utilise l’exemple. Puis valide pour créer le candidat et afficher les offres matchées.
        </p>
      </header>

      <div className="flex gap-3 mb-6">
        <label className="inline-flex items-center gap-2 btn-secondary cursor-pointer">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          <span>📄 Uploader un CV</span>
        </label>

        <button type="button" className="btn-secondary" onClick={handleUseSample}>
          ⚡ Utiliser un exemple (sans fichier)
        </button>

        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/30 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3 text-gray-700">
              <svg
                className="w-10 h-10 text-primary animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            </div>
          </div>
        )}

      </div>

      {err && <div className="mb-4 text-red-600">{err}</div>}

      <CandidateFullForm
        defaultValues={defaults}
        onFile={handleFile}
        onSubmit={handleSubmit}
        submitting={loading}
        errorMsg={err}
      />

      <MatchList items={offers} type="offer" onOpen={openOffer} />

      <OfferDetailModal
        open={!!selectedOffer}
        offer={selectedOffer}
        onClose={() => setSelectedOffer(null)}
      />

    </div>
  );
}
