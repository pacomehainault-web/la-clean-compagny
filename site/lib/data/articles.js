import { PRICE, eur } from './priceText'
import { PLANNED_ARTICLES } from './articlesPlanned'
import { isPublished, publishTime } from '@/lib/published'
import { getPair } from './beforeAfter'

// Articles de /conseils. `content` : blocs typés rendus par
// components/ContentBlocks.js, avec liens internes au format Markdown
// `[ancre descriptive](/chemin)` et gras `**mot**` directement dans le texte.
//
// Règles de cette rubrique (voir aussi lib/data/clusters.js) :
// - un article = une question. Une page qui vend (tarifs, comparatifs,
//   prestations) ne doit jamais avoir un article qui vise la même requête :
//   quatre anciens articles ont été fusionnés dans ces pages le 25/12/2026
//   (redirections dans next.config.mjs) ;
// - `quickAnswers` : la réponse en deux ou trois phrases, en tête d'article.
//   C'est ce que Google et les IA reprennent ;
// - chaque article renvoie vers le pilier de sa grappe, une autre page service
//   et l'accueil, avec une ancre qui dit où mène le lien ;
// - `image` : `{ pair: id }` (lib/data/beforeAfter.js) ou `{ src, alt }` ;
// - `updatedDate` : seulement quand le texte change vraiment.
const PUBLISHED_ARTICLES = [
  {
    slug: 'enlever-mauvaise-odeur-voiture',
    title: 'Comment enlever une mauvaise odeur dans une voiture (tabac, humidité, animal) ?',
    metaTitle: 'Enlever une mauvaise odeur dans une voiture : la méthode',
    excerpt:
      "Tabac, humidité, animal de compagnie : les odeurs tenaces s'incrustent dans les tissus et la ventilation. Voici ce qui fonctionne vraiment, et ce qui ne fait que masquer le problème.",
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '5 min',
    metaDescription:
      "Comment enlever une mauvaise odeur dans une voiture (tabac, humidité, animal) ? Trouver la source, nettoyer dans l'ordre, et quand passer à l'ozone.",
    image: { pair: 2 },
    // Réponses directes en tête d'article (requêtes longues vues dans Search Console)
    quickAnswers: [
      {
        question: 'Comment enlever une mauvaise odeur dans une voiture ?',
        answer:
          "Trouvez la source avant de désodoriser : tissu taché, tapis humide, filtre d'habitacle ou circuit de climatisation. Nettoyez-la, séchez, aérez, puis traitez à l'ozone ce qui reste dans les mousses et la ventilation. Un parfum seul ne fait que recouvrir l'odeur.",
      },
      {
        question: "Comment enlever l'odeur d'humidité dans une voiture ?",
        answer:
          "Trouvez d'abord l'origine (joint de pare-brise, toit ouvrant, tapis détrempé), faites sécher tapis et moquette à fond, puis traitez l'habitacle à l'ozone pour neutraliser l'odeur de moisi. Tant que la fuite n'est pas réparée, l'odeur revient.",
      },
      {
        question: "Comment enlever l'odeur de cigarette dans une voiture ?",
        answer:
          "Videz et lavez le cendrier, nettoyez en profondeur les vitres, les sièges, la moquette et le ciel de toit, changez le filtre d'habitacle, puis faites une désinfection à l'ozone, qui neutralise les molécules de tabac au lieu de les masquer. Un désodorisant seul ne suffit jamais.",
      },
    ],
    content: [
      { type: 'h2', text: "D'où vient l'odeur ?" },
      { type: 'p', text: "Une mauvaise odeur dans l'habitacle a presque toujours une source précise. Tant qu'elle est là, aucun produit ne tient plus de quelques jours." },
      { type: 'table', headers: ['Odeur', 'Où la chercher', 'La suite'], rows: [
        ['Tabac froid', 'Vitres, ciel de toit, sièges, filtre d’habitacle', "{{[Enlever une odeur de cigarette](/conseils/enlever-odeur-cigarette-voiture)||Dégraisser, puis traiter à l'ozone}}"],
        ['Moisi, renfermé', 'Sous les tapis, coffre, joints, toit ouvrant', "{{[Enlever une odeur d'humidité](/conseils/enlever-odeur-humidite-voiture)||Trouver l'entrée d'eau, puis sécher}}"],
        ['Chien, animal', 'Banquette arrière, coffre, moquette', '[Enlever les poils de chien](/conseils/enlever-poils-chien-voiture)'],
        ['Lait, vomi, nourriture', 'Fente des sièges, rails, siège enfant', "{{[Nettoyer du vomi dans la voiture](/conseils/nettoyer-vomi-voiture)||Extraire en profondeur, puis sécher}}"],
        ['Aigre à la mise en route de la ventilation', 'Filtre d’habitacle, circuit de climatisation', 'Changer le filtre, faire traiter le circuit'],
      ] },
      { type: 'h2', text: 'Les gestes qui aident, sans tout résoudre' },
      { type: 'ul', items: [
        '**Aérer** le véhicule le plus possible, vitres ouvertes, surtout après un lavage intérieur.',
        "**Nettoyer en profondeur** les textiles concernés : un tissu simplement essuyé en surface continue de libérer l'odeur qu'il a absorbée.",
        "**Placer un absorbeur** (bicarbonate, charbon actif) quelques jours, en complément d'un nettoyage, jamais à sa place.",
        "**Vérifier le filtre d'habitacle** : souvent oublié, il renvoie l'odeur à chaque mise en route de la ventilation.",
      ] },
      { type: 'h2', text: 'Pourquoi un désodorisant ne suffit pas' },
      { type: 'p', text: "Un désodorisant recouvre une odeur d'un parfum plus fort, sans retirer les molécules qui la causent. L'odeur réapparaît dès que le parfum s'estompe, parfois mélangée à lui de façon encore moins agréable." },
      { type: 'pair', id: 2, caption: 'Peugeot 308 à Angers : on retire la poussière et les taches avant de traiter une odeur.' },
      { type: 'h2', text: "Ce que fait l'ozone, et quand il sert" },
      { type: 'p', text: `L'ozone est un gaz oxydant. Il passe dans les tissus, la moquette et le circuit de ventilation, et neutralise les molécules responsables de l'odeur sans laisser de parfum. Notre [désinfection à l'ozone à Angers](/prestations/desinfection-ozone) démarre à ${eur(PRICE.ozone)}. Elle est utile après l'achat d'un véhicule d'occasion, quand on ne sait pas ce qu'il a transporté.` },
      { type: 'p', text: "L'ozone ne remplace pas un nettoyage : sur une tache ou une moquette sale, l'odeur revient. L'ordre qui marche est toujours le même, [nettoyage intérieur de la voiture](/prestations/nettoyage-interieur-voiture) d'abord, ozone ensuite. Les deux se font le même jour lors d'un [nettoyage de voiture à domicile à Angers](/)." },
    ],
  },
  {
    slug: 'enlever-tache-siege-tissu-voiture',
    title: 'Comment nettoyer et détacher un siège de voiture en tissu ?',
    metaTitle: 'Nettoyer et détacher un siège de voiture en tissu',
    excerpt:
      "Café renversé, tache de gras, trace suspecte... Les bons gestes pour traiter une tache sur un siège tissu sans l'aggraver, et quand mieux vaut appeler un pro.",
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '5 min',
    metaDescription:
      'Comment nettoyer et détacher un siège de voiture en tissu ? La méthode étape par étape, le bon geste pour chaque tache, et quand faire appel à un pro à Angers.',
    image: { pair: 12 },
    quickAnswers: [
      {
        question: 'Comment nettoyer les sièges de voiture en tissu ?',
        answer:
          "Aspirez à fond, puis tamponnez la tache sans frotter avec un chiffon microfibre et de l'eau tiède légèrement savonneuse. Rincez à l'eau claire, épongez, et laissez sécher vitres ouvertes. Pour une tache ancienne ou incrustée, seule une injection-extraction professionnelle va chercher la saleté au cœur de la mousse.",
      },
    ],
    content: [
      { type: 'p', text: "Face à une tache fraîche sur un siège en tissu, agissez vite et sans frotter. Plus une tache sèche, plus elle s'incruste dans les fibres, et plus elle devient difficile à retirer complètement, y compris pour un professionnel." },
      { type: 'h2', text: 'Le bon geste, étape par étape' },
      { type: 'ol', items: [
        "**Absorbez** : avec un chiffon propre et sec, retirez le maximum de liquide sans l'étaler ni l'enfoncer dans le tissu.",
        "**Testez** votre produit sur une zone cachée, pour vérifier qu'il ne décolore pas.",
        "**Tamponnez** de l'extérieur vers le centre, avec de l'eau tiède et quelques gouttes de savon doux.",
        "**Rincez à l'eau claire** : un reste de savon attire la poussière et laisse une marque.",
        "**Séchez** vitres ouvertes, en épongeant d'abord. Un siège qui reste humide finit par sentir le moisi.",
      ] },
      { type: 'pair', id: 12, caption: "Toyota C-HR nettoyée près d'Angers : les traces claires de l'assise avant, un tissu uniforme après." },
      { type: 'h2', text: 'Quel geste pour quelle tache ?' },
      { type: 'table', headers: ['Tache', 'Le bon geste', "L'erreur à éviter"], rows: [
        ['Café, thé, soda', "Eau tiède savonneuse, en tamponnant vers le centre", 'Attendre le soir'],
        ['Gras, fast-food, cambouis', 'Terre de Sommières ou bicarbonate quelques heures, puis aspirer', "Mettre de l'eau en premier"],
        ['Sang', 'Eau froide uniquement', "L'eau chaude, qui fixe la tache"],
        ['Chocolat', "Laisser durcir, gratter, puis eau tiède savonneuse", "L'étaler en frottant à chaud"],
        ['Boue', 'Laisser sécher, brosser, aspirer, puis tamponner', 'Frotter tant que c’est mouillé'],
        ['Encre', 'Alcool ménager sur un coton, après un essai caché', 'Verser le produit sur le siège'],
      ] },
      { type: 'h2', text: 'Il reste un rond après le nettoyage ?' },
      { type: 'p', text: "C'est une auréole : l'eau a poussé la saleté vers les bords. Il faut nettoyer le panneau entier, d'une couture à l'autre, et pas seulement la tache.{{ La méthode complète est dans [enlever une auréole sur un siège de voiture](/conseils/enlever-aureole-siege-voiture).}}" },
      { type: 'h2', text: 'Quand faire appel à un professionnel' },
      { type: 'p', text: `Une tache déjà ancienne, une odeur qui persiste ou un tissu entièrement grisé par l'usage : là, les méthodes maison atteignent leurs limites. L'injection-extraction envoie une solution dans le siège et la ré-aspire aussitôt avec la saleté. La Clean Compagny traite un siège taché dès ${eur(PRICE.textileCible)} et propose un [nettoyage intérieur complet de la voiture à Angers](/prestations/nettoyage-interieur-voiture) dès ${eur(PRICE.coup)}.` },
      { type: 'p', text: "Si la tache s'accompagne d'une odeur tenace, associez-y une [désinfection à l'ozone](/prestations/desinfection-ozone), qui traite ce que le nettoyage n'atteint pas." },
      { type: 'h2', text: 'Et sur un canapé ou un matelas ?' },
      { type: 'p', text: "Les mêmes principes s'appliquent à la maison, avec une vérification de plus : l'étiquette d'entretien. Notre [nettoyage de canapé, matelas et tapis à Angers](/prestations/nettoyage-canape-matelas) utilise les mêmes machines que pour les sièges de voiture. Et si vous voulez faire les deux le même jour, notre [nettoyage auto à domicile](/) se combine avec les textiles de la maison." },
    ],
  },
  {
    slug: 'enlever-poils-chien-voiture',
    title: 'Comment enlever les poils de chien dans une voiture ?',
    metaTitle: 'Enlever les poils de chien dans une voiture : 4 étapes',
    excerpt:
      'Les poils de chien s’accrochent aux textiles comme nulle part ailleurs. Nos astuces pour les enlever efficacement, et les bons réflexes pour en limiter l’accumulation.',
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '4 min',
    metaDescription:
      'Comment enlever les poils de chien dans une voiture ? Gant humide, brosse, aspirateur : la méthode dans l’ordre, les astuces, et le nettoyage pro à Angers.',
    image: { pair: 17 },
    quickAnswers: [
      {
        question: 'Comment enlever les poils de chien dans une voiture ?',
        answer:
          "Passez d'abord un gant en caoutchouc humide ou une brosse à poils pour décrocher les poils pris dans les fibres, toujours dans le même sens. Aspirez ensuite avec un embout brosse. Si les poils sont incrustés dans la moquette ou les sièges depuis longtemps, un nettoyage intérieur professionnel les retire en profondeur.",
      },
    ],
    content: [
      { type: 'h2', text: "Pourquoi l'aspirateur seul ne suffit pas" },
      { type: 'p', text: "Les poils de chien s'enroulent autour des fibres du tissu, surtout sur les moquettes et les tapis. L'aspirateur retire ceux qui sont posés, pas ceux qui sont tissés. Il faut donc les décrocher avant de les aspirer." },
      { type: 'h2', text: 'La méthode, dans le bon ordre' },
      { type: 'ol', items: [
        "**Un gant en caoutchouc humide** : passé sur les sièges et la moquette, toujours dans le même sens, il regroupe les poils en petits amas faciles à ramasser.",
        '**Une brosse à poils souples** sur les tissus serrés et dans les coutures, en gestes courts.',
        "**L'aspirateur**, avec un embout brosse, une fois les poils décollés.",
        "**Un chiffon microfibre légèrement humide** sur les plastiques et le ciel de toit, où les poils fins restent collés.",
      ] },
      { type: 'pair', id: 17, caption: 'Alfa Romeo Stelvio à Angers : le coffre, première zone à traiter quand on transporte un chien.' },
      { type: 'h2', text: 'Les zones que l’on oublie' },
      { type: 'ul', items: [
        "**Sous la plage arrière et les bords du coffre**, où les poils s'accumulent le long des plastiques.",
        '**Les rails de siège** et la fente entre l’assise et le dossier.',
        '**Les ceintures arrière**, qui ramènent les poils à chaque enroulement.',
        "**Les grilles d'aération** : une petite brosse suffit.",
      ] },
      { type: 'h2', text: 'Prévenir plutôt que guérir' },
      { type: 'p', text: "Une housse sur la banquette ou dans le coffre retient l'essentiel et se lave en machine. Brossez le chien avant un long trajet, et retirez les poils une fois par semaine : au bout d'un mois, ils sont beaucoup plus difficiles à décrocher." },
      { type: 'h2', text: 'Quand passer par un nettoyage professionnel' },
      { type: 'p', text: `Si les poils sont incrustés depuis longtemps, ou si l'odeur du chien reste une fois les poils partis. Notre [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture), dès ${eur(PRICE.coup)}, comprend l'aspiration complète de l'habitacle et du coffre. Une [désinfection à l'ozone](/prestations/desinfection-ozone), dès ${eur(PRICE.ozone)}, traite l'odeur restée dans les tissus.` },
      { type: 'p', text: "Précisez « poils de chien » au moment de réserver : c'est un travail plus long, et nous venons avec le matériel qu'il faut. Le [nettoyage de voiture se fait chez vous, à Angers](/) et jusqu'à 30 km." },
    ],
  },
  {
    slug: 'nettoyage-voiture-restitution-loa-lld',
    title: 'Restitution LOA ou LLD : quel nettoyage avant de rendre sa voiture ?',
    metaTitle: 'Restitution LOA ou LLD : quel nettoyage avant de la rendre ?',
    excerpt:
      "Avant l'état des lieux de fin de contrat, un véhicule propre et sans odeur se présente sous son meilleur jour. Ce qu'il faut préparer, dans quel ordre, et la liste à cocher.",
    date: '2026-11-18',
    updatedDate: '2026-12-25',
    readTime: '6 min',
    metaDescription:
      "Rendre sa voiture en fin de LOA ou LLD : nettoyage à prévoir, ce que l'expert regarde, budget et liste à cocher avant l'état des lieux. Conseils à Angers.",
    image: { pair: 19 },
    quickAnswers: [
      {
        question: 'Faut-il nettoyer sa voiture avant de la rendre en LOA ou LLD ?',
        answer:
          "Oui. L'expert compare l'état du véhicule à une grille d'usure normale, et une voiture sale peut entraîner des frais de nettoyage. Un habitacle propre et sans odeur évite aussi qu'une simple saleté soit notée comme un défaut. Prévoyez le nettoyage trois à sept jours avant la restitution.",
      },
      {
        question: 'Combien coûte le nettoyage avant une restitution à Angers ?',
        answer: `Pour une citadine, comptez dès ${eur(PRICE.coup)} pour l'intérieur seul, et dès ${eur(PRICE.sortie + PRICE.lavagePromo)} pour la formule complète avec le lavage extérieur à moitié prix. Un lustrage minute, dès ${eur(PRICE.minute)}, ravive la peinture si elle est terne.`,
      },
    ],
    content: [
      { type: 'h2', text: "Que regarde l'expert le jour de la restitution ?" },
      { type: 'p', text: "À la fin d'une location avec option d'achat (LOA) ou d'une location longue durée (LLD), le véhicule passe un état des lieux. Le loueur compare l'état réel de la voiture à ce qu'il considère comme une usure normale, et peut facturer ce qui dépasse." },
      { type: 'table', headers: ['Zone', "Ce que l'expert note", 'Ce qu’un nettoyage peut régler'], rows: [
        ['Sièges et moquette', 'Taches, brûlures, déchirures', 'Les taches, pas les brûlures ni les déchirures'],
        ['Odeur', 'Tabac, animal, humidité', 'Oui : nettoyage complet, puis ozone'],
        ['Carrosserie', 'Rayures, chocs, impacts', 'Les micro-rayures et le voile terne'],
        ['Phares', 'Optiques jaunis ou opaques', 'Oui : rénovation des phares'],
        ['Jantes', 'Rayures de trottoir', 'La poussière de frein, pas les rayures'],
        ['Coffre', 'Taches, tapis manquant', 'Les taches et les poils'],
      ] },
      { type: 'h2', text: 'Commencez par le guide de restitution de votre loueur' },
      { type: 'p', text: "Chaque loueur a ses propres règles. La plupart remettent un guide qui précise ce qui est toléré (petites rayures superficielles, usure des sièges liée à l'âge) et ce qui est facturé. Certains prévoient des frais si le véhicule est rendu sale. Lisez ce document avant de prendre rendez-vous : il vous dira où concentrer vos efforts, et surtout ce qu'il ne sert à rien de faire réparer." },
      { type: 'h2', text: "L'intérieur : propreté, taches et odeurs" },
      { type: 'p', text: `C'est le premier point visible à l'ouverture des portes. Notre [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture) comprend l'aspiration complète, les plastiques, les vitres et les tapis, dès ${eur(PRICE.coup)}. Pour un habitacle qui a beaucoup vécu, la formule Sortie de Concession, dès ${eur(PRICE.sortie)}, ajoute le shampouinage des tapis et le nettoyage des recoins.` },
      { type: 'p', text: `Une odeur de tabac ou d'animal marque plus qu'une petite tache. Une [désinfection à l'ozone](/prestations/desinfection-ozone), dès ${eur(PRICE.ozone)}, traite ce que le nettoyage n'atteint pas. Pour les poils incrustés, voir [enlever les poils de chien dans une voiture](/conseils/enlever-poils-chien-voiture).` },
      { type: 'pair', id: 19, caption: "Mercedes CLA nettoyée près d'Angers : seuil de porte, plastiques et moquette, les zones vues en premier." },
      { type: 'h2', text: 'La carrosserie : raviver, sans surinvestir' },
      { type: 'p', text: `Un [lustrage minute](/prestations/lustrage-polissage), dès ${eur(PRICE.minute)} en plus du lavage extérieur, redonne de la brillance et atténue les traces superficielles. Une rayure qui accroche l'ongle ou un choc sur la tôle relèvent d'un carrossier : comparez son devis au montant prévu dans la grille du loueur avant de faire réparer, l'un n'est pas toujours moins cher que l'autre.` },
      { type: 'h2', text: 'La liste à cocher avant de rendre la voiture' },
      { type: 'ul', items: [
        '**Un mois avant** : relire le contrat et la grille d’usure, prendre des photos de chaque défaut.',
        '**Deux semaines avant** : demander un devis de carrossier si un choc dépasse la tolérance.',
        '**Trois à sept jours avant** : faire le nettoyage intérieur et extérieur.',
        '**La veille** : vider le coffre, la boîte à gants et les vide-poches, effacer le téléphone et les adresses du GPS.',
        '**Le jour même** : apporter les deux clés, le carnet d’entretien, la carte grise, le câble de recharge s’il y en a un.',
        "**Pendant l'état des lieux** : rester présent, prendre vos propres photos et demander une copie signée.",
      ] },
      { type: 'h2', text: 'Faire préparer la voiture à Angers' },
      { type: 'p', text: "La Clean Compagny intervient chez vous ou sur votre lieu de travail : c'est notre [nettoyage de voiture à domicile à Angers](/), jusqu'à 30 km, sans frais de déplacement. [Réservez en ligne](/reserver) et indiquez la date de l'état des lieux dans le message. Tous les montants par gabarit sont sur la page [tarifs](/tarifs)." },
    ],
  },
  {
    slug: 'preparer-voiture-revente',
    title: 'Préparer sa voiture pour la revente : le nettoyage qui fait la différence',
    metaTitle: 'Préparer sa voiture pour la revente : quel nettoyage ?',
    excerpt:
      "Un véhicule impeccable se vend plus vite, et souvent mieux. Les prestations qui comptent vraiment au moment de la revente, dans l'ordre, avec leur prix.",
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '5 min',
    metaDescription:
      "Préparer sa voiture pour la revente : intérieur, odeurs, phares, brillance, dans quel ordre et pour quel budget ? Le nettoyage utile, et celui qui ne sert à rien.",
    image: { pair: 14 },
    quickAnswers: [
      {
        question: 'Quel nettoyage faire avant de vendre sa voiture ?',
        answer:
          "Dans l'ordre : l'intérieur complet, l'odeur, les phares s'ils sont jaunis, puis la brillance de la carrosserie. L'habitacle passe en premier, parce que l'acheteur s'y assoit et qu'il juge l'entretien de la voiture à son état.",
      },
      {
        question: 'Combien prévoir pour préparer une voiture à la vente ?',
        answer: `Pour une citadine à Angers : dès ${eur(PRICE.coup)} pour l'intérieur seul, dès ${eur(PRICE.sortie + PRICE.lavagePromo + PRICE.minute)} pour l'intérieur en formule complète, le lavage extérieur et un lustrage minute. Ajoutez une rénovation des phares, dès ${eur(PRICE.phares)}, s'ils sont jaunes.`,
      },
    ],
    content: [
      { type: 'h2', text: 'Les quatre points que voit un acheteur' },
      { type: 'table', headers: ['Point', 'Pourquoi ça compte', 'Prestation', 'Prix (citadine)'], rows: [
        ['Habitacle', "C'est là qu'il s'assoit, et qu'il regarde l'entretien", '[Nettoyage intérieur](/prestations/nettoyage-interieur-voiture)', `dès ${eur(PRICE.coup)}`],
        ['Odeur', 'Elle se sent avant le premier mot', "[Désinfection à l'ozone](/prestations/desinfection-ozone)", `dès ${eur(PRICE.ozone)}`],
        ['Phares', 'Jaunis, ils vieillissent toute la voiture', '[Rénovation des phares](/prestations/renovation-optiques)', `dès ${eur(PRICE.phares)} la paire`],
        ['Brillance', 'Elle fait la première photo de l’annonce', '[Lustrage minute](/prestations/lustrage-polissage)', `dès ${eur(PRICE.minute)}, plus le lavage`],
      ] },
      { type: 'h2', text: "L'intérieur, le premier détail qui marque" },
      { type: 'p', text: "Un habitacle propre rassure sur l'entretien général du véhicule. Insistez sur le volant, le levier de vitesse, les pédales et les seuils de porte : ce sont les zones que l'acheteur touche ou enjambe, et celles qui trahissent l'âge de la voiture." },
      { type: 'pair', id: 14, caption: "Volkswagen Golf 4 nettoyée près d'Angers : même une voiture ancienne se présente autrement." },
      { type: 'h2', text: 'Les odeurs, invisibles mais décisives' },
      { type: 'p', text: "Une odeur de tabac ou d'animal peut faire partir un acheteur, même devant une voiture en bon état. N'accrochez pas de parfum la veille : il donne l'impression de cacher quelque chose. Traitez la source, avec la méthode de [enlever une mauvaise odeur dans une voiture](/conseils/enlever-mauvaise-odeur-voiture)." },
      { type: 'h2', text: 'La carrosserie, sans surinvestir' },
      { type: 'p', text: `Un lustrage minute suffit pour la plupart des ventes. Un polissage complet, dès ${eur(PRICE.correction)}, se justifie pour une voiture récente, foncée ou haut de gamme, dont les micro-rayures sautent aux yeux. Sur une voiture de quinze ans, mettez plutôt ce budget dans l'intérieur.` },
      { type: 'h2', text: 'À quel moment le faire ?' },
      { type: 'p', text: "Avant les photos de l'annonce, pas avant la première visite : c'est la photo qui fait venir l'acheteur. Photographiez la voiture le jour même du nettoyage, à la lumière du matin ou de fin de journée, puis gardez-la propre avec un simple dépoussiérage." },
      { type: 'h2', text: 'Ce qui ne sert à rien' },
      { type: 'ul', items: [
        '**Repeindre une petite rayure** à la bombe : la retouche se voit plus que la rayure.',
        '**Cacher un siège taché sous une housse neuve** : l’acheteur la soulève.',
        '**Cacher un défaut** : dites-le dans l’annonce, il sera vu de toute façon et vous gagnez en confiance.',
      ] },
      { type: 'p', text: "La Clean Compagny prépare votre véhicule chez vous : [nettoyage de voiture à domicile à Angers](/) et jusqu'à 30 km. Les prix pour chaque gabarit, de la citadine au grand SUV, sont sur la page [tarifs](/tarifs)." },
    ],
  },
  {
    slug: 'polissage-ou-lustrage-quelle-difference',
    title: 'Polissage ou lustrage : quelle prestation choisir pour votre carrosserie ?',
    metaTitle: 'Polissage ou lustrage : quelle différence, quel prix ?',
    excerpt:
      "Deux mots que l'on confond souvent, deux résultats bien différents. Comparatif complet pour choisir entre polissage et lustrage selon l'état réel de votre peinture.",
    date: '2026-01-12',
    updatedDate: '2026-12-25',
    readTime: '5 min',
    metaDescription:
      "Polissage ou lustrage : quelle différence, quel prix et lequel choisir pour votre carrosserie ? Comparatif et conseils de La Clean Compagny, à Angers.",
    image: { src: '/images/lustrage/mini-cooper-lustrage-minute-angers-apres.jpg', alt: 'Carrosserie de Mini Cooper ravivée par un lustrage minute à Angers' },
    quickAnswers: [
      {
        question: 'Quelle est la différence entre un polissage et un lustrage ?',
        answer:
          "Le polissage corrige la peinture : il retire une fine couche de vernis pour effacer les micro-rayures et les hologrammes. Le lustrage ne retire rien : il ravive la brillance et atténue très légèrement les défauts. On polit une peinture abîmée, on lustre une peinture terne.",
      },
      {
        question: "Combien coûtent un lustrage et un polissage à Angers ?",
        answer: `Pour une citadine, à partir de ${eur(PRICE.minute)} pour un lustrage minute, de ${eur(PRICE.express)} pour un lustrage Express, de ${eur(PRICE.finition)} pour un lustrage Finition et de ${eur(PRICE.correction)} pour un polissage. Un lavage extérieur, dès ${eur(PRICE.lavage)}, s'ajoute toujours : on ne lustre pas une carrosserie sale.`,
      },
    ],
    content: [
      { type: 'h2', text: 'Polissage ou lustrage : le comparatif' },
      { type: 'table', headers: ['', 'Polissage', 'Lustrage'], rows: [
        ['Objectif', 'Corriger la peinture', 'Raviver la brillance'],
        ['Technique', 'Pâte abrasive, retire un peu de vernis', 'Finition non abrasive'],
        ['Résultat', 'Micro-rayures et hologrammes effacés', 'Éclat retrouvé, pas de correction'],
        ['Prix (citadine)', `Dès ${eur(PRICE.correction)}`, `Dès ${eur(PRICE.minute)}`],
        ['Durée sur place', 'Environ 7 heures', 'De 1 à 5 heures selon la formule'],
        ['À choisir quand…', 'Des défauts se voient au soleil', 'La peinture est terne, sans défaut marqué'],
      ] },
      { type: 'h2', text: 'Le polissage corrige' },
      { type: 'p', text: "Le polissage retire une fine couche de vernis, de façon contrôlée, avec une pâte légèrement abrasive et une machine. Il efface les micro-rayures, les hologrammes laissés par un lavage inadapté, les traces d'oxydation et le voile terne des années. Chaque passage retire de la matière : une carrosserie ne se polit pas indéfiniment." },
      { type: 'p', text: "C'est la prestation à faire avant un [traitement céramique](/prestations/traitement-ceramique), parce que la céramique fige l'état de la peinture. Le détail des formules est sur notre page [lustrage et polissage de carrosserie à Angers](/prestations/lustrage-polissage)." },
      { type: 'pair', before: '/images/lustrage/mini-cooper-lustrage-minute-angers-avant.jpg', after: '/images/lustrage/mini-cooper-lustrage-minute-angers-apres.jpg', alt: 'Carrosserie de Mini Cooper pendant un lustrage minute à Angers', caption: 'Mini Cooper à Angers : la même carrosserie avant et après un lustrage minute.' },
      { type: 'h2', text: 'Le lustrage ravive' },
      { type: 'p', text: "Le lustrage est une finition non abrasive. Il ravive l'éclat et comble très légèrement les micro-défauts, sans corriger la peinture. Il se fait après un polissage, ou seul sur une carrosserie en bon état, pour l'entretenir entre deux opérations plus poussées." },
      { type: 'h2', text: 'Comment savoir ce dont votre voiture a besoin ?' },
      { type: 'p', text: "Lavez la voiture, puis regardez-la au soleil ou avec la lampe de votre téléphone, de biais. Des toiles d'araignée autour du reflet : il faut un polissage. Une peinture simplement éteinte, sans trait visible : un lustrage suffit. Une rayure où l'ongle accroche : c'est un travail de carrossier." },
      { type: 'p', text: "{{Chaque type de rayure est détaillé dans [micro-rayures sur la carrosserie](/conseils/micro-rayures-carrosserie-voiture). }}Dans le doute, envoyez-nous une photo : nous vous orientons vers la prestation utile, sans vous vendre plus que nécessaire. Le travail se fait chez vous, comme tout notre [nettoyage de voiture à Angers](/)." },
    ],
  },
  {
    slug: 'traitement-ceramique-vs-cire',
    title: 'Traitement céramique vs cire : lequel choisir pour sa voiture ?',
    metaTitle: 'Traitement céramique ou cire : lequel choisir ?',
    excerpt:
      "Deux façons de protéger sa peinture, deux niveaux d'investissement et de durabilité très différents. Le comparatif pour choisir en connaissance de cause.",
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '4 min',
    metaDescription:
      'Traitement céramique ou cire : quelle protection choisir pour la carrosserie de sa voiture ? Comparatif durée, prix et entretien. Conseils La Clean Compagny.',
    image: { src: '/images/lustrage/bmw-capot-lustrage-fini-miroir-angers.jpg', alt: 'Capot de BMW au fini miroir après un lustrage à Angers' },
    quickAnswers: [
      {
        question: 'Traitement céramique ou cire : que choisir ?',
        answer:
          "La cire convient pour un éclat ponctuel : elle s'applique vite, coûte peu et tient quelques semaines. Le traitement céramique tient 3 à 5 ans et facilite chaque lavage, mais il demande une vraie préparation de la peinture. Il se justifie si vous gardez la voiture plusieurs années.",
      },
    ],
    content: [
      { type: 'h2', text: 'Le comparatif' },
      { type: 'table', headers: ['Critère', 'Cire', 'Traitement céramique'], rows: [
        ['Durée de protection', 'Quelques semaines', '3 à 5 ans'],
        ['Protection contre les UV', 'Limitée', 'Élevée'],
        ["Effet sur l'eau", 'Perle les premières semaines', 'Perle durablement, facilite le lavage'],
        ['Préparation nécessaire', 'Un lavage soigné', 'Décontamination, polissage si besoin'],
        ['Budget', 'Faible, à renouveler souvent', 'Plus élevé, sur devis après inspection'],
      ] },
      { type: 'h2', text: "La cire : un entretien ponctuel" },
      { type: 'p', text: "La cire apporte de la brillance et une protection temporaire. Son effet s'estompe en quelques semaines, au fil des lavages et du soleil. Elle demande donc d'être renouvelée régulièrement pour rester efficace." },
      { type: 'h2', text: 'La céramique : une protection sur plusieurs années' },
      { type: 'p', text: "Le [traitement céramique à Angers](/prestations/traitement-ceramique) consiste à appliquer une résine à base de silice, qui se lie au vernis et forme une couche dure qui repousse l'eau. Avant de la poser, on décontamine la peinture, et on la [polit](/prestations/lustrage-polissage) si elle a des défauts : la céramique fige ce qu'elle recouvre. C'est cette préparation, propre à chaque voiture, qui explique un prix toujours établi sur devis." },
      { type: 'h2', text: 'Ce que la céramique ne fait pas' },
      { type: 'ul', items: [
        "**Elle n'empêche pas les rayures** de clé, de poteau ou de rouleau de lavage.",
        "**Elle ne dispense pas de laver** la voiture : elle rend le lavage plus rapide.",
        "**Elle ne cache pas les défauts** : une micro-rayure reste visible sous la couche.",
      ] },
      { type: 'h2', text: 'Dans quel cas choisir quoi ?' },
      { type: 'p', text: "Prenez la cire avant un événement, une vente, ou si vous changez de voiture dans l'année. Prenez la céramique si vous gardez votre véhicule plusieurs années, s'il dort dehors, ou si vous voulez passer moins de temps à le laver. Dans les deux cas, tout part d'une carrosserie propre : c'est le début de notre [nettoyage de voiture à domicile à Angers](/)." },
    ],
  },
  {
    slug: 'preparer-voiture-hiver',
    title: 'Préparer sa voiture pour l’hiver : 6 gestes essentiels',
    metaTitle: 'Préparer sa voiture pour l’hiver : 6 gestes essentiels',
    excerpt:
      "Sel de déneigement, gel, projections : l'hiver est rude pour votre carrosserie et votre habitacle. Six gestes simples pour limiter les dégâts avant que la saison ne s'installe.",
    date: '2026-10-09',
    updatedDate: '2026-12-25',
    readTime: '4 min',
    metaDescription:
      'Préparer sa voiture pour l’hiver : 6 gestes essentiels pour protéger carrosserie et habitacle du sel, du gel et de l’humidité. Conseils de La Clean Compagny, Angers.',
    image: { pair: 18 },
    quickAnswers: [
      {
        question: "Que faire sur sa voiture avant l'hiver ?",
        answer:
          "Lavez la carrosserie et les passages de roue, protégez la peinture, passez au lave-glace antigel, graissez les joints de porte, séchez et nettoyez l'habitacle, et vérifiez que les phares sont clairs. Comptez une demi-journée si vous le faites vous-même.",
      },
      {
        question: 'Faut-il laver sa voiture en hiver ?',
        answer:
          "Oui, surtout quand les routes ont été salées. Le sel attaque les parties métalliques et reste collé dans les passages de roue. Lavez par temps sec, au-dessus de 5 °C, et séchez les joints et les serrures pour qu'ils ne gèlent pas.",
      },
    ],
    content: [
      { type: 'h2', text: '1. Laver la voiture avant les grands froids' },
      { type: 'p', text: "Un lavage complet retire les résidus qui, mélangés au sel, accélèrent la corrosion. Insistez sur le bas de caisse et les passages de roue. Si vous n'avez pas envie de sortir le tuyau en décembre, notre [lavage extérieur à domicile à Angers](/prestations/lavage-exterieur-domicile) se fait devant chez vous." },
      { type: 'h2', text: '2. Protéger la carrosserie avant le sel' },
      { type: 'p', text: "Une protection, cire ou [traitement céramique](/prestations/traitement-ceramique), limite l'adhérence du sel et des projections, et rend chaque lavage plus rapide. Pour choisir : [céramique ou cire ?](/conseils/traitement-ceramique-vs-cire)" },
      { type: 'h2', text: '3. Vérifier le liquide lave-glace' },
      { type: 'p', text: "Un lave-glace d'été gèle dans le circuit et peut l'endommager. Remplacez-le par un liquide antigel, sans le rallonger à l'eau." },
      { type: 'h2', text: '4. Nettoyer et traiter les joints de portes' },
      { type: 'p', text: "Un joint sale et humide colle, puis gèle. Nettoyez-le, séchez-le et passez un peu de silicone : la porte s'ouvrira sans arracher le caoutchouc un matin de gel." },
      { type: 'h2', text: "5. Garder l'intérieur au sec" },
      { type: 'p', text: "Chaussures mouillées, manteaux, neige fondue : l'habitacle prend l'eau tout l'hiver, puis la buée et l'odeur s'installent. Mettez des tapis en caoutchouc et videz-les chaque semaine. Un [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture) avant la saison évite d'enfermer l'humidité dans une moquette déjà sale.{{ Si l'odeur est déjà là : [enlever une odeur d'humidité](/conseils/enlever-odeur-humidite-voiture).}}" },
      { type: 'pair', id: 18, caption: "Kia Sportage à Saint-Barthélemy-d'Anjou : la boue ramenée par les chaussures, avant et après." },
      { type: 'h2', text: '6. Contrôler les phares avant les journées courtes' },
      { type: 'p', text: `Des optiques jaunies diffusent la lumière au lieu de la projeter. Une [rénovation des phares](/prestations/renovation-optiques), dès ${eur(PRICE.phares)} la paire, leur rend leur transparence.` },
      { type: 'h2', text: "Et une fois l'hiver passé ?" },
      { type: 'p', text: "Refaites un lavage complet en mars, dessous de caisse compris, pour retirer le sel restant. C'est aussi le bon moment pour un [nettoyage de voiture à domicile à Angers](/), intérieur et extérieur, le même jour." },
    ],
  },
  {
    slug: 'entretenir-interieur-cuir-bons-gestes',
    title: 'Entretenir un intérieur cuir : les bons gestes pour éviter le craquellement',
    metaTitle: 'Entretenir le cuir de sa voiture : éviter le craquellement',
    excerpt:
      'Le cuir vieillit mal quand on le néglige. Voici les erreurs à éviter et les bons réflexes pour préserver la souplesse de votre sellerie dans la durée.',
    date: '2026-03-01',
    updatedDate: '2026-12-25',
    readTime: '4 min',
    metaDescription:
      "Comment entretenir l'intérieur cuir d'une voiture et éviter le craquellement ? Nettoyage, crème, fréquence et erreurs à éviter, par La Clean Compagny à Angers.",
    image: { pair: 13 },
    quickAnswers: [
      {
        question: "Comment entretenir le cuir d'une voiture ?",
        answer:
          "Dépoussiérez, nettoyez avec un produit prévu pour le cuir et une brosse douce, essuyez, puis appliquez une crème nourrissante et protectrice. Faites-le une à deux fois par an, plus souvent sur le siège conducteur et le volant. Pas de lingettes ménagères ni de produit vaisselle.",
      },
    ],
    content: [
      { type: 'h2', text: 'Pourquoi le cuir craquelle' },
      { type: 'p', text: "Le cuir d'une voiture est recouvert d'une fine couche de finition. Les frottements, le soleil et la transpiration l'usent, le cuir se dessèche, puis des plis se transforment en fissures. Une fois la fissure ouverte, aucun produit ne la referme : tout se joue avant." },
      { type: 'h2', text: 'Les erreurs les plus courantes' },
      { type: 'ul', items: [
        "**Les lingettes et produits ménagers**, qui attaquent la couche de finition.",
        "**Trop d'eau**, qui passe par les coutures et raidit le cuir en séchant.",
        "**La crème sur un cuir sale** : elle enferme la saleté et fait briller le siège au lieu de le nourrir.",
        "**Ne rien faire**, en pensant que le cuir s'entretient tout seul.",
      ] },
      { type: 'h2', text: "Le bon protocole d'entretien" },
      { type: 'ol', items: [
        '**Aspirez** avec un embout brosse, coutures comprises.',
        "**Testez** le nettoyant sur une zone cachée, puis appliquez-le sur la brosse, jamais directement sur le siège.",
        '**Travaillez par petites zones**, en gestes légers, et essuyez aussitôt avec une microfibre.',
        '**Laissez sécher**, à l’ombre.',
        '**Appliquez la crème** en couche fine, laissez pénétrer, puis lustrez au chiffon sec.',
      ] },
      { type: 'pair', id: 13, caption: 'Alfa Romeo à Angers : sellerie cuir nettoyée, sans aspect gras ni brillant.' },
      { type: 'h2', text: 'À quelle fréquence ?' },
      { type: 'p', text: "Pour un usage quotidien, un soin complet une à deux fois par an suffit, avec un dépoussiérage régulier. Surveillez le bourrelet du siège conducteur, les accoudoirs et le volant : ce sont eux qui s'abîment en premier." },
      { type: 'h2', text: 'Faire entretenir son cuir à Angers' },
      { type: 'p', text: `Notre traitement cuir, dès ${eur(PRICE.cuir)}, comprend le nettoyage, le nourrissage et la protection. Il s'ajoute à un [nettoyage intérieur de voiture](/prestations/nettoyage-interieur-voiture) ou se fait seul. Si votre cuir commence à se raidir, n'attendez pas : l'entretien ralentit l'usure, il ne la répare pas. Nous venons chez vous, comme pour tout [nettoyage de voiture à Angers](/).` },
    ],
  },
]

