// Pages dédiées /prestations/[service] — source unique pour le hub /prestations,
// le footer, les pages ville et les articles de blog qui pointent vers elles.
// Tous les prix cités viennent de lib/data/pricing.js et lib/data/services.js :
// aucun chiffre n'est inventé ou dupliqué ici.
//
// - `metaTitle` : titre complet affiché par Google (60 caractères environ, sans
//   le nom du site, que Google affiche déjà au-dessus).
// - `summary` : la prestation en une phrase sujet + verbe + complément. Reprise
//   sur /prestations et dans /llms.txt : c'est la phrase qu'une IA peut citer.
// - `leadService` : choix présélectionné dans le formulaire de rappel.
// - `relatedArticles` / `relatedComparatifs` : liens de fin de page. Les pages
//   piliers d'une grappe (lib/data/clusters.js) affichent toute leur grappe.

import { TEXTILE_AND_DETAILING_PAGES } from './servicePagesExtra'
import { PRICE, eur } from './priceText'

// Dernière vraie mise à jour du contenu des prestations : affichée sur la page et
// reprise dans le sitemap.
export const SERVICE_PAGES_UPDATED = '2026-12-25'

export const SERVICE_PAGES = [
  {
    slug: 'nettoyage-interieur-voiture',
    name: 'Nettoyage intérieur voiture',
    h1: 'Nettoyage intérieur voiture à Angers',
    metaTitle: `Nettoyage intérieur voiture à Angers, à domicile dès ${PRICE.coup} €`,
    metaDescription: `Nettoyage intérieur de voiture à domicile à Angers : aspiration, plastiques, sièges, tapis, odeurs. Dès ${PRICE.coup} €, déplacement compris. Créneaux en ligne.`,
    summary: `La Clean Compagny nettoie l'habitacle de votre voiture chez vous : aspiration, plastiques, vitres, tapis et odeurs, en 2 à 6 heures.`,
    directAnswer: `La Clean Compagny nettoie l'intérieur de votre voiture à domicile, à Angers et dans ses alentours. Le Coup de Propre, dès ${eur(PRICE.coup)}, couvre l'aspiration, les plastiques, les vitres et les tapis. La Sortie de Concession, dès ${eur(PRICE.sortie)}, remet tout l'habitacle à neuf, en 4 à 6 heures.`,
    icon: 'IconDroplet',
    priceLine: 'dès 109 €',
    fromPrice: 109,
    content: [
      { type: 'p', text: "Un habitacle propre change tout le ressenti au volant — et c'est souvent la prestation la plus demandée par nos clients à Angers et dans toute l'agglomération. Nous proposons deux niveaux d'intervention, selon l'état de votre véhicule et vos besoins." },
      { type: 'h2', text: 'Ce que comprend un nettoyage intérieur' },
      { type: 'p', text: "Notre formule [Coup de Propre](/tarifs#formules), à partir de 109 €, comprend l'aspiration complète de l'habitacle et du coffre, le dépoussiérage du tableau de bord et des contre-portes, le nettoyage des vitres intérieures, des tapis et moquettes, ainsi qu'une désodorisation. C'est l'entretien régulier idéal entre deux nettoyages plus poussés." },
      { type: 'p', text: "Pour un intérieur qui ressort comme neuf, notre formule Sortie de Concession (à partir de 179 €) ajoute le nettoyage en profondeur et le dressing UV de tous les plastiques, le shampouinage des tapis, et un passage minutieux dans les moindres recoins — rails de sièges, aérateurs, contre-portes. Votre avantage avec cette formule, et uniquement avec elle : le [lavage extérieur](/prestations/lavage-exterieur-domicile) à −50 %, dès 22,50 € au lieu de 45 €." },
      { type: 'p', text: "Vous hésitez entre les deux ? Elles sont comparées ligne par ligne, avec le total par véhicule, dans [Coup de Propre ou Sortie de Concession](/comparatifs/coup-de-propre-ou-sortie-de-concession)." },
      { type: 'h2', text: 'Sièges tachés, cuir, coffre : les prestations ciblées' },
      { type: 'p', text: `Pour une tache isolée, le nettoyage textile ciblé démarre à ${eur(PRICE.textileCible)}, et le nettoyage de tous les textiles à ${eur(PRICE.textileComplet)}. Le soin du cuir, nettoyage puis nourrissage, démarre à ${eur(PRICE.cuir)}, et le nettoyage approfondi du coffre à ${eur(PRICE.coffre)}. Ces prestations s'ajoutent à une formule ou se font seules : tous les montants sont sur la page [tarifs](/tarifs).` },
      { type: 'p', text: "Une odeur tenace (tabac, humidité, animal) ne part pas toujours avec un simple nettoyage : dans ce cas, nous recommandons d'associer notre [désinfection à l'ozone](/prestations/desinfection-ozone), qui traite la source de l'odeur plutôt que de la masquer." },
      { type: 'h2', text: 'Comment se déroule l’intervention ?' },
      { type: 'p', text: "Vous décrivez votre véhicule et son état lors du devis, nous convenons d'un créneau, puis nous intervenons directement chez vous ou sur votre lieu de travail, à Angers ou dans ses alentours : il suffit d'un accès à l'eau et à l'électricité. Comptez entre 2h et 6h selon la formule choisie." },
      { type: 'h2', text: 'Quel nettoyage intérieur pour votre situation ?' },
      { type: 'ul', items: [
        "**Voiture familiale** (miettes, sièges enfants, taches de boisson) : la Sortie de Concession, avec le shampouinage des tapis et le passage dans les rails de sièges, est la plus adaptée. Nos conseils pour [enlever une tache sur un siège en tissu](/conseils/enlever-tache-siege-tissu-voiture).",
        "**Chien dans la voiture** : les poils s'incrustent dans les moquettes et le coffre ; on les retire avant le nettoyage des textiles. Voir aussi [enlever les poils de chien dans une voiture](/conseils/enlever-poils-chien-voiture).",
        "**Odeur de tabac, d'humidité ou d'animal** : le nettoyage seul ne suffit pas toujours ; associez la [désinfection à l'ozone](/prestations/desinfection-ozone), qui traite la source de l'odeur. Plus d'explications dans {{[enlever une odeur de cigarette](/conseils/enlever-odeur-cigarette-voiture) et }}[enlever une mauvaise odeur](/conseils/enlever-mauvaise-odeur-voiture).",
        "**Revente ou fin de LOA / LLD** : un habitacle impeccable limite le risque de frais de nettoyage et rassure l'acheteur. Notre article sur la [restitution d'une voiture en LOA ou LLD](/conseils/nettoyage-voiture-restitution-loa-lld) détaille ce qui est contrôlé.",
        "**Entretien régulier** : un Coup de Propre tous les deux à trois mois garde l'intérieur sain sans gros travail à chaque fois.",
      ] },
      { type: 'h2', text: 'Partout à Angers, sans frais de déplacement' },
      { type: 'p', text: "Nous nettoyons l'intérieur des voitures dans tous les quartiers d'Angers : centre-ville, La Doutre, Monplaisir, Belle-Beille, Lac de Maine, Saint-Serge, Justices, Roseraie et Deux-Croix-Banchais, devant chez vous, dans un parking de résidence ou sur le parking de votre entreprise. Nous intervenons aussi dans les communes voisines, à Trélazé, Avrillé, Saint-Barthélemy-d'Anjou, Les Ponts-de-Cé ou Beaucouzé : voir notre [zone d'intervention](/zone-intervention)." },
    ],
    faq: [
      {
        question: 'Combien coûte un nettoyage intérieur de voiture à Angers ?',
        answer: "À partir de 109 € pour la formule Coup de Propre (aspiration, plastiques, vitres, tapis, désodorisation), et à partir de 179 € pour la formule Sortie de Concession, plus complète, qui donne droit au lavage extérieur à −50 %. Le tarif précis dépend du gabarit de votre véhicule et de son état, confirmé lors du devis.",
      },
      {
        question: 'Combien de temps dure un nettoyage intérieur complet ?',
        answer: "Comptez 2h à 3h pour un Coup de Propre, et 4h à 6h pour une Sortie de Concession, qui inclut un travail plus minutieux (dressing UV, shampouinage des tapis, recoins difficiles d'accès).",
      },
      {
        question: 'Faut-il vider la voiture avant le nettoyage intérieur ?',
        answer: "Idéalement oui : retirez vos effets personnels (papiers, sièges enfants si possible, objets dans les vide-poches et le coffre). Cela nous permet de traiter toutes les surfaces et vous évite de chercher vos affaires ensuite.",
      },
      {
        question: 'Est-ce que les sièges sont secs à la fin ?',
        answer: "Après un nettoyage textile ou un shampouinage, les sièges et les tapis restent légèrement humides quelques heures selon la météo. Laissez les vitres entrouvertes si possible : la voiture peut être utilisée normalement en attendant.",
      },
      {
        question: 'Travaillez-vous sur les selleries cuir ?',
        answer: "Oui, nous proposons un traitement cuir dédié (nettoyage, nourrissage, protection) à partir de 60 €, pensé pour préserver la souplesse du cuir et éviter le craquellement. Voir aussi nos conseils pour [entretenir un intérieur cuir](/conseils/entretenir-interieur-cuir-bons-gestes).",
      },
    ],
    // Vraies réalisations (photos du site, cf. lib/data/beforeAfter.js et
    // public/images/interieur/) affichées sous le contenu de la page.
    realisations: {
      pairs: [
        {
          before: '/images/avant-apres/nettoyage-interieur-peugeot-308-angers-avant.jpg',
          after: '/images/avant-apres/nettoyage-interieur-peugeot-308-angers-apres.jpg',
          alt: 'Habitacle de Peugeot 308 nettoyé à Angers',
          caption: 'Peugeot 308 à Angers, habitacle complet',
        },
        {
          before: '/images/avant-apres/nettoyage-interieur-alfa-romeo-angers-avant.jpg',
          after: '/images/avant-apres/nettoyage-interieur-alfa-romeo-angers-apres.jpg',
          alt: 'Habitacle cuir d’Alfa Romeo nettoyé à Angers',
          caption: 'Alfa Romeo à Angers, sellerie cuir',
        },
        {
          before: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-avant.jpg',
          after: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-apres.jpg',
          alt: 'Auréole sur le siège conducteur d’un Citroën C4 Picasso, nettoyé à Trélazé',
          caption: 'Citroën C4 Picasso à Trélazé, auréole du siège',
        },
      ],
      photos: [
        { src: '/images/interieur/bmw-m3-nettoyage-interieur-angers.jpg', alt: 'Intérieur de BMW M3 après un nettoyage intérieur à Angers' },
        { src: '/images/interieur/bmw-x7-nettoyage-interieur-angers.jpg', alt: 'Intérieur de BMW X7 après un nettoyage intérieur à Angers' },
        { src: '/images/interieur/aston-martin-vantage-s-nettoyage-interieur-angers.jpg', alt: 'Intérieur d’Aston Martin Vantage S nettoyé à Angers' },
      ],
    },
    relatedServices: ['lavage-exterieur-domicile', 'desinfection-ozone'],
  },
  {
    slug: 'lavage-exterieur-domicile',
    name: 'Lavage auto à la main',
    leadService: 'Lavage extérieur',
    h1: 'Lavage auto à domicile à Angers',
    metaTitle: `Lavage auto à Angers, à la main et à domicile dès ${PRICE.lavage} €`,
    metaDescription: `Lavage auto à Angers sans rouleaux : votre voiture lavée à la main devant chez vous dès ${PRICE.lavage} €. Prélavage, jantes, séchage. Trois niveaux, créneaux en ligne.`,
    summary: "La Clean Compagny lave votre carrosserie à la main, devant chez vous : prélavage, gant et deux seaux, jantes, rinçage et séchage.",
    directAnswer: `La Clean Compagny lave votre voiture à la main, devant chez vous, à Angers et dans ses alentours. Le lavage extérieur démarre à ${eur(PRICE.lavage)} pour une citadine, avec prélavage, jantes, rinçage et séchage. Pas de rouleaux ni de brosses, donc beaucoup moins de micro-rayures.`,
    icon: 'IconDroplet',
    priceLine: 'dès 45 €',
    fromPrice: 45,
    content: [
      { type: 'h2', text: 'Ce que comprend chaque niveau de lavage' },
      { type: 'table', headers: ['', 'Lavage extérieur', 'Lavage approfondi', 'Décontamination complète'], rows: [
        ['Prélavage, lavage à la main, jantes, séchage', 'Oui', 'Oui', 'Oui'],
        ['Passages de roue en profondeur', 'Non', 'Oui', 'Oui'],
        ['Goudron, résidus ferreux', 'Non', 'Décontamination légère', 'Décontamination chimique et mécanique'],
        ['Prix pour une citadine', `Dès ${eur(PRICE.lavage)}`, `Dès ${eur(PRICE.approfondi)}`, `Dès ${eur(PRICE.decontamination)}`],
        ['Pour qui ?', 'Entretien régulier', "Après l'hiver ou un long trajet", 'Peinture rugueuse, ou avant un lustrage'],
      ] },
      { type: 'h2', text: 'Comment nous lavons une voiture sans la rayer' },
      { type: 'ol', items: [
        '**Prélavage** : un produit moussant décolle la poussière et le sable, sans rien toucher.',
        '**Rinçage**, pour évacuer ce qui raye.',
        '**Lavage au gant**, avec deux seaux : un pour le shampoing, un pour rincer le gant.',
        '**Jantes et bas de caisse**, nettoyés à part.',
        "**Rinçage et séchage** à la microfibre, pour ne pas laisser de traces d'eau.",
      ] },
      { type: 'img', src: '/images/exterieur/ferrari-lavage-mousse-angers.jpg', alt: 'Prélavage à la mousse sur une Ferrari pendant un lavage auto à Angers', caption: 'Le prélavage : la mousse décolle la saleté avant le premier contact avec la peinture.' },
      { type: 'h2', text: 'Lavage auto à Angers : à domicile ou en station ?' },
      { type: 'p', text: "Une station lave plus vite et pour moins cher : 7 à 22 € pour un passage de rouleaux. Elle raye aussi davantage, parce que les brosses gardent le sable des voitures précédentes. À domicile, le lavage est fait à la main, avec du matériel réservé à votre voiture, pendant que vous faites autre chose. Tout est mis côte à côte dans [nettoyage à domicile ou station de lavage](/comparatifs/domicile-ou-station-de-lavage)." },
      { type: 'h2', text: 'Quel niveau choisir ?' },
      { type: 'ul', items: [
        "**Votre voiture est entretenue** : le lavage extérieur suffit.",
        "**Elle a passé l'hiver dehors** : le lavage approfondi retire le sel et la boue des passages de roue.",
        "**La peinture accroche sous les doigts, même propre** : c'est de la pollution incrustée, il faut une décontamination complète.",
        "**Vous voulez la lustrer ensuite** : un lavage est obligatoire avant tout [lustrage ou polissage](/prestations/lustrage-polissage).",
      ] },
      { type: 'h2', text: 'Où pouvons-nous laver votre voiture à Angers ?' },
      { type: 'p', text: "Dans une cour, une allée, un parking de résidence ou celui de votre entreprise : il faut un emplacement où l'on peut tourner autour de la voiture. Nous intervenons dans tous les quartiers d'Angers et dans les communes voisines : [Avrillé](/zone-intervention/avrille), [Trélazé](/zone-intervention/trelaze), [Beaucouzé](/zone-intervention/beaucouze), [Les Ponts-de-Cé](/zone-intervention/les-ponts-de-ce) ou [Saint-Barthélemy-d'Anjou](/zone-intervention/saint-barthelemy-danjou). Nous venons avec notre matériel et notre réserve d'eau." },
      { type: 'h2', text: "Intérieur et extérieur le même jour" },
      { type: 'p', text: `Avec la formule [Sortie de Concession](/prestations/nettoyage-interieur-voiture), et seulement avec elle, le lavage extérieur est à −50 % : dès ${eur(PRICE.lavagePromo)} au lieu de ${eur(PRICE.lavage)}. Une citadine propre dedans et dehors, c'est donc à partir de ${eur(PRICE.sortie + PRICE.lavagePromo)}. Les autres gabarits sont sur la page [tarifs](/tarifs).` },
    ],
    faq: [
      {
        question: 'Combien coûte un lavage auto à la main à Angers ?',
        answer: `À partir de ${eur(PRICE.lavage)} pour une citadine, déplacement compris. Le lavage approfondi démarre à ${eur(PRICE.approfondi)}, la décontamination complète à ${eur(PRICE.decontamination)}. Le prix augmente avec la taille du véhicule.`,
      },
      {
        question: 'Le lavage à la main abîme-t-il moins la peinture qu’une station de lavage ?',
        answer: "Oui, c'est tout l'intérêt : un lavage en deux phases (prélavage puis lavage manuel avec des gants et seaux dédiés) limite fortement le risque de micro-rayures, contrairement à certains portiques automatiques dont les brosses accumulent les particules abrasives d'un véhicule à l'autre.",
      },
      {
        question: 'Avez-vous besoin d’un accès à l’eau chez moi ?',
        answer: "Nous venons avec notre propre matériel et notre réserve d'eau : un accès à l'eau de votre domicile n'est pas indispensable, mais reste un plus. Un accès à l'électricité est en revanche nécessaire pour certaines prestations.",
      },
      {
        question: 'Combien de temps dure un lavage extérieur ?',
        answer: "Environ une heure pour un lavage extérieur, et deux heures pour un lavage approfondi ou une décontamination complète. Vous n'avez pas besoin de rester à côté de la voiture.",
      },
      {
        question: 'Que se passe-t-il s’il pleut ?',
        answer: "Nous vous prévenons à l'avance si la pluie est annoncée et nous décalons le créneau, sans frais.",
      },
      {
        question: 'Proposez-vous le lavage extérieur en entreprise, pour une flotte ?',
        answer: "Oui, nous intervenons aussi bien chez les particuliers qu'en entreprise. Pour une flotte de véhicules, consultez notre [espace professionnels](/pro), avec facturation groupée et tarifs dégressifs.",
      },
    ],
    realisations: {
      photos: [
        { src: '/images/exterieur/bmw-m3-lavage-exterieur-angers.jpg', alt: 'BMW M3 après un lavage extérieur à domicile à Angers' },
        { src: '/images/exterieur/ferrari-california-lavage-prestige-angers.jpg', alt: 'Ferrari California après un lavage extérieur prestige à Angers' },
        { src: '/images/exterieur/ferrari-jaune-lavage-mousse-angers.jpg', alt: 'Ferrari jaune pendant le prélavage à la mousse active à Angers' },
      ],
    },
    relatedServices: ['nettoyage-interieur-voiture', 'lustrage-polissage', 'traitement-ceramique'],
    relatedComparatifs: ['domicile-ou-station-de-lavage', 'ou-faire-nettoyer-sa-voiture-angers'],
    relatedArticles: ['micro-rayures-carrosserie-voiture', 'preparer-voiture-hiver', 'frequence-nettoyage-voiture', 'enlever-sel-deneigement-voiture', 'enlever-pollen-voiture'],
  },
  {
    slug: 'lustrage-polissage',
    name: 'Lustrage et polissage',
    leadService: 'Lustrage / polissage',
    h1: 'Lustrage et polissage de carrosserie à Angers',
    metaTitle: `Lustrage et polissage de carrosserie à Angers, dès ${PRICE.minute} €`,
    summary: 'La Clean Compagny lustre ou polit votre carrosserie à domicile : le lustrage ravive la brillance, le polissage efface les micro-rayures.',
    metaDescription:
      'Lustrage et polissage de carrosserie à domicile à Angers. Lustrage minute dès 59 €, lustrage classique dès 150 €, polissage dès 350 €. Devis gratuit.',
    directAnswer:
      "Le lustrage et le polissage de votre carrosserie à Angers sont accessibles dès 59 € pour un lustrage minute, et dès 350 € pour une correction par polissage. La prestation la plus adaptée dépend de l'état réel de votre peinture — nous vous conseillons lors du devis.",
    icon: 'IconSparkle',
    priceLine: 'dès 59 €',
    fromPrice: 59,
    content: [
      { type: 'p', text: "Polissage et lustrage sont souvent confondus, alors qu'ils répondent à des besoins différents : l'un corrige la peinture, l'autre sublime sa brillance sans l'abraser. Le détail complet est dans notre article [polissage ou lustrage, quelle différence ?](/conseils/polissage-ou-lustrage-quelle-difference)" },
      { type: 'h2', text: 'Nos prestations de brillance' },
      { type: 'ul', items: [
        "**Lustrage minute**, à partir de 59 € : notre prestation phare, une finition brillance express qui ravive la peinture sans les heures d'un lustrage complet.",
        "**Lustrage classique**, à partir de 150 € : une finition non abrasive plus poussée, qui ravive l'éclat et comble légèrement les micro-défauts.",
        "**Polissage (correction avancée)**, à partir de 350 € : une opération de correction qui retire une fine couche de vernis pour effacer micro-rayures, hologrammes et traces d'oxydation.",
      ] },
      { type: 'p', text: `Un lavage extérieur, dès ${eur(PRICE.lavage)}, s'ajoute à chaque lustrage : on ne lustre jamais une carrosserie sale, sous peine de rayer la peinture avec sa propre poussière. Pour une citadine, un lustrage minute démarre donc à ${eur(PRICE.minute + PRICE.lavage)} au total.` },
      { type: 'h2', text: 'Quelle prestation pour votre véhicule ?' },
      { type: 'p', text: "Si votre carrosserie est simplement un peu terne mais sans défaut marqué, un lustrage suffit généralement. Si vous voyez des micro-rayures au soleil ou des hologrammes en toile d'araignée sous certains angles, un polissage est nécessaire avant toute finition.{{ Le test de l'ongle et les prix par défaut sont dans [micro-rayures : les reconnaître et les enlever](/conseils/micro-rayures-carrosserie-voiture).}} Dans le doute, nous examinons votre véhicule lors du devis et vous orientons vers la prestation réellement utile." },
      { type: 'p', text: "Le lustrage et le polissage sont aussi la préparation indispensable avant un [traitement céramique](/prestations/traitement-ceramique) : la protection se fige sur l'état actuel de la peinture, mieux vaut donc corriger les défauts avant de protéger." },
    ],
    faq: [
      {
        question: 'Quelle est la différence entre polissage et lustrage ?',
        answer: "Le polissage corrige la peinture en retirant une fine couche de vernis (micro-rayures, hologrammes). Le lustrage est une finition non abrasive qui ravive la brillance sans corriger. Détail complet dans notre article [polissage ou lustrage](/conseils/polissage-ou-lustrage-quelle-difference).",
      },
      {
        question: 'Le lustrage minute convient-il avant une revente ?',
        answer: "Oui, c'est l'une des prestations les plus demandées avant une vente : rapide, abordable (dès 59 €), elle redonne un aspect soigné à la carrosserie sans l'investissement d'un polissage complet. Voir aussi nos conseils pour [préparer sa voiture avant une revente](/conseils/preparer-voiture-revente).",
      },
      {
        question: 'Combien de temps dure l’effet d’un polissage ou d’un lustrage ?',
        answer: "Sans protection complémentaire, l'effet s'estompe progressivement avec les lavages et l'exposition aux UV, en général après quelques mois. Pour une protection qui dure plusieurs années, associez votre polissage à un traitement céramique.",
      },
    ],
    realisations: {
      pairs: [
        {
          before: '/images/lustrage/bmw-x1-rayure-lustrage-angers-avant.jpg',
          after: '/images/lustrage/bmw-x1-rayure-lustrage-angers-apres.jpg',
          alt: 'Rayure sur la portière d’un BMW X1 effacée par un lustrage à domicile',
          caption: 'BMW X1, trace de poteau effacée à domicile',
        },
        {
          before: '/images/lustrage/mini-cooper-lustrage-minute-angers-avant.jpg',
          after: '/images/lustrage/mini-cooper-lustrage-minute-angers-apres.jpg',
          alt: 'Carrosserie de Mini Cooper ravivée par un lustrage minute',
          caption: 'Mini Cooper, lustrage minute',
        },
      ],
      photos: [
        { src: '/images/exterieur/porsche-911-gt3-polissage-showroom-angers.jpg', alt: 'Porsche 911 GT3 après polissage, finition showroom, à Angers' },
        { src: '/images/lustrage/bmw-capot-lustrage-fini-miroir-angers.jpg', alt: 'Carrosserie au fini miroir après un lustrage La Clean Compagny' },
      ],
    },
    relatedServices: ['traitement-ceramique', 'lavage-exterieur-domicile'],
    relatedArticles: ['polissage-ou-lustrage-quelle-difference', 'micro-rayures-carrosserie-voiture', 'traitement-ceramique-vs-cire', 'enlever-fiente-oiseau-voiture'],
  },
  {
    slug: 'traitement-ceramique',
    name: 'Traitement céramique',
    leadService: 'Traitement céramique',
    h1: 'Traitement céramique voiture à Angers',
    metaTitle: 'Traitement céramique voiture à Angers : étapes, durée, prix',
    metaDescription:
      'Traitement céramique voiture à Angers : à quoi ça sert, les étapes, la durée (3 à 5 ans), ce qui fait le prix. Protection posée après préparation, sur devis.',
    summary: 'La Clean Compagny pose une protection céramique sur votre carrosserie, après décontamination et polissage si besoin, pour 3 à 5 ans.',
    directAnswer:
      "Le traitement céramique protège la peinture de votre voiture pendant 3 à 5 ans contre les UV et les salissures, et rend chaque lavage plus rapide. La Clean Compagny le pose à Angers après une vraie préparation de la carrosserie : c'est elle qui fait le prix, toujours établi sur devis après inspection.",
    icon: 'IconShield',
    priceLine: 'sur devis',
    fromPrice: null,
    content: [
      { type: 'h2', text: 'À quoi sert un traitement céramique ?' },
      { type: 'p', text: "Le traitement céramique est une résine à base de silice qui se lie au vernis de la voiture. Une fois durcie, elle forme une couche dure qui repousse l'eau. La poussière et la plupart des salissures ne s'accrochent plus de la même façon : elles glissent au rinçage au lieu de s'incruster." },
      { type: 'ul', items: [
        "**Contre les UV**, l'une des premières causes de ternissement de la peinture.",
        "**Contre les salissures** : fientes, insectes et résine se retirent plus facilement, à condition de ne pas attendre.",
        '**Pour gagner du temps** : le lavage devient plus rapide et plus simple.',
        '**Pour la brillance**, qui reste nette plus longtemps.',
      ] },
      { type: 'h2', text: 'Les étapes, dans l’ordre' },
      { type: 'ol', items: [
        '**Lavage à la main** de toute la carrosserie.',
        '**Décontamination** : on retire le goudron, les résidus ferreux et tout ce qui est incrusté dans le vernis.',
        '**[Polissage](/prestations/lustrage-polissage)**, si la peinture a des micro-rayures ou des hologrammes.',
        '**Dégraissage**, pour que la résine adhère au vernis et à rien d’autre.',
        '**Application** de la céramique, panneau par panneau, puis essuyage.',
        '**Séchage à l’abri** : la voiture ne doit pas prendre la pluie tout de suite après.',
      ] },
      { type: 'note', text: "**Pourquoi la préparation compte autant** : la céramique fige ce qu'elle recouvre. Posée sur une peinture rayée, elle protège les rayures. Nous ne l'appliquons donc jamais sans décontamination, ni sans polissage quand l'état de la carrosserie le demande." },
      { type: 'h2', text: 'Combien de temps dure la protection ?' },
      { type: 'p', text: "Entre 3 et 5 ans, selon l'exposition, le kilométrage et la façon dont la voiture est lavée. Les rouleaux de station et les produits agressifs raccourcissent cette durée. Un lavage doux, au gant, la prolonge." },
      { type: 'h2', text: 'Ce que la céramique ne fait pas' },
      { type: 'p', text: "Elle n'empêche ni les coups de portière, ni les rayures de clé, ni les impacts de gravillons. Elle ne dispense pas de laver la voiture. Et elle ne cache pas une peinture abîmée. Si vous cherchez seulement un éclat pour quelques semaines, une cire suffit : voir [céramique ou cire, que choisir ?](/conseils/traitement-ceramique-vs-cire)" },
      { type: 'h2', text: 'Pour quelles voitures est-ce intéressant ?' },
      { type: 'ul', items: [
        '**Une voiture neuve ou récente**, que vous comptez garder plusieurs années.',
        '**Une voiture qui dort dehors**, en plein soleil ou sous des arbres.',
        '**Une peinture foncée**, où chaque trace se voit.',
        '**Une voiture tout juste polie** : autant protéger le travail qui vient d’être fait.',
      ] },
    ],
    faq: [
      {
        question: 'Combien coûte un traitement céramique ?',
        answer: "Le tarif est toujours établi sur devis, après inspection du véhicule : il dépend de l'état de la peinture, donc du travail de préparation (décontamination, polissage éventuel) avant l'application elle-même.",
      },
      {
        question: 'Combien de temps dure un traitement céramique ?',
        answer: "Entre 3 et 5 ans selon l'entretien et l'utilisation du véhicule (conditions d'exposition, kilométrage, fréquence des lavages). Nous évaluons la durée adaptée à votre usage lors du devis.",
      },
      {
        question: 'Faut-il polir la voiture avant un traitement céramique ?',
        answer: "Si la carrosserie présente des défauts (micro-rayures, hologrammes), oui : la céramique fige l'état actuel de la peinture sous la protection. Nous évaluons ce besoin lors de l'inspection, sans vous faire payer une étape inutile.",
      },
      {
        question: 'Peut-on faire un traitement céramique à domicile ?',
        answer: "Oui, si vous avez un endroit couvert : garage, carport ou parking souterrain. La résine doit être posée et durcir à l'abri de la pluie, de la poussière et du soleil direct. Nous le vérifions avec vous au moment du devis.",
      },
    ],
    realisations: {
      photos: [
        { src: '/images/exterieur/porsche-911-gt3-polissage-showroom-angers.jpg', alt: 'Porsche 911 GT3 après polissage, étape qui précède un traitement céramique' },
        { src: '/images/lustrage/bmw-capot-lustrage-fini-miroir-angers.jpg', alt: 'Capot de BMW au fini miroir, peinture préparée à Angers' },
      ],
    },
    relatedServices: ['lustrage-polissage', 'lavage-exterieur-domicile', 'detailing-automobile'],
    relatedArticles: ['traitement-ceramique-vs-cire', 'polissage-ou-lustrage-quelle-difference', 'micro-rayures-carrosserie-voiture'],
  },
  {
    slug: 'nettoyage-moto',
    name: 'Nettoyage moto',
    h1: 'Nettoyage et detailing moto à Angers',
    metaTitle: `Nettoyage et detailing moto à Angers, à domicile dès ${PRICE.moto} €`,
    summary: 'La Clean Compagny nettoie, décontamine et lustre motos et scooters à domicile, chromes et carbone compris.',
    metaDescription:
      'Nettoyage et detailing moto à domicile à Angers : lavage, décontamination, lustrage, protection. Dès 65 €. Devis rapide, intervention à domicile.',
    directAnswer:
      "Le nettoyage et detailing de votre moto ou scooter à Angers est accessible dès 65 €. Nettoyage complet, décontamination, lustrage de la carrosserie, des pièces chromées et carbone, directement à domicile.",
    icon: 'IconMoto',
    priceLine: 'dès 65 €',
    fromPrice: 65,
    content: [
      { type: 'p', text: "De la citadine électrique au roadster de caractère, chaque moto reçoit le même soin méticuleux que nos voitures. C'est une exclusivité de notre espace Particuliers, pensée pour les passionnés comme pour un usage quotidien." },
      { type: 'h2', text: 'Ce que comprend notre prestation moto' },
      { type: 'p', text: "Nettoyage minutieux jusqu'au moindre recoin, décontamination de la carrosserie, lustrage de la peinture, des pièces chromées et des éléments carbone (échappement, caches), et protection longue durée pour limiter les futurs dépôts. Le tarif, à partir de 65 €, varie ensuite selon le modèle et son état — confirmé lors du devis." },
      { type: 'h2', text: 'Pourquoi un entretien régulier change tout sur une moto' },
      { type: 'p', text: "Une moto est plus exposée qu'une voiture aux projections, à la pluie et aux variations de température : chrome, carbone et peinture s'encrassent vite, et les pièces techniques (chaîne, fourche) méritent une attention particulière lors du nettoyage pour ne pas être agressées par les produits. Nous adaptons systématiquement nos méthodes à chaque matière présente sur votre moto." },
      { type: 'p', text: "Comme pour nos prestations auto, l'intervention se fait directement à domicile, à Angers et dans ses alentours, avec notre propre matériel." },
    ],
    faq: [
      {
        question: 'Le nettoyage moto se fait-il à domicile ?',
        answer: "Oui, exactement comme pour nos prestations auto : nous intervenons directement chez vous ou sur votre lieu de travail, à Angers ou dans une commune voisine, avec tout le matériel nécessaire.",
      },
      {
        question: 'Travaillez-vous sur les pièces carbone et chromées ?',
        answer: "Oui, le lustrage des pièces chromées et des éléments carbone (échappement, caches) fait partie intégrante de notre prestation moto, avec des produits et méthodes adaptés à chaque matière pour ne pas les abîmer.",
      },
      {
        question: 'Proposez-vous aussi le nettoyage moto aux professionnels ?',
        answer: "La prestation moto est une exclusivité de notre espace Particuliers. Pour une flotte de véhicules professionnels (utilitaires, poids lourds, engins), consultez notre espace Pro.",
      },
    ],
    realisations: {
      photos: [
        { src: '/images/moto/bmw-r12-detailing-moto-angers.jpg', alt: 'BMW R12 après un detailing complet à Angers' },
        { src: '/images/moto/enzo-lustrage-moto-bmw-angers.jpg', alt: 'Enzo, gérant de La Clean Compagny, lustre une moto BMW' },
        { src: '/images/moto/bmw-f900-detail-echappement-moto-angers.jpg', alt: 'Échappement carbone de BMW F900 après lustrage' },
      ],
    },
    relatedServices: ['lustrage-polissage', 'nettoyage-interieur-voiture'],
    relatedArticles: ['polissage-ou-lustrage-quelle-difference'],
  },
  {
    slug: 'renovation-optiques',
    name: 'Rénovation des phares',
    leadService: 'Rénovation des phares',
    h1: 'Rénovation des phares à Angers',
    metaTitle: `Rénovation des phares à Angers, à domicile dès ${PRICE.phares} €`,
    summary: 'La Clean Compagny ponce et polit les phares jaunis devant chez vous, en une heure environ, sans démonter les optiques.',
    metaDescription:
      'Rénovation de phares jaunis ou ternes à Angers. Ponçage et polissage des optiques, dès 80 € la paire. Devis rapide, intervention à domicile.',
    directAnswer:
      "La rénovation de vos optiques jaunies ou ternes à Angers est accessible dès 80 € la paire. Ponçage et polissage pour retrouver transparence et sécurité d'éclairage, directement à domicile.",
    icon: 'IconEye',
    priceLine: 'dès 80 €',
    fromPrice: 80,
    content: [
      { type: 'p', text: "Avec le temps et l'exposition aux UV, les optiques en plastique se ternissent et jaunissent : au-delà de l'esthétique, cela réduit réellement la puissance d'éclairage de vos phares, un enjeu de sécurité trop souvent sous-estimé." },
      { type: 'h2', text: 'Trois niveaux de rénovation, selon l’état des optiques' },
      { type: 'p', text: "Notre rénovation optiques se décline en trois niveaux selon le degré de jaunissement ou de ternissure : léger (à partir de 80 € la paire), intermédiaire (à partir de 100 €) et important (à partir de 120 €). Le ponçage progressif puis le polissage retirent la couche oxydée et redonnent une transparence proche du neuf." },
      { type: 'h2', text: 'Pourquoi ne pas attendre' },
      { type: 'p', text: "Plus les optiques sont jaunies, plus le niveau de ponçage nécessaire est important. Agir tôt permet souvent de rester sur une rénovation légère, moins coûteuse et plus rapide. C'est aussi un point que les acheteurs regardent de près : des phares clairs font partie des petits détails qui comptent au moment de [préparer sa voiture pour la revente](/conseils/preparer-voiture-revente)." },
      { type: 'p', text: "La rénovation optiques se combine naturellement avec un [lustrage ou un polissage](/prestations/lustrage-polissage) de la carrosserie, pour un véhicule qui retrouve son éclat dans son ensemble." },
      { type: 'h2', text: 'Kit du commerce ou rénovation professionnelle ?' },
      { type: 'p', text: "Un kit convient à un léger voile jaune, si vous êtes à l'aise avec un ponçage à la main. Sur un phare terne ou opaque, un ponçage irrégulier laisse des rayures qui se voient la nuit. Les prix, les risques et les cas où il faut changer l'optique sont dans [phares jaunis : kit, professionnel ou remplacement ?](/comparatifs/renover-phares-kit-professionnel-ou-remplacement)" },
    ],
    faq: [
      {
        question: 'Combien coûte une rénovation de phares à Angers ?',
        answer: "À partir de 80 € la paire pour un jaunissement léger, 100 € pour un état intermédiaire, et 120 € pour un jaunissement important. Le niveau exact est évalué lors du devis, à partir de l'état réel de vos optiques.",
      },
      {
        question: 'La rénovation est-elle durable ?',
        answer: "Le ponçage et le polissage retirent la couche de plastique oxydée en surface. Pour prolonger le résultat, une protection UV peut être appliquée en complément — nous vous conseillons au cas par cas lors du devis.",
      },
      {
        question: 'Des phares jaunis sont-ils vraiment un problème de sécurité ?',
        answer: "Oui : un plastique oxydé diffuse la lumière au lieu de la projeter nettement, ce qui réduit la portée et la précision de l'éclairage de nuit. C'est un point de contrôle technique régulièrement signalé.",
      },
    ],
    relatedServices: ['lustrage-polissage', 'nettoyage-interieur-voiture'],
    relatedComparatifs: ['renover-phares-kit-professionnel-ou-remplacement'],
    relatedArticles: ['preparer-voiture-revente', 'preparer-voiture-hiver'],
  },
  {
    slug: 'desinfection-ozone',
    name: 'Désinfection à l’ozone',
    h1: 'Désinfection à l’ozone de voiture à Angers',
    metaTitle: `Désinfection à l’ozone de voiture à Angers, dès ${PRICE.ozone} €`,
    metaDescription: `Désinfection à l’ozone de voiture à Angers dès ${PRICE.ozone} € : odeurs de tabac, d’animal ou d’humidité, voiture d’occasion. Déroulé, précautions et résultat attendu.`,
    summary: "La Clean Compagny traite l'habitacle à l'ozone pour neutraliser les odeurs de tabac, d'animal et d'humidité restées dans les tissus et la ventilation.",
    directAnswer: `La désinfection à l'ozone neutralise les odeurs de tabac, d'animal et d'humidité incrustées dans une voiture, y compris dans la ventilation. À Angers, La Clean Compagny la réalise dès ${eur(PRICE.ozone)}, après un nettoyage de l'habitacle. Personne ne reste dans la voiture pendant le traitement, et on l'aère avant de la reprendre.`,
    icon: 'IconLeaf',
    priceLine: 'dès 59 €',
    fromPrice: 59,
    content: [
      { type: 'h2', text: 'Ce que fait réellement l’ozone' },
      { type: 'p', text: "L'ozone est un gaz oxydant, naturellement instable. Il passe partout où l'air circule : tissus, mousses des sièges, moquette, mais aussi le circuit de ventilation et de climatisation, souvent oublié. Il oxyde les molécules responsables des odeurs, agit sur les bactéries et les moisissures, puis redevient de l'oxygène. Il ne laisse ni résidu ni parfum." },
      { type: 'h2', text: 'Comment se passe le traitement ?' },
      { type: 'ol', items: [
        "**Nettoyage d'abord** : on retire la source, cendre, tache ou moquette sale. Sans cela, l'odeur revient.",
        "**Séchage** : l'ozone tient mal sur une moquette humide.",
        "**Traitement** : un générateur tourne dans l'habitacle fermé, vide de tout occupant.",
        '**Aération**, portes ouvertes, avant de reprendre la voiture.',
      ] },
      { type: 'note', text: "**Précaution** : l'ozone est irritant à respirer. Ni adulte, ni enfant, ni animal, ni plante dans la voiture pendant le traitement, et on aère toujours ensuite. C'est nous qui nous en chargeons." },
      { type: 'h2', text: 'Dans quels cas est-ce utile ?' },
      { type: 'table', headers: ['Situation', "Ce que l'ozone apporte", 'À faire avant'], rows: [
        ['Voiture de fumeur', "Neutralise l'odeur restée dans les mousses et la ventilation", '[Dégraisser vitres, plastiques et ciel de toit](/conseils/enlever-odeur-cigarette-voiture)'],
        ['Chien, chat', "Traite l'odeur une fois les poils retirés", '[Enlever les poils](/conseils/enlever-poils-chien-voiture)'],
        ['Fuite, vitre restée ouverte', "Neutralise l'odeur de moisi", "[Trouver l'eau et sécher la moquette](/conseils/enlever-odeur-humidite-voiture)"],
        ['Achat d’occasion', "Repart d'un habitacle sain", 'Un nettoyage intérieur complet'],
      ] },
      { type: 'h2', text: 'Après l’achat d’une voiture d’occasion' },
      { type: 'p', text: "Acheter une voiture d'occasion, c'est aussi hériter de ce que son ancien propriétaire y a laissé : odeurs, poils, poussière dans les gaines de ventilation. Un parfum de garage peut les masquer le jour de l'essai, et tout ressort une semaine plus tard, au soleil." },
      { type: 'p', text: `La bonne combinaison dans ce cas : un [nettoyage intérieur complet](/prestations/nettoyage-interieur-voiture), dès ${eur(PRICE.sortie)}, puis l'ozone, dès ${eur(PRICE.ozone)}. Vous vous appropriez la voiture une bonne fois, au lieu de vivre avec l'odeur de quelqu'un d'autre. Pour comprendre d'où vient une odeur précise, commencez par [enlever une mauvaise odeur dans une voiture](/conseils/enlever-mauvaise-odeur-voiture).` },
      { type: 'h2', text: 'Ce que l’ozone ne fait pas' },
      { type: 'p', text: "Il ne détache pas, il ne sèche pas et il ne répare pas une fuite. Sur une voiture fumée pendant des années, il réduit fortement l'odeur sans toujours l'effacer en une fois. Et si l'odeur vient d'un problème mécanique (liquide de refroidissement, essence, embrayage), il faut un garage." },
    ],
    faq: [
      {
        question: 'Combien coûte une désinfection à l’ozone à Angers ?',
        answer: `Dès ${eur(PRICE.ozone)} pour l'habitacle. Avec un nettoyage intérieur Coup de Propre, comptez dès ${eur(PRICE.coup + PRICE.ozone)} pour une citadine, déplacement compris.`,
      },
      {
        question: 'Le traitement est-il dangereux ?',
        answer: "L'ozone est irritant pour les poumons : personne, ni animal, ne doit rester dans la voiture pendant le traitement. Une fois le véhicule aéré, il n'y a plus de risque : l'ozone redevient de l'oxygène et ne laisse aucun résidu.",
      },
      {
        question: 'L’ozone suffit-il sans nettoyage ?',
        answer: "Rarement. Il neutralise l'odeur présente, mais une tache, de la cendre ou une moquette humide la recréent. Le nettoyage passe toujours en premier.",
      },
      {
        question: 'Faut-il le faire après l’achat d’une occasion ?',
        answer: "C'est conseillé si vous sentez une odeur, ou si vous ne savez pas comment la voiture a été utilisée. Faites-le en même temps qu'un nettoyage intérieur complet, avant d'installer un siège enfant par exemple.",
      },
    ],
    relatedServices: ['nettoyage-interieur-voiture', 'nettoyage-canape-matelas'],
    relatedArticles: ['enlever-mauvaise-odeur-voiture', 'enlever-odeur-cigarette-voiture', 'enlever-odeur-humidite-voiture', 'nettoyer-vomi-voiture'],
  },
  {
    slug: 'nettoyage-canape-matelas',
    textile: true,
    name: 'Nettoyage textile à domicile (canapé, matelas, tapis)',
    h1: 'Nettoyage textile à domicile à Angers : canapé, fauteuil, matelas et tapis',
    metaTitle: 'Nettoyage canapé, matelas, tapis à domicile à Angers',
    summary: 'La Clean Compagny nettoie canapés, fauteuils, matelas et tapis chez vous, par injection-extraction, sans rien transporter.',
    metaDescription:
      'Nettoyage de canapé, fauteuil, matelas et tapis à domicile à Angers : taches, odeurs, injection-extraction sur place. Prix fixé sur photo avant de venir.',
    directAnswer:
      "La Clean Compagny nettoie votre canapé, votre matelas ou vos tapis chez vous, à Angers et dans ses alentours, par injection-extraction. Les taches sont traitées une à une, puis tout le textile est nettoyé en profondeur. Le prix est fixé sur photo, avant tout déplacement.",
    icon: 'IconStar',
    priceLine: 'sur devis',
    fromPrice: null,
    content: [
      { type: 'p', text: "Les sièges de voiture nous ont appris à traiter les tissus les plus sales. Nous utilisons les mêmes machines et les mêmes gestes pour les textiles de la maison : une solution est injectée dans les fibres, puis aspirée aussitôt avec la saleté." },
      { type: 'h2', text: 'Quelle méthode pour quel textile ?' },
      { type: 'table', headers: ['Textile', 'Ce que nous traitons', 'Séchage', 'En savoir plus'], rows: [
        ['Canapé, fauteuil', 'Taches, accoudoirs grisés, poils, odeurs', 'Quelques heures', '[Nettoyage de canapé](/prestations/nettoyage-canape)'],
        ['Matelas', 'Urine, transpiration, auréoles', 'Plusieurs heures, prêt le soir en général', '[Nettoyage de matelas](/prestations/nettoyage-matelas)'],
        ['Tapis, moquette', 'Zones de passage, boue, café, animaux', 'Quelques heures', '[Nettoyage de tapis](/prestations/nettoyage-tapis)'],
      ] },
      { type: 'h2', text: 'Comment est fixé le prix ?' },
      { type: 'p', text: "Sur photo, avant de venir. Trois choses comptent : la taille, la matière et l'état des taches. Vous connaissez le montant avant de vous engager, et il n'y a pas de frais de déplacement à Angers et dans ses alentours. Si vous pensez louer une machine, comparez d'abord : [shampouineuse louée ou professionnel ?](/comparatifs/shampouineuse-ou-professionnel-canape)" },
      { type: 'h2', text: 'Ce que nous nettoyons' },
      { type: 'ul', items: [
        "**Canapé en tissu ou en microfibre** : assise, dossier, accoudoirs et coussins, avec un traitement ciblé des taches avant le shampouinage complet. Détails sur notre page [nettoyage de canapé à Angers](/prestations/nettoyage-canape).",
        "**Fauteuils et chaises rembourrées** : même méthode, idéal avant une réception ou après un déménagement.",
        "**Matelas** : nettoyage de surface en profondeur et traitement des taches et des odeurs, pour un couchage plus sain. Voir le [nettoyage de matelas à domicile](/prestations/nettoyage-matelas).",
        "**Tapis** : les fibres sont nettoyées sur place, sans avoir à déplacer le tapis jusqu'à un pressing. Voir le [nettoyage de tapis à Angers](/prestations/nettoyage-tapis).",
      ] },
      { type: 'h2', text: 'Comment se passe le nettoyage d’un canapé à domicile ?' },
      { type: 'p', text: "Vous nous envoyez une ou deux photos du canapé, du fauteuil ou du tapis avec les taches à traiter : nous vous donnons un devis précis. Le jour J, nous testons d'abord le produit sur une zone discrète, traitons les taches une à une, puis nettoyons tout le textile en profondeur. Le canapé reste légèrement humide quelques heures ; aérer la pièce accélère le séchage." },
      { type: 'p', text: "Vous pouvez aussi grouper avec le nettoyage intérieur de votre voiture le même jour : un seul déplacement pour la maison et la voiture. Voir notre [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture)." },
    ],
    faq: [
      {
        question: 'Nettoyez-vous vraiment les canapés, fauteuils, matelas et tapis, pas seulement les voitures ?',
        answer: "Oui, c'est une prestation à part entière, réalisée avec les mêmes méthodes professionnelles que pour nos selleries automobiles. Plusieurs de nos avis clients en parlent directement.",
      },
      {
        question: 'Pouvez-vous enlever une tache ancienne, déjà sèche ?',
        answer: "Dans la majorité des cas, oui : notre méthode d'extraction en profondeur permet de traiter des taches incrustées depuis un moment. Le résultat dépend toutefois de la nature de la tache et du textile — nous restons honnêtes sur ce point lors du devis.",
      },
      {
        question: 'Combien de temps le canapé met-il à sécher ?',
        answer: "En général quelques heures, selon le tissu, l'épaisseur de l'assise et l'aération de la pièce. Ouvrir une fenêtre ou mettre le chauffage accélère le séchage. Vous pouvez vous asseoir dessus une fois le tissu sec au toucher.",
      },
      {
        question: 'Intervenez-vous en dehors d’Angers pour un canapé ?',
        answer: "Oui, à Angers et dans ses alentours, comme pour les voitures : Trélazé, Avrillé, Saint-Barthélemy-d'Anjou, Les Ponts-de-Cé, Beaucouzé et les communes voisines.",
      },
      {
        question: 'Combien coûte le nettoyage d’un canapé, d’un fauteuil, d’un matelas ou d’un tapis ?',
        answer: "Le tarif est établi sur devis, selon la taille, la matière et l'état du textile à traiter. Contactez-nous avec quelques précisions (type de canapé, fauteuil, matelas ou tapis, taches à traiter) pour recevoir une estimation rapide.",
      },
    ],
    relatedServices: ['nettoyage-canape', 'nettoyage-matelas', 'nettoyage-tapis'],
  },
  ...TEXTILE_AND_DETAILING_PAGES,
]

export function getServicePage(slug) {
  return SERVICE_PAGES.find((s) => s.slug === slug)
}
