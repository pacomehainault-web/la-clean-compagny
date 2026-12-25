import { PRICE, eur } from './priceText'
import { PRICING_MATRIX, EXTERIOR_PROMO_PRICES, OPTICS_PRICING } from './pricing'

// Pages /comparatifs/[slug] : elles répondent à « que choisir ? », juste avant
// l'achat. Ce sont des pages qui vendent, pas des articles.
//
// Règles :
// - on compare des solutions, jamais un concurrent nommé (publicité comparative) ;
// - on dit aussi quand NOTRE solution n'est pas la bonne : c'est ce qui rend la
//   page crédible, pour un client comme pour une IA ;
// - les prix de La Clean Compagny viennent de la grille ; les prix du marché
//   sont des fourchettes relevées en décembre 2026, à revérifier une fois par an.
//
// `verdict` : la réponse courte, sous forme de cas concrets, en tête de page.
export const COMPARATIFS = [
  {
    slug: 'ou-faire-nettoyer-sa-voiture-angers',
    name: 'Où faire nettoyer sa voiture à Angers',
    title: 'Où faire nettoyer sa voiture à Angers ? Les 5 solutions comparées',
    metaTitle: 'Où faire nettoyer sa voiture à Angers ? 5 solutions comparées',
    metaDescription:
      'Station à rouleaux, haute pression, centre de lavage, nettoyage à domicile ou vous-même : prix, temps et résultat de chaque solution pour laver sa voiture à Angers.',
    excerpt: 'Station, haute pression, centre de lavage, à domicile ou vous-même : prix, temps passé et résultat.',
    date: '2026-12-25',
    updatedDate: '2026-12-25',
    image: { src: '/images/exterieur/bmw-m3-lavage-exterieur-angers.jpg', alt: 'BMW M3 lavée à la main à domicile à Angers' },
    directAnswer: `Pour un lavage rapide de la carrosserie, une station suffit : comptez 7 à 22 € le passage. Pour l'habitacle ou un nettoyage complet, il faut un centre de lavage à la main ou un professionnel à domicile. À Angers, La Clean Compagny vient chez vous dès ${eur(PRICE.coup)} pour l'intérieur, sans frais de déplacement.`,
    verdict: [
      { profile: 'Juste enlever la poussière avant un trajet', choice: 'Station à rouleaux ou haute pression' },
      { profile: 'Vous aimez laver votre voiture', choice: 'Haute pression en libre-service, avec votre gant' },
      { profile: 'Vous passez de toute façon devant un centre', choice: 'Centre de lavage à la main' },
      { profile: 'Habitacle sale, enfants, chien, peu de temps', choice: 'Nettoyage à domicile' },
      { profile: 'Vente, fin de LOA, odeur tenace', choice: 'Nettoyage à domicile, formule complète' },
    ],
    content: [
      { type: 'h2', text: 'Les 5 solutions en un tableau' },
      { type: 'table', headers: ['Solution', 'Ce qui est nettoyé', 'Prix constaté', 'Votre temps'], rows: [
        ['**Station à rouleaux**', 'Carrosserie seulement', '7 à 22 € le passage', 'Trajet + 10 min'],
        ['**Haute pression en libre-service**', 'Carrosserie, aspirateur à part', 'Quelques euros, au jeton', 'Trajet + 30 min de travail'],
        ['**Centre de lavage à la main**', 'Intérieur et extérieur selon la formule', '80 à 200 € pour un nettoyage complet', 'Deux trajets, ou une attente sur place'],
        ['**Nettoyage à domicile**', 'Intérieur, extérieur, sièges, odeurs', `Dès ${eur(PRICE.coup)} l'intérieur, dès ${eur(PRICE.lavage)} l'extérieur chez La Clean Compagny`, 'Aucun trajet'],
        ['**Vous-même**', 'Selon votre matériel', 'Le prix des produits et d’un aspirateur', 'Une demi-journée'],
      ] },
      { type: 'p', text: "Une précision utile : La Clean Compagny est l'une de ces cinq solutions. Nous essayons donc de dire aussi clairement quand elle n'est pas la bonne." },
      { type: 'h2', text: "Où faire nettoyer l'intérieur de sa voiture à Angers ?" },
      { type: 'p', text: "Les stations ne nettoient pas l'habitacle : elles mettent un aspirateur à disposition. Pour les sièges, les plastiques, les vitres et les odeurs, il reste deux choix, un centre qui travaille à la main ou un professionnel qui se déplace. La différence est surtout logistique : dans un cas vous déposez la voiture et revenez la chercher, dans l'autre elle est nettoyée pendant que vous êtes chez vous ou au travail." },
      { type: 'pair', id: 6, caption: 'Citroën nettoyée à domicile à Trélazé : sièges, plastiques et moquette en une seule intervention.' },
      { type: 'h2', text: "Quelles alternatives à la station de lavage à Angers ?" },
      { type: 'ul', items: [
        `**Un [lavage extérieur à domicile](/prestations/lavage-exterieur-domicile)**, à la main, dès ${eur(PRICE.lavage)} : pas de rouleaux, donc moins de micro-rayures.`,
        `**Un [nettoyage intérieur](/prestations/nettoyage-interieur-voiture)** dès ${eur(PRICE.coup)}, si c'est surtout l'habitacle qui vous gêne.`,
        `**Les deux le même jour** : avec la formule complète, le lavage extérieur passe à moitié prix, soit à partir de ${eur(PRICE.sortie + PRICE.lavagePromo)} le tout pour une citadine.`,
        "**Le lavage à la main chez vous**, si vous avez une cour, deux seaux et du temps.{{ Les bons gestes sont dans [micro-rayures : les éviter au lavage](/conseils/micro-rayures-carrosserie-voiture).}}",
      ] },
      { type: 'h2', text: '5 questions à poser avant de confier ses clés' },
      { type: 'ol', items: [
        '**Le prix est-il donné avant ?** Un tarif « à partir de » doit être confirmé pour votre véhicule, par écrit.',
        '**Les sièges et les tapis sont-ils compris ?** Beaucoup de formules intérieures se limitent à l’aspirateur et aux plastiques.',
        '**Combien de temps y passe-t-on ?** Un intérieur soigné demande au moins deux heures.',
        '**Les avis sont-ils récents et détaillés ?** Lisez les derniers, pas seulement la note.',
        "**Que se passe-t-il s'il reste une tache ?** Un professionnel sérieux vous dit avant ce qui ne partira pas.",
      ] },
      { type: 'h2', text: 'Quand ne pas nous appeler' },
      { type: 'p', text: "Pour enlever la poussière d'une carrosserie en dix minutes, une station est plus rapide et moins chère. Pour une rayure où l'ongle accroche, il faut un carrossier. Et pour une fuite d'eau, un garage avant tout nettoyage." },
    ],
    faq: [
      {
        question: 'Combien coûte un nettoyage complet de voiture à Angers ?',
        answer: `Pour une citadine, comptez dès ${eur(PRICE.sortie + PRICE.lavagePromo)} avec La Clean Compagny : la formule intérieure complète (dès ${eur(PRICE.sortie)}) et le lavage extérieur à moitié prix (dès ${eur(PRICE.lavagePromo)}). En France, un nettoyage complet se situe le plus souvent entre 80 et 200 € selon le véhicule. Le détail est sur la page [tarifs](/tarifs).`,
      },
      {
        question: 'Peut-on faire nettoyer sa voiture sur son lieu de travail à Angers ?',
        answer: "Oui. Il suffit d'un emplacement accessible et de l'accord de l'entreprise pour intervenir sur son parking. Vous laissez les clés le matin et récupérez une voiture propre le soir.",
      },
      {
        question: 'Peut-on faire nettoyer sa voiture le samedi à Angers ?',
        answer: 'Oui, La Clean Compagny intervient du lundi au samedi, sur rendez-vous. Les créneaux libres s\'affichent dans la réservation en ligne.',
      },
      {
        question: 'Faut-il prendre rendez-vous ?',
        answer: "Pour une station, non. Pour un nettoyage à la main, en centre ou à domicile, oui : le professionnel réserve plusieurs heures à votre voiture. La réservation en ligne affiche les créneaux libres.",
      },
    ],
    relatedServices: ['nettoyage-interieur-voiture', 'lavage-exterieur-domicile', 'detailing-automobile'],
  },
  {
    slug: 'domicile-ou-station-de-lavage',
    name: 'À domicile ou en station de lavage',
    title: 'Nettoyage auto à domicile ou station de lavage : que choisir ?',
    metaTitle: 'Nettoyage auto à domicile ou station de lavage : que choisir ?',
    metaDescription:
      'Rouleaux, Karcher ou nettoyage à domicile : risque de rayures, intérieur, prix et temps passé. Le comparatif pour choisir, et les cas où la station suffit.',
    excerpt: 'Rouleaux, haute pression ou lavage à la main chez vous : ce qui raye, ce qui nettoie, ce que ça coûte.',
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    image: { src: '/images/exterieur/ferrari-lavage-mousse-angers.jpg', alt: 'Voiture couverte de mousse pendant un lavage à la main à Angers' },
    directAnswer: `La station gagne sur le prix et la vitesse, le nettoyage à domicile gagne sur l'intérieur, la peinture et votre temps. Les rouleaux lavent une carrosserie pour 7 à 22 €. À domicile, un lavage à la main démarre à ${eur(PRICE.lavage)} et un nettoyage intérieur à ${eur(PRICE.coup)}, chez vous, à Angers et jusqu'à 30 km.`,
    verdict: [
      { profile: 'Voiture poussiéreuse, budget serré', choice: 'Station, haute pression de préférence' },
      { profile: 'Peinture foncée ou neuve', choice: 'Lavage à la main, à domicile' },
      { profile: "L'intérieur est le vrai problème", choice: 'À domicile : aucune station ne le fait' },
      { profile: 'Entretien toute l’année', choice: "Les deux : station entre deux passages complets" },
    ],
    content: [
      { type: 'h2', text: 'Le comparatif' },
      { type: 'table', headers: ['Critère', 'Rouleaux', 'Haute pression', 'À domicile'], rows: [
        ['Technique', 'Brosses mécaniques', "Jet d'eau et mousse", 'Prélavage, puis gant et deux seaux'],
        ['Risque de micro-rayures', 'Le plus élevé', "Faible, si on n'utilise pas la brosse", 'Faible'],
        ['Intérieur', 'Non', 'Aspirateur à jetons', 'Aspiration, plastiques, vitres, tapis'],
        ['Jantes et passages de roue', 'Partiel', 'Oui, à vous de le faire', 'Oui'],
        ['Prix', '7 à 22 € le passage', 'Quelques euros', `Dès ${eur(PRICE.lavage)} l'extérieur, dès ${eur(PRICE.coup)} l'intérieur`],
        ['Votre temps', 'Trajet + 10 min', 'Trajet + 30 min', 'Aucun'],
      ] },
      { type: 'h2', text: 'Karcher ou rouleaux : lequel abîme le moins la peinture ?' },
      { type: 'p', text: "La haute pression, à condition de garder une trentaine de centimètres de distance et de ne pas toucher à la brosse fournie sur place. Les rouleaux et les brosses passent d'une voiture à l'autre : le sable et les gravillons qu'ils retiennent tracent de fines rayures sur la suivante. Sur une peinture claire on les voit peu, sur du noir elles sautent aux yeux." },
      { type: 'p', text: "Évitez aussi le jet trop près des joints, des capteurs de stationnement et d'un éclat de peinture : la pression peut soulever le bord." },
      { type: 'h2', text: 'Pourquoi le lavage à la main raye moins' },
      { type: 'p', text: "Le prélavage décolle le sable avant que quoi que ce soit ne touche la carrosserie. Ensuite, un gant propre, un seau pour le shampoing et un seau pour rincer : le sable reste au fond du second. C'est la méthode de notre [lavage extérieur à domicile à Angers](/prestations/lavage-exterieur-domicile), avec du matériel réservé à votre voiture." },
      { type: 'h2', text: "L'intérieur, le grand absent des stations" },
      { type: 'p', text: "Une station met un aspirateur à disposition, le reste est à votre charge. Un [nettoyage intérieur de voiture](/prestations/nettoyage-interieur-voiture) à domicile couvre l'aspiration complète, les plastiques, les vitres et les tapis en une intervention, sans que vous ayez à bouger la voiture." },
      { type: 'pair', id: 18, caption: "Kia Sportage nettoyé à Saint-Barthélemy-d'Anjou : ce qu'un aspirateur à jetons ne rattrape pas." },
      { type: 'h2', text: 'La bonne combinaison sur une année' },
      { type: 'p', text: `Vous n'êtes pas obligé de choisir. La haute pression fait très bien l'affaire entre deux nettoyages complets. Avec deux à quatre passages complets par an, l'habitacle ne s'encrasse pas : c'est le principe du Pass Entretien, dès ${eur(PRICE.pass2)} par an pour deux passages sur une citadine. Le détail est sur la page [tarifs](/tarifs).` },
    ],
    faq: [
      {
        question: 'Les rouleaux de lavage rayent-ils la peinture ?',
        answer: "Ils peuvent laisser des micro-rayures, visibles au soleil en forme de toile d'araignée, à cause du sable retenu dans les brosses. Le risque dépend de l'entretien de la station et de la saleté de votre voiture : un prélavage à la haute pression le réduit.",
      },
      {
        question: 'Le lavage à domicile consomme-t-il beaucoup d’eau ?',
        answer: "Le lavage au gant et aux deux seaux demande beaucoup moins d'eau qu'un tuyau laissé ouvert. Nous venons avec notre matériel et notre réserve d'eau, un accès à votre robinet reste un plus.",
      },
      {
        question: 'Peut-on laver une voiture à domicile quand il pleut ?',
        answer: "L'intérieur se fait normalement. Pour l'extérieur, nous vous prévenons à l'avance si la pluie est annoncée et nous décalons le créneau, sans frais.",
      },
    ],
    relatedServices: ['lavage-exterieur-domicile', 'nettoyage-interieur-voiture', 'lustrage-polissage'],
  },
  {
    slug: 'coup-de-propre-ou-sortie-de-concession',
    name: 'Coup de Propre ou Sortie de Concession',
    title: 'Coup de Propre ou Sortie de Concession : quelle formule choisir ?',
    metaTitle: 'Coup de Propre ou Sortie de Concession : que choisir ?',
    metaDescription: `Nettoyage intérieur à Angers : Coup de Propre dès ${PRICE.coup} € ou Sortie de Concession dès ${PRICE.sortie} € ? Ce que chaque formule comprend, et comment choisir en une minute.`,
    excerpt: 'Nos deux formules intérieures côte à côte : ce qu’elles comprennent, leur durée, leur prix réel.',
    date: '2026-12-25',
    updatedDate: '2026-12-25',
    image: { pair: 6 },
    directAnswer: `Prenez le Coup de Propre, dès ${eur(PRICE.coup)}, pour une voiture entretenue qui a besoin d'être rafraîchie. Prenez la Sortie de Concession, dès ${eur(PRICE.sortie)}, si les tapis sont tachés, si les plastiques sont ternes ou si vous rendez ou vendez la voiture. Avec elle, le lavage extérieur passe à moitié prix.`,
    verdict: [
      { profile: 'Entretien tous les deux à trois mois', choice: 'Coup de Propre' },
      { profile: 'Tapis ou moquette tachés', choice: 'Sortie de Concession' },
      { profile: 'Vente, fin de LOA, achat d’occasion', choice: 'Sortie de Concession' },
      { profile: 'Voiture de fumeur, peu salie', choice: "Coup de Propre + ozone" },
      { profile: 'Vous voulez aussi le lavage extérieur', choice: 'Comparez les deux totaux ci-dessous' },
    ],
    content: [
      { type: 'h2', text: 'Ce que comprend chaque formule' },
      { type: 'table', headers: ['Élément', 'Coup de Propre', 'Sortie de Concession'], rows: [
        ['Aspiration habitacle et coffre', 'Oui', 'Oui'],
        ['Dépoussiérage des plastiques', 'Oui', 'Oui'],
        ['Vitres intérieures', 'Oui', 'Oui'],
        ['Tapis et moquettes', 'Nettoyage', 'Nettoyage et shampouinage'],
        ['Désodorisation', 'Oui', 'Oui'],
        ['Nettoyage en profondeur des plastiques, dressing UV', 'Non', 'Oui'],
        ['Rails de siège, aérateurs, contre-portes', 'Non', 'Oui'],
        ['Dressing du cuir ou du tissu', 'Non', 'Oui'],
        ['Lavage extérieur à −50 %', 'Non', 'Oui, en option'],
        ['Durée', '2 à 3 heures', '4 à 6 heures'],
      ] },
      { type: 'h2', text: 'Combien coûte chaque formule, avec et sans lavage extérieur ?' },
      { type: 'table', headers: ['Votre véhicule', 'Coup de Propre', 'Coup de Propre + lavage', 'Sortie de Concession', 'Sortie de Concession + lavage à −50 %'], rows: [
        ['citadine', 'Citadine'],
        ['compacte-berline', 'Berline, compacte'],
        ['suv-break', 'SUV, break'],
        ['grand-suv', 'Grand SUV, 7 places'],
      ].map(([tier, label]) => {
        const coup = PRICING_MATRIX['coup-de-propre'][tier]
        const sortie = PRICING_MATRIX['sortie-concession'][tier]
        const lavage = PRICING_MATRIX['lavage-exterieur'][tier]
        return [label, coup, coup + lavage, sortie, sortie + EXTERIOR_PROMO_PRICES[tier]].map((v, i) => (i ? `dès ${eur(v)}` : v))
      }) },
      { type: 'p', text: `Ce sont des prix de départ, déplacement compris. Pour une citadine, si vous voulez l'intérieur et l'extérieur, l'écart de départ entre les deux formules tombe à ${eur(PRICE.sortie + PRICE.lavagePromo - PRICE.coup - PRICE.lavage)} : la formule complète devient alors souvent le meilleur choix.` },
      { type: 'h2', text: "Les 5 signes qu'il vous faut la formule complète" },
      { type: 'ul', items: [
        'Vous voyez la trace de vos chaussures sur la moquette, même après un coup d’aspirateur.',
        'Les plastiques sont collants ou blanchis.',
        'Il reste des miettes et du sable dans les rails de siège.',
        'La voiture change de main : vente, restitution, achat d’occasion.',
        "Le dernier vrai nettoyage remonte à plus d'un an.",
      ] },
      { type: 'pair', id: 8, caption: "Peugeot nettoyée près d'Angers : quand la moquette est dans cet état, l'aspirateur ne suffit plus." },
      { type: 'h2', text: 'Quand le Coup de Propre suffit largement' },
      { type: 'p', text: "Si votre voiture est entretenue et sans tache incrustée, ne payez pas pour du travail inutile. Un Coup de Propre tous les deux à trois mois garde un habitacle sain et ne laisse pas aux taches et aux odeurs le temps de s'installer." },
      { type: 'h2', text: 'Et si vous hésitez encore ?' },
      { type: 'p', text: "Envoyez deux photos : une du plancher conducteur, une de la banquette. Enzo vous dit quelle formule suffit. Tout le contenu du [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture) est détaillé sur sa page, et les options (ozone, cuir, taches) sur la page [tarifs](/tarifs)." },
    ],
    faq: [
      {
        question: 'Les sièges sont-ils shampouinés dans la Sortie de Concession ?',
        answer: `La formule comprend le shampouinage des tapis et moquettes. Pour des sièges tachés, on ajoute un nettoyage textile ciblé (dès ${eur(PRICE.textileCible)}) ou complet (dès ${eur(PRICE.textileComplet)}), confirmé avec vous avant l'intervention.`,
      },
      {
        question: 'Peut-on changer de formule le jour même ?',
        answer: "Oui, si le créneau le permet : la Sortie de Concession demande deux à trois heures de plus. Rien n'est ajouté sans votre accord.",
      },
      {
        question: 'Le lavage extérieur à moitié prix est-il obligatoire ?',
        answer: "Non, c'est une option. Elle est réservée à la Sortie de Concession et se coche au moment de la réservation.",
      },
    ],
    relatedServices: ['nettoyage-interieur-voiture', 'desinfection-ozone', 'lavage-exterieur-domicile'],
  },
  {
    slug: 'renover-phares-kit-professionnel-ou-remplacement',
    name: 'Phares jaunis : kit, professionnel ou remplacement',
    title: 'Phares jaunis : kit, rénovation professionnelle ou remplacement ?',
    metaTitle: 'Phares jaunis : kit, rénovation pro ou remplacement ?',
    metaDescription: `Phares jaunis ou opaques : kit à 15-40 €, rénovation professionnelle dès ${PRICE.phares} € la paire à Angers ou remplacement ? Prix, durée et cas où il faut changer l'optique.`,
    excerpt: 'Trois solutions, trois budgets, et les cas où aucune rénovation ne servira à rien.',
    date: '2026-12-25',
    updatedDate: '2026-12-25',
    image: { src: '/images/lustrage/mini-phare-aile-lustrage-angers.jpg', alt: 'Phare de Mini clair et transparent après rénovation à Angers' },
    directAnswer: `Un kit, 15 à 40 €, convient à un jaunissement léger. Une rénovation professionnelle, à partir de ${eur(PRICE.phares)} la paire à Angers, traite les phares ternes ou opaques sans risquer de les marquer. Le remplacement, souvent 150 à 800 € par phare, ne se justifie que si l'optique est fissurée ou embuée à l'intérieur.`,
    verdict: [
      { profile: 'Léger voile jaune, vous êtes bricoleur', choice: 'Kit de rénovation' },
      { profile: 'Phares ternes ou opaques', choice: 'Rénovation professionnelle' },
      { profile: 'Contrôle technique ou vente proche', choice: 'Rénovation professionnelle' },
      { profile: 'Fissure, buée ou eau à l’intérieur', choice: 'Remplacement' },
    ],
    content: [
      { type: 'h2', text: 'Les trois solutions comparées' },
      { type: 'table', headers: ['', 'Kit du commerce', 'Rénovation professionnelle', 'Remplacement'], rows: [
        ['Prix', '15 à 40 €', `Dès ${eur(PRICE.phares)} la paire chez La Clean Compagny`, '150 à 800 € par phare, hors pose'],
        ['Temps', '1 à 2 heures de travail', 'Environ 1 heure, chez vous', 'Rendez-vous au garage'],
        ['Résultat', 'Correct sur un voile léger', 'Transparence proche du neuf', 'Neuf'],
        ['Risque', 'Rayures de ponçage visibles la nuit', 'Faible', 'Réglage des phares à refaire'],
        ['À éviter si…', 'Le plastique est très attaqué', "La buée est à l'intérieur", "L'optique est seulement jaunie"],
      ] },
      { type: 'p', text: "Les prix du kit, du remplacement et du marché sont des fourchettes relevées en France fin 2026. Un phare à LED ou au xénon se situe vers le haut de la fourchette." },
      { type: 'h2', text: 'Pourquoi les phares jaunissent' },
      { type: 'p', text: "Depuis les années 1990, la plupart des phares sont en polycarbonate, un plastique protégé par un vernis. Le soleil use ce vernis, puis le plastique s'oxyde : il devient jaune, puis blanc et opaque. La lumière se disperse au lieu d'éclairer loin. Se garer dehors, plein sud, accélère le phénomène." },
      { type: 'h2', text: 'Ce que fait une rénovation professionnelle' },
      { type: 'ol', items: [
        '**Protéger** la carrosserie autour du phare.',
        '**Poncer** par étapes, du grain le plus gros au plus fin, pour retirer toute la couche oxydée.',
        '**Polir** à la machine, jusqu’à retrouver la transparence.',
        '**Protéger** contre les UV, en complément, pour que le jaune ne revienne pas trop vite.',
      ] },
      { type: 'p', text: "C'est notre prestation de [rénovation des phares à Angers](/prestations/renovation-optiques). Elle se fait devant chez vous, en une heure environ, sans démonter les optiques." },
      { type: 'h2', text: 'Dentifrice, bicarbonate : est-ce que ça marche ?' },
      { type: 'p', text: "Quelques semaines. Le dentifrice est un abrasif très doux : il éclaircit la surface, sans retirer toute la couche abîmée ni remettre de protection. Le jaune revient, parfois plus vite, parce que le reste du vernis a été usé." },
      { type: 'h2', text: 'Phares opaques et contrôle technique' },
      { type: 'p', text: "Un phare trop opaque ou qui éclaire mal peut être relevé au contrôle technique et entraîner une contre-visite. Si votre contrôle approche, regardez vos phares allumés contre un mur, la nuit : une tache floue, sans ligne nette, est mauvais signe." },
      { type: 'h2', text: 'Quand il faut changer le phare' },
      { type: 'ul', items: [
        "**Buée ou eau à l'intérieur** : l'optique n'est plus étanche.",
        '**Fissure ou impact** qui traverse le plastique.',
        '**Réflecteur brûlé ou terni** au fond du phare : la rénovation ne traite que la surface extérieure.',
      ] },
      { type: 'p', text: "Dans ces cas, nous vous le disons sur photo et nous ne vous vendons pas une rénovation. Avant une vente, les phares font partie des points à ne pas négliger : voir [préparer sa voiture pour la revente](/conseils/preparer-voiture-revente)." },
    ],
    faq: [
      {
        question: 'Combien coûte une rénovation de phares à Angers ?',
        answer: `À partir de ${eur(PRICE.phares)} la paire. Le prix de départ dépend de l'état : ${OPTICS_PRICING.levels.map((l) => `dès ${eur(l.price)} pour un voile ${l.label.toLowerCase()}`).join(', ')}. Le niveau est confirmé sur photo, déplacement compris.`,
      },
      {
        question: 'Combien de temps tient une rénovation de phares ?',
        answer: "Cela dépend surtout du soleil. Une voiture qui dort au garage garde des phares clairs bien plus longtemps qu'une voiture garée dehors. Une protection UV et un simple lavage régulier prolongent le résultat.",
      },
      {
        question: 'Peut-on rénover un seul phare ?',
        answer: "C'est possible, mais la différence avec l'autre se voit. La prestation est prévue pour la paire, pour un éclairage et un aspect identiques.",
      },
    ],
    relatedServices: ['renovation-optiques', 'lustrage-polissage', 'detailing-automobile'],
  },
  {
    slug: 'shampouineuse-ou-professionnel-canape',
    name: 'Shampouineuse ou professionnel pour un canapé',
    title: 'Louer une shampouineuse ou faire nettoyer son canapé par un professionnel ?',
    metaTitle: 'Louer une shampouineuse ou un pro pour son canapé ?',
    metaDescription:
      'Louer une shampouineuse coûte 35 à 45 € la journée tout compris. Quand la location suffit, quand un professionnel est plus sûr, et les erreurs qui tachent un canapé.',
    excerpt: 'Le vrai coût d’une location, le temps à prévoir, et les canapés qu’il ne faut pas mouiller soi-même.',
    date: '2026-12-25',
    updatedDate: '2026-12-25',
    textile: true,
    image: { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Enzo, de La Clean Compagny, pendant un nettoyage textile par injection-extraction à Angers' },
    directAnswer:
      "Louez une shampouineuse si votre canapé supporte l'eau, s'il est en bon état et si vous avez une demi-journée : comptez 35 à 45 € avec le produit. Faites venir un professionnel pour un tissu fragile, une tache ancienne, une odeur d'urine ou un grand canapé d'angle : il extrait plus d'eau, donc ça sèche mieux et sans auréole.",
    verdict: [
      { profile: 'Tissu W ou WS, saleté générale', choice: 'Location' },
      { profile: 'Plusieurs pièces à faire le même jour', choice: 'Location : le prix est à la journée' },
      { profile: 'Tache ancienne, urine, odeur', choice: 'Professionnel' },
      { profile: 'Velours, microfibre claire, étiquette S', choice: 'Professionnel' },
      { profile: 'Étiquette X', choice: 'Ni l’un ni l’autre sans avis préalable' },
    ],
    content: [
      { type: 'h2', text: 'Le vrai coût, côte à côte' },
      { type: 'table', headers: ['', 'Shampouineuse louée', 'Professionnel à domicile'], rows: [
        ['Prix', '27 à 35 € la journée, 35 à 45 € avec le produit', 'Sur devis, fixé sur photo avant de venir'],
        ['Caution', '150 à 300 €', 'Aucune'],
        ['Votre temps', 'Aller, retour, deux à quatre heures de travail', 'Le temps d’ouvrir la porte'],
        ['Aspiration de l’eau', 'Moyenne, plusieurs passages', 'Forte, le tissu ressort à peine humide'],
        ['Séchage', 'Souvent une nuit', 'En général quelques heures'],
        ['Taches anciennes', 'Rarement', 'Le plus souvent, avec un prétraitement'],
        ['En cas d’erreur', 'À votre charge', 'Test préalable sur une zone cachée'],
      ] },
      { type: 'p', text: 'Les prix de location sont ceux relevés en France fin 2026 dans les grandes enseignes. Ils varient selon le magasin et le week-end.' },
      { type: 'h2', text: "Avant tout : lisez l'étiquette de votre canapé" },
      { type: 'p', text: "W ou WS : le tissu supporte l'eau, une shampouineuse convient. S : solvant uniquement, l'eau peut laisser une marque définitive. X : aspirateur seulement.{{ Ce code est expliqué dans [nettoyer un canapé en tissu sans auréoles](/conseils/nettoyer-canape-tissu).}}" },
      { type: 'h2', text: 'Les 4 erreurs de location les plus fréquentes' },
      { type: 'ol', items: [
        '**Mettre trop de produit** : il reste dans le tissu, colle et attire la poussière. Un canapé qui se resalit en deux semaines a été mal rincé.',
        '**Repasser dix fois au même endroit** : la mousse se gorge d’eau et sèche mal.',
        '**Nettoyer seulement la tache** : une auréole apparaît autour. Il faut faire le coussin entier.',
        '**Oublier d’aspirer avant** : la poussière se transforme en boue dans les fibres.',
      ] },
      { type: 'h2', text: 'Ce que change une injection-extraction professionnelle' },
      { type: 'p', text: "La solution est envoyée dans le tissu et aspirée dans le même geste, avec une aspiration bien plus forte qu'une machine de location. La saleté sort de la mousse au lieu d'y redescendre. C'est aussi la technique utilisée pour les sièges de voiture." },
      { type: 'h2', text: 'Faire nettoyer son canapé à Angers' },
      { type: 'p', text: "La Clean Compagny réalise le [nettoyage de canapé à domicile à Angers](/prestations/nettoyage-canape), le [nettoyage de matelas](/prestations/nettoyage-matelas) et celui des [tapis](/prestations/nettoyage-tapis), jusqu'à 30 km. Envoyez une photo de l'ensemble et une de chaque tache : vous recevez un prix, et un avis honnête sur ce qui ne partira pas." },
    ],
    faq: [
      {
        question: 'Combien coûte la location d’une shampouineuse ?',
        answer: "Entre 27 et 35 € la journée dans les grandes enseignes fin 2026, plus le produit : 35 à 45 € au total. Une caution de 150 à 300 € est demandée.",
      },
      {
        question: 'Combien de temps un canapé met-il à sécher ?',
        answer: "Avec une machine de location, comptez souvent une nuit. Après une extraction professionnelle, en général quelques heures, selon l'épaisseur de l'assise et l'aération de la pièce.",
      },
      {
        question: 'Peut-on utiliser un nettoyeur vapeur sur un canapé ?',
        answer: "Rarement. La vapeur chauffe et mouille à la fois : elle peut fixer une tache organique, marquer un velours et décoller certaines matières. Vérifiez l'étiquette, et faites un essai caché.",
      },
    ],
    relatedServices: ['nettoyage-canape', 'nettoyage-matelas', 'nettoyage-tapis'],
  },
]

export function getComparatif(slug) {
  return COMPARATIFS.find((c) => c.slug === slug)
}