export const ARTICLES = [...PUBLISHED_ARTICLES, ...PLANNED_ARTICLES]

export function getArticle(slug) {
  return ARTICLES.find((a) => a.slug === slug)
}

// Uniquement ce que le public peut voir : à utiliser partout où l'on liste ou
// relie des articles (pages, sitemap, llms.txt).
export function getPublishedArticles(now) {
  return ARTICLES.filter((a) => isPublished(a, now)).sort((a, b) => publishTime(b) - publishTime(a))
}

export function getPublishedArticle(slug, now) {
  const article = getArticle(slug)
  return article && isPublished(article, now) ? article : undefined
}

// Photo d'un article ou d'un comparatif : { src, alt } (l'« après » pour une paire).
export function contentImage(item) {
  if (!item?.image) return null
  if (!item.image.pair) return item.image
  const pair = getPair(item.image.pair)
  return pair ? { src: pair.after, alt: pair.alt } : null
}

const ARTICLE_LINK = /\[([^\]]+)\]\(\/conseils\/([a-z0-9-]+)\)/g

// Liens vers des articles pas encore sortis, dans les textes du site :
// - `[texte](/conseils/…)` : le texte reste, le lien apparaît le jour de la sortie ;
// - `{{ phrase avec un lien }}` : toute la phrase attend la sortie. À utiliser
//   quand elle n'a de sens qu'avec le lien (« la méthode est dans… ») ;
// - `{{ après la sortie || en attendant }}` : un autre texte d'ici là.
export function dropUnpublishedLinks(text) {
  if (typeof text !== 'string' || !text.includes('/conseils/')) return text
  return text
    .replace(/\{\{([\s\S]*?)\}\}/g, (_, segment) => {
      const [ready, meanwhile = ''] = segment.split('||')
      const links = [...ready.matchAll(ARTICLE_LINK)]
      return links.every(([, , slug]) => getPublishedArticle(slug)) ? ready : meanwhile
    })
    .replace(ARTICLE_LINK, (full, label, slug) => (getPublishedArticle(slug) ? full : label))
}
