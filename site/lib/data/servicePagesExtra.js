// Pages /prestations/[service] ajoutées en décembre 2026 (audit SEO/GEO) :
// - une page par textile (canapé, matelas, tapis) : la page groupée
//   « canapé, fauteuil, matelas et tapis » ne sortait qu'au-delà de la 50e
//   place sur chacune de ces requêtes (Search Console). Chaque page a son
//   propre contenu (méthode, séchage, cas fréquents) : pas de simple
//   changement de mot.
// - une page « detailing automobile » : « detailing angers » et « detailing
//   auto angers » sortaient vers la 80e-90e place, faute de page dédiée.
// Même règle que lib/data/servicePages.js : aucun prix inventé. Les textiles
// restent sur devis ; les prix du detailing viennent de lib/data/pricing.js.

import { PRICE } from './priceText'

const TEXTILE_ZONE =
  "Nous intervenons à domicile à Angers et dans ses alentours : Trélazé, Avrillé, Saint-Barthélemy-d'Anjou, Les Ponts-de-Cé, Bouchemaine, Beaucouzé, Verrières-en-Anjou et les communes voisines. Voir notre [zone d'intervention](/zone-intervention)."

export const TEXTILE_AND_DETAILING_PAGES = [
  {
    slug: 'nettoyage-canape',
    textile: true,
    name: 'Nettoyage de canapé et fauteuil',
    h1: 'Nettoyage de canapé et fauteuil à domicile à Angers',
    metaTitle: 'Nettoyage canapé à domicile à Angers (tissu, microfibre)',
    summary: 'La Clean Compagny shampouine votre canapé sur place, par injection-extraction, et traite chaque tache une par une.',
    reviewers: ['lucas maudemain', 'victor fourreau'],
    metaDescription:
      'Nettoyage de canapé et fauteuil à domicile à Angers : taches, odeurs, shampouinage et extraction en profondeur. Devis sur photo, intervention chez vous.',
    directAnswer:
      "La Clean Compagny nettoie votre canapé ou votre fauteuil directement chez vous, à Angers et dans ses alentours : traitement des taches une à une, puis shampouinage et extraction en profondeur du tissu. Le tarif est établi sur devis, à partir d'une ou deux photos, selon la taille, la matière et l'état du canapé.",
    icon: 'IconStar',
    priceLine: 'sur devis',
    fromPrice: null,
    content: [
      { type: 'p', text: "Un canapé s'encrasse sans qu'on le voie : poussière, sébum sur les accoudoirs et l'appui-tête, miettes dans les coutures, taches de boisson, poils d'animaux. Un passage d'aspirateur ne retire que la surface. Le nettoyage par injection-extraction que nous utilisons va chercher la saleté logée dans les fibres et dans la mousse, là où se fixent aussi les odeurs." },
      { type: 'h2', text: 'Notre méthode pour nettoyer un canapé en tissu' },
      { type: 'ul', items: [
        "**Inspection et test** : on vérifie l'étiquette d'entretien (le [code W, S, WS ou X](/conseils/nettoyer-canape-tissu)) et on teste le produit sur une zone cachée (dessous d'un coussin, arrière du dossier) pour s'assurer que la couleur ne bouge pas.",
        "**Aspiration complète** : assise, dossier, coutures, dessous des coussins et structure, pour retirer la saleté sèche et les poils avant de mouiller le tissu.",
        "**Détachage ciblé** : chaque tache est traitée avec le produit adapté à sa nature (boisson, gras, encre, urine) avant le nettoyage global.",
        "**Shampouinage et extraction** : une solution de nettoyage est injectée dans le tissu puis aspirée aussitôt avec la saleté dissoute. On laisse le moins d'eau possible dans la mousse.",
        "**Finition** : brossage du tissu pour redresser les fibres et désodorisation si besoin.",
      ] },
      { type: 'h2', text: 'Quels canapés et fauteuils nettoyons-nous ?' },
      { type: 'p', text: "Canapés droits ou d'angle, méridiennes, canapés convertibles, fauteuils, poufs et chaises rembourrées, en tissu, en microfibre ou en velours synthétique. Pour le cuir, on parle de nettoyage et de nourrissage plutôt que de shampouinage : la méthode est différente et nous l'évaluons au cas par cas lors du devis. Les tissus très fragiles (soie, certains velours naturels, lin non traité) peuvent ne pas supporter l'humidité : nous vous le disons avant de commencer." },
      { type: 'h2', text: 'Les cas les plus fréquents' },
      { type: 'ul', items: [
        "**Enfants et taches de repas** : jus, chocolat, compote. La plupart partent bien si elles n'ont pas été frottées avec un produit ménager inadapté.",
        "**Chat ou chien sur le canapé** : poils incrustés et odeur. Les poils sont retirés avant le nettoyage, l'odeur est traitée à la source.",
        "**Accoudoirs et appuie-tête grisés** : c'est du gras corporel. Il part avec un prétraitement spécifique avant l'extraction.",
        "**Avant de vendre ou après un déménagement** : un canapé propre se vend mieux et plus vite.",
      ] },
      { type: 'h2', text: 'Combien de temps pour sécher ?' },
      { type: 'p', text: "En général quelques heures, selon l'épaisseur de l'assise, le tissu et l'aération de la pièce. Ouvrez une fenêtre ou chauffez légèrement : le séchage va plus vite. On peut se rasseoir dès que le tissu est sec au toucher." },
      { type: 'h2', text: 'Prix et zone d’intervention' },
      { type: 'p', text: "Le prix dépend du nombre de places, de la matière et de l'état du canapé : il est fixé sur devis, avant de venir, à partir de photos. Si vous hésitez avec une machine de location, les coûts réels sont dans [shampouineuse ou professionnel ?](/comparatifs/shampouineuse-ou-professionnel-canape) Vous pouvez grouper avec le [nettoyage de votre matelas](/prestations/nettoyage-matelas), de vos [tapis](/prestations/nettoyage-tapis) ou avec le [nettoyage intérieur de votre voiture](/prestations/nettoyage-interieur-voiture) le même jour, en un seul déplacement." },
      { type: 'p', text: TEXTILE_ZONE },
    ],
    faq: [
      {
        question: 'Combien coûte le nettoyage d’un canapé à Angers ?',
        answer: "Le tarif est établi sur devis, selon le nombre de places, la matière et l'état du canapé. Envoyez une ou deux photos avec les taches à traiter : vous recevez un prix précis avant l'intervention, sans surprise le jour J.",
      },
      {
        question: 'Peut-on nettoyer un canapé dont les housses ne se déhoussent pas ?',
        answer: "Oui, c'est justement l'intérêt du nettoyage par injection-extraction : le tissu est nettoyé en place, sans démonter ni déhousser le canapé.",
      },
      {
        question: 'Est-ce que toutes les taches partent ?',
        answer: "La grande majorité des taches de la vie courante partent. Une tache très ancienne, décolorée par un produit ménager ou une brûlure ne peut pas toujours disparaître complètement : nous vous le disons honnêtement lors du devis.",
      },
      {
        question: 'Faut-il être présent pendant le nettoyage du canapé ?',
        answer: "Il faut que quelqu'un nous ouvre et nous donne accès à une prise électrique et à un point d'eau. Comptez en général une à deux heures pour un canapé, selon sa taille et son état.",
      },
    ],
    realisations: {
      pairs: [],
      photos: [
        { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Tapis de voiture brossé à la main par La Clean Compagny, à Angers' },
      ],
    },
    relatedServices: ['nettoyage-matelas', 'nettoyage-tapis', 'nettoyage-canape-matelas'],
    relatedComparatifs: ['shampouineuse-ou-professionnel-canape'],
    relatedArticles: ['nettoyer-canape-tissu', 'tache-urine-matelas'],
  },
  {
    slug: 'nettoyage-matelas',
    textile: true,
    name: 'Nettoyage de matelas',
    h1: 'Nettoyage de matelas à domicile à Angers',
    metaTitle: 'Nettoyage de matelas à domicile à Angers : taches, odeurs',
    summary: "La Clean Compagny nettoie votre matelas dans la chambre, à faible humidité : taches d'urine, auréoles et odeurs.",
    reviewers: ['Hugo Ferrault', 'victor fourreau'],
    metaDescription:
      'Nettoyage de matelas à domicile à Angers : taches, auréoles, odeurs, acariens en surface. Méthode à faible humidité, devis sur photo, intervention chez vous.',
    directAnswer:
      "La Clean Compagny nettoie votre matelas chez vous, à Angers et dans ses alentours : aspiration en profondeur, traitement des taches et des auréoles, puis nettoyage par extraction à faible humidité pour que le matelas sèche vite. Le prix est établi sur devis, selon la taille du matelas et son état.",
    icon: 'IconLeaf',
    priceLine: 'sur devis',
    fromPrice: null,
    content: [
      { type: 'p', text: "On passe environ un tiers de sa vie dans son lit, et un matelas ne se lave pas en machine. Transpiration, peaux mortes, poussière, accidents de nuit des enfants ou des animaux : avec le temps, il se charge de taches jaunes, d'auréoles et d'odeurs. Un nettoyage professionnel lui redonne un aspect et une odeur sains, sans avoir à le sortir de la chambre." },
      { type: 'h2', text: 'Comment nous nettoyons un matelas' },
      { type: 'ul', items: [
        "**Aspiration en profondeur** des deux faces quand c'est possible, des coutures et des bords, là où s'accumulent la poussière et les peaux mortes.",
        "**Traitement des taches** une à une, avec un produit adapté à leur origine (transpiration, urine, sang, boisson).",
        "**Extraction à faible humidité** : un matelas est épais, il ne doit pas être détrempé. On injecte peu de solution et on aspire aussitôt pour limiter l'eau laissée dans la mousse.",
        "**Désodorisation** si nécessaire, puis aération de la pièce pour accélérer le séchage.",
      ] },
      { type: 'h2', text: 'Quand faire nettoyer son matelas ?' },
      { type: 'ul', items: [
        "**Taches d'urine** (enfant en apprentissage de la propreté, animal) : plus elles sont traitées tôt, mieux elles partent, odeur comprise.",
        "**Auréoles jaunes** de transpiration sur un matelas de quelques années.",
        "**Avant l'arrivée d'un bébé**, ou pour rafraîchir un matelas d'appoint ou de location saisonnière.",
        "**Déménagement ou état des lieux** : un matelas propre dans un meublé évite les litiges.",
      ] },
      { type: 'h2', text: 'Ce qu’il faut savoir sur le séchage' },
      { type: 'p', text: "Comptez plusieurs heures de séchage, davantage pour un matelas épais ou une pièce peu aérée. Nous vous conseillons de faire intervenir le nettoyage le matin et d'ouvrir la fenêtre : le lit est en général utilisable le soir même. Ne remettez pas de draps tant que la surface n'est pas sèche au toucher." },
      { type: 'h2', text: 'Ce que nous ne promettons pas' },
      { type: 'p', text: "Un nettoyage de surface ne remplace pas un matelas en fin de vie : s'il est affaissé, déformé ou moisi à cœur, le remplacer reste la bonne solution, et nous vous le dirons. Certaines auréoles très anciennes peuvent s'atténuer sans disparaître complètement." },
      { type: 'h2', text: 'Prix et zone d’intervention' },
      { type: 'p', text: "Le tarif dépend de la taille (1 ou 2 places, grand lit), du nombre de faces à traiter et de l'état du matelas : il est fixé sur devis, avant l'intervention, à partir de photos. Il est souvent intéressant de grouper avec le [nettoyage de canapé](/prestations/nettoyage-canape) ou de [tapis](/prestations/nettoyage-tapis), en un seul passage." },
      { type: 'p', text: TEXTILE_ZONE },
    ],
    faq: [
      {
        question: 'Combien coûte le nettoyage d’un matelas à Angers ?',
        answer: "Le prix est établi sur devis selon la taille du matelas, le nombre de faces et son état. Envoyez une photo des taches : vous recevez un tarif précis avant l'intervention.",
      },
      {
        question: 'Peut-on enlever une tache d’urine sur un matelas ?',
        answer: "Oui, dans la plupart des cas, l'odeur comprise, surtout si la tache est récente. Une tache ancienne peut laisser une légère trace de couleur même une fois l'odeur traitée.",
      },
      {
        question: 'Le matelas est-il utilisable le soir même ?',
        answer: "En général oui, si le nettoyage a lieu le matin et que la pièce est aérée. Le temps de séchage dépend de l'épaisseur du matelas et de la température.",
      },
      {
        question: 'Le nettoyage élimine-t-il les acariens ?',
        answer: "Il retire une grande partie de ce qui les nourrit (peaux mortes, poussière) en surface et dans les premiers centimètres. Il ne remplace pas une housse anti-acariens ni un traitement médical si vous êtes allergique : demandez conseil à votre médecin.",
      },
    ],
    relatedServices: ['nettoyage-canape', 'nettoyage-tapis', 'nettoyage-canape-matelas'],
    relatedComparatifs: ['shampouineuse-ou-professionnel-canape'],
    relatedArticles: ['tache-urine-matelas', 'matelas-jauni-transpiration', 'nettoyer-canape-tissu'],
  },
  {
    slug: 'nettoyage-tapis',
    textile: true,
    name: 'Nettoyage de tapis',
    h1: 'Nettoyage de tapis et moquette à domicile à Angers',
    metaTitle: 'Nettoyage de tapis à domicile à Angers, sans pressing',
    summary: 'La Clean Compagny nettoie vos tapis et moquettes là où ils sont, sans transport jusqu’à un pressing.',
    reviewers: ['Julie Richou', 'Tristan Liau'],
    metaDescription:
      'Nettoyage de tapis et moquette chez vous à Angers : taches, poils, odeurs, shampouinage et extraction sur place, sans transport au pressing. Devis sur photo.',
    directAnswer:
      "La Clean Compagny nettoie vos tapis et moquettes sur place, à domicile, à Angers et dans ses alentours : aspiration en profondeur, détachage, puis shampouinage et extraction. Pas de tapis à rouler ni à porter jusqu'à un pressing. Le prix est fixé sur devis selon la surface, la matière et l'état.",
    icon: 'IconSparkle',
    priceLine: 'sur devis',
    fromPrice: null,
    content: [
      { type: 'p', text: "Un tapis retient tout ce qui tombe au sol : terre, sable, poils, miettes, et ce que les chaussures ramènent de dehors. Les fibres se tassent, les couleurs ternissent et les zones de passage deviennent grises. Nous le nettoyons là où il est, avec le même matériel d'injection-extraction que pour les moquettes de voiture." },
      { type: 'h2', text: 'Notre méthode, sur place' },
      { type: 'ul', items: [
        "**Aspiration lourde et brossage** pour faire remonter la saleté sèche et les poils incrustés au cœur des fibres.",
        "**Détachage** des taches de vin, café, boue ou accidents d'animaux avec un produit adapté.",
        "**Shampouinage et extraction** : la solution est injectée puis aspirée avec la saleté, zone par zone.",
        "**Peignage des fibres** pour un séchage homogène et un aspect régulier.",
      ] },
      { type: 'h2', text: 'Tapis, moquettes et textiles que nous traitons' },
      { type: 'p', text: "Tapis de salon et de chambre en fibres synthétiques ou en laine, tapis de couloir, moquettes de pièces et d'escaliers, ainsi que les tapis de bureaux et de locaux professionnels. Les tapis anciens, faits main ou en soie, ou dont les couleurs risquent de dégorger, demandent une prise en charge spécialisée en atelier : nous vous le disons dès le devis plutôt que de prendre un risque." },
      { type: 'h2', text: 'Pourquoi le faire à domicile ?' },
      { type: 'ul', items: [
        "**Pas de manutention** : un grand tapis est lourd et encombrant à transporter.",
        "**Pas d'attente** : pas de dépôt ni de retrait au pressing, le tapis est traité dans la journée.",
        "**Un seul déplacement** pour le tapis, le [canapé](/prestations/nettoyage-canape), le [matelas](/prestations/nettoyage-matelas) ou même votre [voiture](/prestations/nettoyage-interieur-voiture).",
      ] },
      { type: 'h2', text: 'Séchage' },
      { type: 'p', text: "Comptez quelques heures selon l'épaisseur des fibres, la température et l'aération. Évitez de marcher dessus avec des chaussures tant qu'il est humide, et ne remettez pas les meubles lourds directement dessus avant qu'il soit sec." },
      { type: 'p', text: TEXTILE_ZONE },
    ],
    faq: [
      {
        question: 'Combien coûte le nettoyage d’un tapis à Angers ?',
        answer: "Le tarif est établi sur devis selon la surface, la matière, l'épaisseur et l'état du tapis. Envoyez ses dimensions et une photo : vous recevez un prix avant l'intervention.",
      },
      {
        question: 'Nettoyez-vous les moquettes de maison ou de bureau ?',
        answer: "Oui, chambres, couloirs, escaliers et bureaux. Pour un local professionnel, l'intervention peut se faire en dehors de vos horaires d'ouverture, sur devis.",
      },
      {
        question: 'Pouvez-vous nettoyer un tapis en laine ?',
        answer: "Oui, la laine se nettoie bien avec un produit adapté et peu d'humidité. Pour un tapis ancien, fait main ou en soie, nous vous orienterons plutôt vers un atelier spécialisé.",
      },
    ],
    realisations: {
      pairs: [
        {
          before: '/images/avant-apres/nettoyage-tapis-peugeot-angers-avant.jpg',
          after: '/images/avant-apres/nettoyage-tapis-peugeot-angers-apres.jpg',
          alt: 'Tapis textile nettoyé par injection-extraction à Angers',
          caption: 'Même méthode d’extraction, ici sur un tapis de voiture',
        },
      ],
      photos: [
        { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Tapis de voiture brossé à la main par La Clean Compagny, à Angers' },
      ],
    },
    relatedServices: ['nettoyage-canape', 'nettoyage-matelas', 'nettoyage-canape-matelas'],
    relatedComparatifs: ['shampouineuse-ou-professionnel-canape'],
    relatedArticles: ['nettoyer-canape-tissu'],
  },
  {
    slug: 'detailing-automobile',
    name: 'Detailing automobile',
    h1: 'Detailing automobile à Angers, à domicile',
    metaTitle: 'Detailing auto à Angers : polissage, céramique, intérieur',
    summary: `La Clean Compagny remet votre voiture en état dans le détail : décontamination, lustrage dès ${PRICE.minute} €, polissage, céramique, phares et habitacle.`,
    metaDescription:
      'Detailing automobile à Angers, à domicile : décontamination, lustrage, polissage, traitement céramique, rénovation des phares et intérieur. Lustrage dès 59 €.',
    directAnswer:
      "Le detailing automobile, c'est la remise en état esthétique complète d'un véhicule, bien au-delà d'un lavage : décontamination de la carrosserie, lustrage ou polissage, protection céramique, rénovation des phares et nettoyage minutieux de l'habitacle. La Clean Compagny le réalise à domicile à Angers et dans ses alentours, avec un lustrage minute dès 59 € et un polissage (correction avancée) dès 350 €.",
    icon: 'IconSparkle',
    priceLine: 'dès 59 €',
    fromPrice: 59,
    content: [
      { type: 'p', text: "Un lavage rend une voiture propre. Le detailing la remet en état. La différence se voit au soleil : une peinture décontaminée et polie n'a plus de voile ni de micro-rayures en toile d'araignée, les phares ne sont plus jaunes, les plastiques intérieurs retrouvent leur teinte d'origine. C'est le travail que nous faisons au quotidien sur des véhicules de tous les jours comme sur des voitures de prestige (BMW M, Porsche, Ferrari), chez nos clients et pour des concessions angevines." },
      { type: 'h2', text: 'Les étapes d’un detailing complet' },
      { type: 'table', headers: ['Étape', 'Ce que ça fait', 'Tarif indicatif'], rows: [
        ['Décontamination', 'Retire goudron, résidus ferreux et pollution incrustés dans le vernis', 'dès 100 €'],
        ['Lustrage minute', 'Ravive la brillance entre deux entretiens', 'dès 59 €'],
        ['Lustrage Express / Finition', 'Brillance et profondeur, décontamination comprise', 'dès 150 € / dès 250 €'],
        ['Polissage (correction avancée)', 'Efface micro-rayures et hologrammes', 'dès 350 €'],
        ['Traitement céramique', 'Protège la peinture sur la durée, effet perlant', 'sur devis'],
        ['Rénovation des phares', 'Optiques jaunis rendus transparents (la paire)', 'dès 80 €'],
        ['Intérieur Sortie de Concession', 'Habitacle remis à neuf, lavage extérieur à −50 % en option', 'dès 179 €'],
      ] },
      { type: 'p', text: "Les prix sont des prix de départ : ils dépendent du gabarit du véhicule et de l'état réel de la peinture, confirmés avant l'intervention. Toute la grille est sur notre page [tarifs](/tarifs), avec le total par type de véhicule." },
      { type: 'h2', text: 'Par où commencer ?' },
      { type: 'ul', items: [
        "**Peinture terne ou rayée au soleil** : un [lustrage ou un polissage](/prestations/lustrage-polissage). Pour comprendre la différence : [polissage ou lustrage, que choisir ?](/conseils/polissage-ou-lustrage-quelle-difference)",
        "**Voiture neuve ou tout juste polie** : la protéger avec un [traitement céramique](/prestations/traitement-ceramique), qui facilite ensuite chaque lavage.",
        "**Phares jaunis ou opaques** : une [rénovation des phares](/prestations/renovation-optiques) améliore l'esthétique et l'éclairage.",
        "**Habitacle fatigué** : le [nettoyage intérieur](/prestations/nettoyage-interieur-voiture) en formule Sortie de Concession.",
        "**Revente ou restitution LOA / LLD** : le combo intérieur + lustrage donne le meilleur rapport effet / prix.",
      ] },
      { type: 'h2', text: 'Du detailing à domicile, vraiment ?' },
      { type: 'p', text: "Oui. Nous venons avec le matériel (machines de polissage, éclairage d'inspection, produits, eau si besoin) et travaillons chez vous ou sur votre lieu de travail. Pour un polissage, il faut idéalement un endroit à l'abri du soleil direct et de la pluie, comme un garage, un carport ou un parking couvert : nous le validons avec vous au moment du devis." },
      { type: 'h2', text: 'Detailing à Angers et alentours' },
      { type: 'p', text: "Nous intervenons dans tout Angers et dans ses alentours : Trélazé, Avrillé, Les Ponts-de-Cé, Saint-Barthélemy-d'Anjou, Bouchemaine, Beaucouzé et les communes voisines, sans frais de déplacement. Pour un simple entretien, voir notre [nettoyage de voiture à domicile à Angers](/)." },
    ],
    faq: [
      {
        question: 'Quelle est la différence entre un nettoyage et un detailing ?',
        answer: "Un nettoyage rend le véhicule propre. Un detailing corrige et protège : décontamination, lustrage ou polissage de la peinture, traitement céramique, rénovation des phares et habitacle traité dans les moindres recoins.",
      },
      {
        question: 'Combien coûte un detailing complet à Angers ?',
        answer: "Cela dépend des étapes choisies et du véhicule : un lustrage minute démarre à 59 €, un polissage (correction avancée) à 350 € pour une citadine, le traitement céramique est sur devis. Nous vous proposons la combinaison utile après avoir vu la peinture, sans vous vendre plus que nécessaire.",
      },
      {
        question: 'Combien de temps dure un detailing ?',
        answer: "De moins d'une heure pour un lustrage minute à une journée ou plus pour un polissage suivi d'un traitement céramique. La durée est donnée au devis.",
      },
      {
        question: 'Faut-il un garage pour un polissage à domicile ?',
        answer: "C'est préférable : le polissage se fait à l'abri du soleil direct et de la pluie. Un carport ou un parking couvert convient aussi. Nous en parlons avec vous au moment du devis.",
      },
    ],
    realisations: {
      pairs: [],
      photos: [
        { src: '/images/exterieur/porsche-911-gt3-polissage-showroom-angers.jpg', alt: 'Porsche 911 GT3 rouge après un polissage, detailing à Angers' },
        { src: '/images/lustrage/mini-phare-aile-lustrage-angers.jpg', alt: 'Reflet sur un phare rénové après un detailing à Angers' },
      ],
    },
    relatedServices: ['lustrage-polissage', 'traitement-ceramique', 'renovation-optiques'],
  },
]
