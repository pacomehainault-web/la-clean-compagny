import { PRICE, eur } from './priceText'

// Articles programmés : un par semaine, le mardi. Chacun répond à UNE question
// que les gens tapent vraiment (relevées dans la Search Console et dans les
// « Autres questions posées » de Google), jamais à un sujet inventé pour remplir.
// `date` = jour de sortie, voir lib/published.js. Pour en ajouter : prendre la
// suite de la carte des sujets, en tête de lib/data/clusters.js.
export const PLANNED_ARTICLES = [
  {
    slug: 'enlever-odeur-cigarette-voiture',
    title: "Comment enlever l'odeur de cigarette dans une voiture ?",
    excerpt:
      "Un désodorisant ne suffit jamais : la fumée a laissé un film collant partout dans l'habitacle. Les étapes dans l'ordre, ce qui ne sert à rien, et ce que ça coûte.",
    date: '2026-12-26',
    readTime: '4 min',
    metaDescription:
      "Odeur de cigarette dans la voiture : les étapes dans l'ordre (vitres, sièges, ciel de toit, filtre, ozone), ce qui ne fait que masquer, et le prix à Angers.",
    image: { pair: 20 },
    quickAnswers: [
      {
        question: "Comment enlever l'odeur de cigarette dans une voiture ?",
        answer:
          "Videz et lavez le cendrier, aspirez, dégraissez les vitres et les plastiques, nettoyez les sièges, la moquette et le ciel de toit, changez le filtre d'habitacle, puis terminez par une désinfection à l'ozone. L'ordre compte : l'ozone traite l'odeur restée dans l'air et les tissus, il ne retire pas une couche de goudron.",
      },
      {
        question: "Combien coûte le nettoyage d'une voiture de fumeur à Angers ?",
        answer: `Comptez dès ${eur(PRICE.coup + PRICE.ozone)} pour une citadine : un nettoyage intérieur (dès ${eur(PRICE.coup)}) et une désinfection à l'ozone (dès ${eur(PRICE.ozone)}). Pour un habitacle très imprégné, la formule la plus complète est plus adaptée : dès ${eur(PRICE.sortie + PRICE.ozone)} avec l'ozone.`,
      },
    ],
    content: [
      { type: 'h2', text: "Pourquoi l'odeur de tabac revient toujours" },
      { type: 'p', text: "La fumée de cigarette dépose un film gras, fait de nicotine et de goudrons, sur tout ce qu'elle touche : vitres, plastiques, ciel de toit, sièges, ceintures, conduits d'aération. Ce film relâche son odeur dès que l'habitacle chauffe. Voilà pourquoi une voiture paraît saine le matin et sent le tabac froid après deux heures au soleil." },
      { type: 'p', text: "Un parfum ne retire rien, il s'ajoute à l'odeur. Pour qu'elle parte, il faut enlever le film, puis traiter ce qui est entré dans les mousses et dans la ventilation." },
      { type: 'h2', text: 'La méthode, étape par étape' },
      { type: 'ol', items: [
        "**Videz et lavez le cendrier**, puis aspirez tout l'habitacle : sous les sièges, dans les rails, dans les vide-poches. La cendre sent autant que la fumée.",
        "**Dégraissez les vitres et les plastiques** avec un nettoyant adapté et une microfibre. Tant que le chiffon ressort jaune, il reste du film : recommencez avec un chiffon propre.",
        "**Nettoyez les textiles** : sièges, moquette, tapis, coffre. Un coup de chiffon ne traite que la surface. Une injection-extraction va chercher ce qui est descendu dans la mousse.",
        "**Passez le ciel de toit en douceur.** Il prend beaucoup de fumée et c'est la pièce la plus fragile : son tissu est collé, trop d'eau peut le décoller. Un chiffon à peine humide, sans frotter.",
        "**Changez le filtre d'habitacle**, souvent placé derrière la boîte à gants. Il a retenu des mois de fumée et renvoie l'odeur à chaque mise en route de la ventilation.",
        "**Terminez par l'ozone**, sur un habitacle propre et sec, pour traiter l'air, les mousses et les conduits.",
      ] },
      { type: 'pair', id: 20, caption: 'Citroën DS3 à Beaucouzé : plastiques, sièges et moquette repris avant tout traitement des odeurs.' },
      { type: 'h2', text: 'Ce qui marche, ce qui ne fait que masquer' },
      { type: 'table', headers: ['Solution', "Ce qu'elle fait vraiment", 'Suffit seule ?'], rows: [
        ['Désodorisant, sapin parfumé', "Recouvre l'odeur quelques jours", 'Non'],
        ['Bicarbonate laissé une nuit, puis aspiré', "Absorbe une partie de l'odeur en surface", 'Non'],
        ['Vinaigre blanc dilué sur les vitres', 'Aide à dégraisser le film', 'Non'],
        ['Nettoyage intérieur complet', 'Retire le film, la cendre et la poussière', 'Oui, si on y a peu fumé'],
        ['Nettoyage complet, puis ozone', 'Retire le film, puis neutralise ce qui reste dans les mousses et la ventilation', 'Oui, le plus complet'],
      ] },
      { type: 'note', text: "**À ne jamais faire** : mélanger du vinaigre et de l'eau de Javel. Le mélange dégage un gaz toxique, d'autant plus dangereux dans un habitacle fermé." },
      { type: 'h2', text: "Comment se passe une désinfection à l'ozone ?" },
      { type: 'p', text: "Un générateur tourne dans la voiture fermée. Le gaz passe partout où l'air passe, oxyde les molécules qui sentent, puis redevient de l'oxygène. Personne ne reste dans la voiture pendant le traitement, ni adulte, ni enfant, ni animal, et on aère avant de reprendre le volant. Tout est expliqué sur notre page [désinfection à l'ozone à Angers](/prestations/desinfection-ozone)." },
      { type: 'h2', text: "Est-ce que l'odeur part complètement ?" },
      { type: 'p', text: "Le plus souvent oui, quand les étapes sont faites dans l'ordre. Dans une voiture où l'on a fumé tous les jours pendant des années, un fond d'odeur peut rester dans la mousse des sièges et ressortir par forte chaleur. Un second traitement aide, et mieux vaut le savoir avant de commencer." },
      { type: 'h2', text: 'Avant une vente ou une restitution' },
      { type: 'p', text: "L'odeur de tabac se remarque à l'ouverture de la porte, avant la première question sur le moteur. Prévoyez le nettoyage quelques jours avant les visites, pour laisser l'habitacle sécher et s'aérer. Nos conseils pour [préparer sa voiture avant de la vendre](/conseils/preparer-voiture-revente) et pour une [restitution en LOA ou LLD](/conseils/nettoyage-voiture-restitution-loa-lld)." },
      { type: 'h2', text: "Qui peut s'en occuper à Angers ?" },
      { type: 'p', text: `La Clean Compagny traite les voitures de fumeur à domicile, à Angers et dans ses alentours : [nettoyage intérieur de la voiture](/prestations/nettoyage-interieur-voiture) dès ${eur(PRICE.coup)}, puis ozone dès ${eur(PRICE.ozone)}. Quand vous [réservez en ligne](/reserver), écrivez simplement « odeur de tabac » dans le message.` },
    ],
  },
  {
    slug: 'enlever-odeur-humidite-voiture',
    title: "Odeur d'humidité dans une voiture : trouver la cause et l'enlever",
    metaTitle: "Odeur d'humidité dans la voiture : cause et solutions",
    excerpt:
      "L'endroit mouillé donne presque toujours la réponse. Où chercher, comment sécher la mousse sous la moquette, et pourquoi l'odeur revient quand on saute cette étape.",
    date: '2027-01-05',
    readTime: '5 min',
    metaDescription:
      "Odeur d'humidité ou de moisi dans la voiture : où chercher l'eau, comment sécher la moquette, quand traiter à l'ozone. Méthode et conseils à Angers.",
    image: { pair: 15 },
    quickAnswers: [
      {
        question: "Comment enlever l'odeur d'humidité dans une voiture ?",
        answer:
          "Trouvez d'abord d'où vient l'eau (tapis trempé, joint fatigué, évacuation de climatisation ou de toit ouvrant bouchée), puis séchez la moquette et la mousse qui est dessous. Nettoyez les textiles, et finissez par l'ozone pour neutraliser l'odeur de moisi. Tant que l'eau rentre, l'odeur revient.",
      },
      {
        question: "Pourquoi ma voiture sent l'humidité quand j'allume la climatisation ?",
        answer:
          "Parce que de l'eau stagne sur l'évaporateur, la pièce froide de la climatisation, et que des moisissures s'y installent. Changez le filtre d'habitacle, faites nettoyer le circuit, et coupez la climatisation quelques minutes avant d'arriver en laissant tourner la ventilation.",
      },
    ],
    content: [
      { type: 'h2', text: "D'où vient l'eau ? L'endroit mouillé donne la réponse" },
      { type: 'p', text: "Passez la main à plat sous chaque tapis, de chaque côté, puis sous la roue de secours. L'endroit le plus mouillé indique presque toujours la cause." },
      { type: 'table', headers: ["Où c'est mouillé", 'Cause fréquente', 'Que faire'], rows: [
        ['Plancher avant, côté passager', 'Évacuation de la climatisation bouchée, feuilles mortes sous le pare-brise', "Déboucher l'évacuation, retirer les feuilles"],
        ['Plancher avant, côté conducteur', 'Chaussures mouillées, joint de porte fatigué', 'Sécher, contrôler le joint'],
        ['Plancher arrière', "Eau qui descend de l'avant, joint de porte", "Chercher d'abord à l'avant"],
        ['Coffre, roue de secours', 'Joint de feu arrière ou de hayon', 'Faire refaire le joint'],
        ['Ciel de toit, montants', 'Évacuations du toit ouvrant bouchées', 'Les déboucher avant tout nettoyage'],
        ['Rien de mouillé, mais de la buée le matin', "Humidité du quotidien, filtre d'habitacle saturé", "Sécher l'habitacle, changer le filtre"],
      ] },
      { type: 'note', text: "**Odeur sucrée et buée grasse sur le pare-brise ?** Ce n'est pas la pluie, c'est peut-être du liquide de refroidissement. Passez au garage avant de penser au nettoyage." },
      { type: 'h2', text: 'Sécher pour de bon, moquette et mousse comprises' },
      { type: 'p', text: "La moquette d'une voiture repose sur une mousse épaisse qui peut garder l'eau des semaines. En surface tout paraît sec, dessous ça moisit. C'est l'étape que l'on saute le plus souvent, et la raison pour laquelle l'odeur revient." },
      { type: 'ol', items: [
        '**Sortez les tapis** et faites-les sécher à plat, dans une pièce chauffée.',
        "**Aspirez l'eau** avec un aspirateur à eau, en appuyant pour faire remonter ce qui est dans la mousse.",
        "**Soulevez la moquette** quand c'est possible et glissez une cale dessous, pour que l'air circule.",
        "**Faites tourner le chauffage avec la climatisation**, vitres entrouvertes : la climatisation assèche l'air, même en hiver. Toujours dehors, jamais moteur tournant dans un garage fermé.",
        "**Laissez un déshumidificateur ou un absorbeur** plusieurs jours, et contrôlez avec la main avant de remettre les tapis.",
      ] },
      { type: 'pair', id: 15, caption: "Volkswagen Golf 4 près d'Angers : la moquette et la banquette, là où l'humidité s'installe." },
      { type: 'h2', text: "Nettoyer, puis traiter l'odeur" },
      { type: 'p', text: "Une fois l'habitacle sec, aspirez et nettoyez la moquette et les sièges. En cas de moisissures visibles, mettez des gants et un masque, ouvrez les portes et ne brossez pas à sec : vous enverriez les spores dans l'air. La javel décolore les tissus, elle n'a pas sa place sur une moquette." },
      { type: 'p', text: `La [désinfection à l'ozone](/prestations/desinfection-ozone), dès ${eur(PRICE.ozone)}, vient en dernier. Elle neutralise l'odeur de moisi dans les tissus et la ventilation. Sur une moquette encore humide, l'effet ne tient pas.` },
      { type: 'h2', text: 'Éviter que ça recommence cet hiver' },
      { type: 'ul', items: [
        "**Des tapis en caoutchouc** d'octobre à mars, vidés chaque semaine.",
        '**Rien de trempé laissé dans la voiture** : parapluie, manteau, sac de sport.',
        "**Un filtre d'habitacle changé une fois par an** environ.",
        '**Les feuilles retirées** sous le pare-brise, surtout si vous vous garez sous un arbre.',
      ] },
      { type: 'h2', text: 'Quand nous appeler ?' },
      { type: 'p', text: "Quand l'eau ne rentre plus mais que l'odeur reste. La Clean Compagny ne répare ni les joints ni la climatisation : pour cela, voyez d'abord un garage. Ensuite, nous extrayons l'eau et la saleté de la moquette, nettoyons l'habitacle et terminons par l'ozone, chez vous. C'est notre [nettoyage intérieur de voiture à Angers](/prestations/nettoyage-interieur-voiture). Pour les autres odeurs, voir [enlever une mauvaise odeur dans une voiture](/conseils/enlever-mauvaise-odeur-voiture)." },
    ],
  },
  {
    slug: 'enlever-aureole-siege-voiture',
    title: "Auréole sur un siège de voiture en tissu : comment l'enlever",
    excerpt:
      "Vous avez nettoyé la tache et il reste un rond. C'est normal : l'eau a poussé la saleté sur les bords. La méthode pour la faire partir sans en créer une autre.",
    date: '2027-01-12',
    readTime: '4 min',
    metaDescription:
      "Auréole sur un siège de voiture en tissu : pourquoi elle apparaît après un nettoyage et comment l'enlever, étape par étape, sans en refaire une autre.",
    image: { src: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-avant.jpg', alt: 'Auréole sur le siège conducteur d’un Citroën C4 Picasso, avant nettoyage à Trélazé' },
    quickAnswers: [
      {
        question: 'Comment enlever une auréole sur un siège de voiture ?',
        answer:
          "Ne mouillez pas seulement l'auréole : humidifiez légèrement tout le panneau du siège, d'une couture à l'autre, avec de l'eau tiède et très peu de savon. Tamponnez avec une microfibre claire, rincez à l'eau claire, absorbez le maximum d'eau et séchez vite.",
      },
      {
        question: 'Pourquoi une auréole apparaît après avoir nettoyé une tache ?',
        answer:
          "En séchant, l'eau se déplace vers les bords de la zone mouillée et y dépose la poussière et le savon qu'elle transporte. Plus la zone mouillée est petite, plus le contour se voit.",
      },
    ],
    content: [
      { type: 'pair', before: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-avant.jpg', after: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-apres.jpg', alt: 'Auréole sur le siège conducteur d’un Citroën C4 Picasso, à Trélazé', caption: "Citroën C4 Picasso nettoyé à Trélazé : l'auréole du siège conducteur avant, le tissu uniforme après." },
      { type: 'h2', text: "D'où vient une auréole ?" },
      { type: 'p', text: "Une auréole n'est presque jamais une tache de plus : c'est la saleté du siège, déplacée par l'eau. Le liquide dissout la poussière et la transpiration déjà présentes dans le tissu, les emporte jusqu'au bord de la zone mouillée et les laisse là en séchant. Un siège gris qui paraissait propre peut donc marquer avec de l'eau claire." },
      { type: 'p', text: "Trois causes reviennent souvent : une boisson renversée, une vitre restée ouverte sous la pluie, et un détachage maison trop localisé." },
      { type: 'h2', text: 'La méthode pour un siège en tissu' },
      { type: 'ol', items: [
        "**Aspirez** tout le siège, coutures comprises. La poussière sèche s'enlève mieux avant d'avoir été mouillée.",
        "**Testez** votre mélange sous l'assise ou à l'arrière du siège : la couleur ne doit pas bouger.",
        "**Humidifiez le panneau entier**, d'une couture à l'autre, au pulvérisateur : eau tiède et quelques gouttes de savon doux par litre.",
        '**Tamponnez** avec une microfibre claire, sans frotter, du bord vers le centre.',
        "**Rincez** avec un chiffon humidifié à l'eau claire. Un reste de savon attire la poussière et fait revenir la marque.",
        "**Absorbez** l'eau avec une serviette sèche en appuyant fort, ou avec un aspirateur à eau.",
        '**Séchez vite** : portes ouvertes ou ventilation à fond. Plus le séchage est régulier, moins il y a de contour.',
      ] },
      { type: 'note', text: "**Cuir, Alcantara, sièges chauffants** : pas de pulvérisation directe. Le cuir se nettoie avec un produit dédié, l'Alcantara avec un chiffon à peine humide, et un siège chauffant ne doit jamais être détrempé." },
      { type: 'h2', text: 'Selon ce qui a coulé' },
      { type: 'table', headers: ['Origine', "Ce qu'il faut savoir", 'Le bon geste'], rows: [
        ['Pluie, eau claire', 'Ne tache pas, elle déplace la saleté du siège', 'Nettoyer le panneau entier'],
        ['Soda, jus, sirop', 'Le sucre colle et attire la poussière', "Rincer deux fois à l'eau tiède"],
        ['Café, thé', 'Colore vite la fibre', "Eau tiède savonneuse, dans l'heure si possible"],
        ['Lait, compote', 'Peu visible au début, forte odeur ensuite', 'Extraire en profondeur, pas seulement en surface'],
        ['Transpiration', 'Le sel laisse des lignes claires', 'Eau tiède, rinçage, séchage rapide'],
        ['Produit mal rincé', 'Le tissu reste poisseux', "Rincer à l'eau claire, sans rajouter de produit"],
      ] },
      { type: 'h2', text: "Quand l'auréole ne part pas" },
      { type: 'p', text: "Si la marque revient après deux essais, la saleté est dans la mousse et remonte à chaque séchage. Il faut alors une injection-extraction : une machine envoie la solution dans le siège et la ré-aspire aussitôt. Il reste peu d'eau dans la mousse, donc pas de nouvelle auréole." },
      { type: 'p', text: `À Angers et ses alentours, La Clean Compagny traite un siège taché dès ${eur(PRICE.textileCible)} (nettoyage textile ciblé) et tous les textiles de la voiture dès ${eur(PRICE.textileComplet)}, seuls ou avec un [nettoyage intérieur de voiture](/prestations/nettoyage-interieur-voiture). Pour une tache fraîche, commencez par nos conseils pour [détacher un siège en tissu](/conseils/enlever-tache-siege-tissu-voiture).` },
    ],
  },
  {
    slug: 'micro-rayures-carrosserie-voiture',
    title: 'Micro-rayures sur la carrosserie : les reconnaître et les enlever',
    metaTitle: "Micro-rayures sur la carrosserie : comment les enlever",
    excerpt:
      "Au soleil, votre peinture montre des toiles d'araignée. Le test de l'ongle pour savoir si ça se rattrape, la bonne prestation pour chaque défaut et son prix.",
    date: '2027-01-19',
    readTime: '5 min',
    metaDescription:
      "Micro-rayures sur la carrosserie : le test de l'ongle, lustrage ou polissage selon le défaut, les prix à Angers et les gestes de lavage qui les évitent.",
    image: { src: '/images/lustrage/bmw-x1-rayure-lustrage-angers-avant.jpg', alt: 'Rayure sur la portière d’un BMW X1 avant un lustrage à domicile à Angers' },
    quickAnswers: [
      {
        question: 'Comment enlever des micro-rayures sur une voiture ?',
        answer:
          "Un polissage les efface en retirant une très fine couche de vernis. Un lustrage les atténue et ravive la brillance, sans toutes les supprimer. Si votre ongle accroche dans la rayure, elle a traversé le vernis : il faut un carrossier, aucun polissage ne la fera disparaître.",
      },
      {
        question: "D'où viennent les micro-rayures en toile d'araignée ?",
        answer:
          "Presque toujours du lavage : brosses de portique chargées de sable, éponge tombée par terre, carrosserie essuyée à sec. Chaque passage trace des rayures très fines, visibles au soleil ou sous une lampe.",
      },
    ],
    content: [
      { type: 'h2', text: "Le test de l'ongle : surface ou profonde ?" },
      { type: 'p', text: "Passez l'ongle doucement en travers de la rayure, sur une voiture propre. S'il glisse, la marque est dans le vernis et se corrige. S'il accroche, le vernis est entamé en profondeur. Si vous voyez du blanc, du gris ou la tôle, la peinture est touchée : c'est le travail d'un carrossier." },
      { type: 'h2', text: 'Quel défaut, quelle solution, quel prix ?' },
      { type: 'table', headers: ['Ce que vous voyez', "Ce que c'est", 'La solution', 'Prix (citadine)'], rows: [
        ['Peinture terne, sans marque nette', 'Voile de surface', 'Lustrage minute ou Express', `dès ${eur(PRICE.minute)} ou dès ${eur(PRICE.express)}`],
        ["Toile d'araignée au soleil", 'Micro-rayures de lavage', 'Lustrage Finition ou correction avancée', `dès ${eur(PRICE.finition)} ou dès ${eur(PRICE.correction)}`],
        ['Cercles réguliers sous une lampe', "Hologrammes d'un polissage mal fini", 'Correction avancée', `dès ${eur(PRICE.correction)}`],
        ["Trace isolée où l'ongle n'accroche pas", 'Frottement léger', "Selon l'état, à voir sur photo", 'au devis'],
        ["Rayure où l'ongle accroche", 'Vernis traversé', 'Carrossier', 'hors de nos prestations'],
      ] },
      { type: 'p', text: `Un lustrage se fait toujours sur une carrosserie lavée. Un lavage extérieur, dès ${eur(PRICE.lavage)}, s'ajoute donc à chaque lustrage : pour une citadine, un lustrage minute démarre à ${eur(PRICE.minute + PRICE.lavage)} au total.` },
      { type: 'pair', before: '/images/lustrage/bmw-x1-rayure-lustrage-angers-avant.jpg', after: '/images/lustrage/bmw-x1-rayure-lustrage-angers-apres.jpg', alt: 'Rayure sur la portière d’un BMW X1 lustrée à domicile à Angers', caption: 'BMW X1 : trace de poteau sur la portière, avant et après un lustrage à domicile.' },
      { type: 'h2', text: 'Ce que fait vraiment un polissage' },
      { type: 'p', text: "Le polissage ne remplit pas les rayures. Il abaisse le vernis autour d'elles jusqu'à ce qu'elles disparaissent. Or le vernis d'une voiture ne fait que quelques dizaines de microns, moins qu'une feuille de papier. C'est pour cela qu'on ne polit pas une carrosserie tous les six mois, et qu'on choisit toujours la pâte la moins agressive qui donne le résultat." },
      { type: 'p', text: "Pour choisir entre les deux prestations, lisez [polissage ou lustrage, quelle différence ?](/conseils/polissage-ou-lustrage-quelle-difference)" },
      { type: 'h2', text: 'Les éviter au prochain lavage' },
      { type: 'ul', items: [
        '**Prélavez avant de toucher** : mousse ou haute pression, pour décoller le sable.',
        '**Prenez deux seaux** : un pour le shampoing, un pour rincer le gant. Le sable reste dans le second.',
        "**Utilisez un gant en microfibre**, jamais une éponge de cuisine, jamais un gant tombé par terre.",
        '**Séchez en tamponnant** avec une grande serviette microfibre.',
        "**N'essuyez jamais une carrosserie sèche et poussiéreuse**, même pour une fiente. Mouillez d'abord.",
      ] },
      { type: 'h2', text: 'Après un polissage, protéger' },
      { type: 'p', text: "Une peinture qui vient d'être polie n'a plus de protection : c'est le bon moment pour en remettre une. Une cire tient quelques semaines, un [traitement céramique](/prestations/traitement-ceramique) plusieurs années. Les deux sont comparés dans [céramique ou cire, que choisir ?](/conseils/traitement-ceramique-vs-cire)" },
      { type: 'p', text: "Pour un premier avis, envoyez-nous une photo prise au soleil ou avec la lampe du téléphone, de biais. Nous vous disons si un [lustrage ou un polissage à Angers](/prestations/lustrage-polissage) suffit, ou s'il vaut mieux voir un carrossier." },
    ],
  },
  {
    slug: 'nettoyer-canape-tissu',
    title: "Comment nettoyer un canapé en tissu sans laisser d'auréoles ?",
    metaTitle: "Comment nettoyer un canapé en tissu sans auréoles ?",
    excerpt:
      "Une lettre sur l'étiquette dit si votre canapé supporte l'eau. La lire, choisir la bonne méthode, et traiter chaque tache sans en créer une plus grande.",
    date: '2027-01-26',
    readTime: '5 min',
    metaDescription:
      "Nettoyer un canapé en tissu sans auréoles : lire le code W, S, WS ou X, la méthode coussin par coussin, tache par tache, et quand appeler un pro à Angers.",
    image: { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Tapis de voiture brossé à la main par La Clean Compagny, à Angers' },
    quickAnswers: [
      {
        question: 'Comment nettoyer un canapé en tissu ?',
        answer:
          "Aspirez, lisez le code d'entretien sur l'étiquette, testez sur une zone cachée, puis nettoyez un coussin entier après l'autre avec peu d'eau tiède et un savon doux. Rincez, absorbez l'eau et ouvrez les fenêtres. Un canapé détrempé sèche mal et finit par sentir le renfermé.",
      },
      {
        question: 'Que veut dire W, S, WS ou X sur un canapé ?',
        answer:
          "W : nettoyage à l'eau. S : solvant uniquement, pas d'eau. WS : les deux conviennent. X : aspirateur seulement, ni eau ni produit.",
      },
    ],
    content: [
      { type: 'h2', text: "Commencez par l'étiquette : W, S, WS ou X" },
      { type: 'p', text: "Cette lettre décide de tout. Elle se trouve sous un coussin d'assise ou sous le canapé." },
      { type: 'table', headers: ['Code', 'Ce que le tissu supporte', 'En pratique'], rows: [
        ['W', "Un nettoyage à base d'eau", 'Eau tiède et savon doux, ou shampouineuse'],
        ['S', 'Un solvant, sans eau', 'Produit spécial tissu, ou professionnel'],
        ['WS', 'Eau ou solvant', 'Les deux méthodes, après un essai'],
        ['X', "L'aspirateur et la brosse douce", 'Ni eau ni produit : demandez un avis'],
      ] },
      { type: 'p', text: "Sans étiquette, faites un essai à l'arrière du dossier et attendez que ce soit sec avant de juger : certaines couleurs ne bougent qu'au séchage." },
      { type: 'h2', text: 'La méthode, coussin par coussin' },
      { type: 'ol', items: [
        "**Aspirez** l'assise, le dossier et les coutures avec l'embout brosse.",
        '**Traitez les taches** une par une, en tamponnant du bord vers le centre.',
        "**Nettoyez le coussin entier**, d'une couture à l'autre. Un nettoyage limité à la tache laisse un contour.",
        "**Rincez** avec un chiffon humidifié à l'eau claire : un reste de savon attire la poussière.",
        "**Absorbez** l'eau avec une serviette, en appuyant de tout votre poids.",
        '**Séchez** fenêtres ouvertes, coussins relevés, et attendez que ce soit sec au toucher avant de vous rasseoir.',
      ] },
      { type: 'h2', text: 'Les taches, une par une' },
      { type: 'table', headers: ['Tache', 'Le bon geste', "L'erreur à éviter"], rows: [
        ['Vin rouge, jus', "Éponger, puis tamponner à l'eau froide savonneuse", 'Frotter, qui étale la couleur'],
        ['Gras, beurre', 'Terre de Sommières quelques heures, puis aspirer', "Mettre de l'eau en premier"],
        ['Café, thé', 'Eau tiède savonneuse, puis rinçage', 'Laisser sécher'],
        ['Sang', 'Eau froide uniquement', "L'eau chaude, qui fixe la tache"],
        ["Urine d'animal", 'Nettoyant enzymatique, puis rinçage', 'La javel et la vapeur'],
      ] },
      { type: 'note', text: "**Jamais de javel sur de l'urine** : le mélange dégage des vapeurs irritantes, dangereuses à respirer. Et jamais de javel avec du vinaigre." },
      { type: 'h2', text: 'Louer une machine ou appeler un professionnel ?' },
      { type: 'p', text: "Une machine louée convient à un canapé en bon état, sur un tissu W ou WS, si vous avez une demi-journée. Pour un grand canapé, des taches anciennes ou une odeur d'animal, un professionnel est le choix le plus sûr. Les coûts réels sont comparés dans [shampouineuse louée ou professionnel ?](/comparatifs/shampouineuse-ou-professionnel-canape)" },
      { type: 'p', text: "La Clean Compagny réalise le [nettoyage de canapé à domicile à Angers](/prestations/nettoyage-canape) par injection-extraction. Envoyez une photo du canapé et des taches : vous recevez un prix avant tout déplacement." },
    ],
  },
  {
    slug: 'nettoyer-vomi-voiture',
    title: "Vomi dans la voiture : comment nettoyer et enlever l'odeur",
    excerpt:
      "Les dix premières minutes comptent plus que le produit. Les gestes dans l'ordre, les endroits que l'on oublie, et les précautions avec un siège enfant.",
    date: '2027-02-02',
    readTime: '4 min',
    metaDescription:
      "Vomi dans la voiture : les gestes dans l'ordre pour nettoyer un siège, enlever l'odeur et traiter un siège enfant ou une ceinture sans les abîmer.",
    image: { pair: 16 },
    quickAnswers: [
      {
        question: 'Comment nettoyer du vomi sur un siège de voiture ?',
        answer:
          "Mettez des gants, retirez le plus gros avec un carton ou une raclette sans étaler, puis tamponnez à l'eau froide avec un peu de savon. Couvrez de bicarbonate quelques heures, aspirez et rincez. Pas d'eau chaude : elle fixe la tache et l'odeur.",
      },
      {
        question: "Comment enlever l'odeur de vomi dans une voiture ?",
        answer:
          "L'odeur vient de ce qui a coulé sous la surface : mousse du siège, rails, boucle de ceinture, moquette. Nettoyez ces endroits avec un produit enzymatique ou une injection-extraction, laissez sécher complètement, puis ajoutez un traitement à l'ozone si l'odeur reste.",
      },
    ],
    content: [
      { type: 'h2', text: 'Dans les dix premières minutes' },
      { type: 'ol', items: [
        '**Garez-vous et ouvrez les portes.** Enfilez des gants, ou des sacs plastique faute de mieux.',
        '**Retirez le plus gros** avec un carton rigide, en ramenant vers le centre. Ne frottez pas : vous feriez entrer le liquide dans la mousse.',
        "**Absorbez** avec de l'essuie-tout, en appuyant.",
        "**Tamponnez à l'eau froide**, avec un peu de savon doux si vous en avez. À défaut, une bouteille d'eau suffit pour diluer.",
        "**Couvrez de bicarbonate** en arrivant, laissez agir plusieurs heures, puis aspirez.",
      ] },
      { type: 'h2', text: "Les endroits que l'on oublie" },
      { type: 'p', text: "Si l'odeur revient deux jours plus tard, c'est presque toujours l'un de ces cinq endroits." },
      { type: 'ul', items: [
        "**La fente** entre l'assise et le dossier.",
        '**Les rails du siège avant**, où le liquide coule et sèche.',
        '**La boucle de la ceinture** et sa gaine.',
        '**Sous le siège enfant**, entre la coque et la banquette.',
        '**Le vide-poche de la porte**, côté passager malade.',
      ] },
      { type: 'pair', id: 16, caption: "Peugeot 5008, voiture familiale nettoyée près d'Angers : les fentes entre les assises se vident en premier." },
      { type: 'h2', text: 'Siège enfant et ceintures : la sécurité avant la propreté' },
      { type: 'p', text: "La housse d'un siège enfant se démonte et se lave selon son étiquette. Les sangles, non : pas de machine, pas de javel, pas de produit fort, seulement un chiffon humide et un savon doux, comme le demandent la plupart des notices. Même règle pour les ceintures de la voiture : tirez-les à fond, nettoyez-les, laissez-les sécher déroulées. Une sangle attaquée par un produit peut perdre sa résistance." },
      { type: 'h2', text: "Pourquoi l'odeur revient quand il fait chaud" },
      { type: 'p', text: "La chaleur réactive ce qui a séché dans la mousse. Tant que la source est là, aucun parfum ne tient. Une injection-extraction la retire, puis la [désinfection à l'ozone](/prestations/desinfection-ozone) neutralise ce qui reste dans l'air et la ventilation. Les autres odeurs tenaces sont traitées dans [enlever une mauvaise odeur dans une voiture](/conseils/enlever-mauvaise-odeur-voiture)." },
      { type: 'h2', text: "Si c'est une gastro" },
      { type: 'p', text: "Fermez les déchets dans un sac, lavez-vous les mains après avoir retiré les gants, et désinfectez les surfaces dures que tout le monde touche : poignées, boucles, volant, boutons de vitres. Choisissez un désinfectant virucide adapté aux plastiques. La javel reste interdite sur les tissus et ne se mélange jamais à du vinaigre." },
      { type: 'h2', text: 'Faire nettoyer la voiture à Angers' },
      { type: 'p', text: `Pour une place touchée, un nettoyage textile ciblé démarre à ${eur(PRICE.textileCible)}. Si le liquide a coulé dans les rails et la moquette, la formule [Sortie de Concession](/prestations/nettoyage-interieur-voiture), dès ${eur(PRICE.sortie)}, traite tout l'habitacle, et l'ozone s'ajoute dès ${eur(PRICE.ozone)}. La Clean Compagny vient chez vous, à Angers et dans ses alentours : vous n'avez pas à reprendre le volant.` },
    ],
  },
  {
    slug: 'frequence-nettoyage-voiture',
    title: 'À quelle fréquence faut-il nettoyer sa voiture ?',
    excerpt:
      "Une fois par mois, par saison, par an ? Le bon rythme dépend de votre usage. Un repère pour chaque situation, et les saletés qui n'attendent pas.",
    date: '2027-02-09',
    readTime: '4 min',
    metaDescription:
      "À quelle fréquence nettoyer sa voiture ? Un repère pour l'intérieur et l'extérieur selon votre usage : ville, autoroute, enfants, chien, voiture garée dehors.",
    image: { pair: 5 },
    quickAnswers: [
      {
        question: 'À quelle fréquence faut-il nettoyer sa voiture ?',
        answer:
          "Pour un usage quotidien, comptez un lavage extérieur par mois et un nettoyage intérieur complet tous les deux à trois mois. Avec un chien, des enfants ou une voiture garée sous des arbres, rapprochez les passages. Fientes, résine et insectes se retirent dans les jours qui suivent.",
      },
      {
        question: 'Est-ce mauvais de laver sa voiture trop souvent ?',
        answer:
          "Non, si le lavage est doux. C'est la méthode qui abîme la peinture, pas le nombre de lavages : un gant propre et deux seaux font moins de mal qu'un passage de rouleaux par mois.",
      },
    ],
    content: [
      { type: 'h2', text: 'Le bon rythme selon votre usage' },
      { type: 'p', text: "Ce sont des repères, pas des obligations : l'état de la voiture décide toujours." },
      { type: 'table', headers: ['Votre situation', 'Intérieur complet', 'Extérieur'], rows: [
        ['Ville, petits trajets', 'Tous les 3 à 4 mois', 'Une fois par mois'],
        ['Trajets quotidiens, autoroute', 'Tous les 2 à 3 mois', 'Toutes les 2 à 3 semaines'],
        ['Enfants en bas âge', 'Tous les 2 mois', 'Une fois par mois'],
        ['Chien dans la voiture', 'Tous les 2 mois, poils retirés chaque semaine', 'Une fois par mois'],
        ['Garée dehors, sous des arbres', 'Tous les 3 à 4 mois', 'Toutes les 2 semaines'],
        ['Voiture qui roule peu', 'Deux fois par an', "Avant et après l'hiver"],
      ] },
      { type: 'h2', text: "Ce qui n'attend pas le prochain lavage" },
      { type: 'ul', items: [
        "**Fientes d'oiseaux** : elles sont acides et marquent le vernis, surtout au soleil. Mouillez, laissez ramollir, essuyez sans frotter.",
        '**Résine et insectes** : plus ils sèchent, plus il faut frotter, donc rayer.',
        "**Sel de déneigement** : un rinçage du bas de caisse et des passages de roue dès que la route est sèche.",
        "**Lait, jus ou soda sur un siège** : l'odeur s'installe en quelques jours. Voir [détacher un siège en tissu](/conseils/enlever-tache-siege-tissu-voiture).",
      ] },
      { type: 'h2', text: 'Un calendrier simple sur une année' },
      { type: 'ul', items: [
        "**Mars** : grand nettoyage de sortie d'hiver, intérieur et extérieur, pour retirer le sel et l'humidité.",
        '**Juin** : intérieur avant les vacances, protection de la carrosserie avant le soleil.',
        "**Septembre** : insectes de l'été, sable dans les moquettes.",
        "**Novembre** : tapis d'hiver, joints et phares. La liste complète est dans [préparer sa voiture pour l'hiver](/conseils/preparer-voiture-hiver).",
      ] },
      { type: 'pair', id: 5, caption: "Hyundai Tucson nettoyé près d'Angers : l'usage quotidien marque d'abord les sièges et le plancher." },
      { type: 'h2', text: 'Et une sellerie en cuir ?' },
      { type: 'p', text: "Un dépoussiérage régulier, puis un nettoyage et une crème une à deux fois par an. Le siège conducteur et le volant s'usent en premier. Les bons gestes sont dans [entretenir un intérieur cuir](/conseils/entretenir-interieur-cuir-bons-gestes)." },
      { type: 'h2', text: "Programmer plutôt que d'y penser" },
      { type: 'p', text: `Si vous n'avez pas envie de tenir un calendrier, le [Pass Entretien](/prestations) prévoit les passages à l'avance sur douze mois : deux passages dès ${eur(PRICE.pass2)} par an, quatre dès ${eur(PRICE.pass4)} par an pour une citadine. À l'unité, un [nettoyage de voiture à domicile à Angers](/) démarre à ${eur(PRICE.coup)}. Tous les montants par véhicule sont sur la page [tarifs](/tarifs).` },
    ],
  },
  {
    slug: 'tache-urine-matelas',
    title: "Tache d'urine sur un matelas : comment l'enlever, odeur comprise",
    metaTitle: "Tache d'urine sur un matelas : comment l'enlever ?",
    excerpt:
      "Le savon enlève la couleur, pas l'odeur. Les gestes pour une tache fraîche, la méthode pour une tache ancienne, et les produits à ne surtout pas utiliser.",
    date: '2027-02-16',
    readTime: '4 min',
    metaDescription:
      "Tache d'urine sur un matelas : les gestes pour une tache fraîche ou ancienne, pourquoi l'odeur revient, et les produits à éviter (eau chaude, vapeur, javel).",
    image: { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Tapis de voiture brossé à la main par La Clean Compagny, à Angers' },
    quickAnswers: [
      {
        question: "Comment enlever une tache d'urine sur un matelas ?",
        answer:
          "Tache fraîche : épongez en appuyant, tamponnez à l'eau froide avec un peu de savon, couvrez de bicarbonate plusieurs heures, aspirez. Tache sèche : appliquez un nettoyant enzymatique, laissez agir le temps indiqué, absorbez et séchez. Ni eau chaude, ni vapeur, ni javel.",
      },
      {
        question: "Pourquoi l'odeur d'urine revient-elle ?",
        answer:
          "En séchant, l'urine laisse des cristaux d'acide urique qui se remettent à sentir dès qu'il fait humide ou chaud. L'eau et le savon les dissolvent mal : ce sont les enzymes qui les décomposent.",
      },
    ],
    content: [
      { type: 'h2', text: 'Tache fraîche : les bons gestes' },
      { type: 'ol', items: [
        "**Retirez les draps** et épongez avec une serviette sèche, en appuyant de tout votre poids. Changez de serviette jusqu'à ce qu'elle ressorte presque sèche.",
        "**Tamponnez à l'eau froide** avec quelques gouttes de savon doux. Peu d'eau : elle descend dans le matelas et n'en ressort pas seule.",
        "**Absorbez** à nouveau, puis couvrez la zone de bicarbonate.",
        '**Attendez plusieurs heures**, idéalement toute la journée, puis aspirez.',
        "**Aérez** fenêtre ouverte, matelas relevé si possible, et ne refaites le lit qu'une fois la surface sèche.",
      ] },
      { type: 'h2', text: 'Tache ancienne ou déjà sèche' },
      { type: 'p', text: "Une tache sèche demande un nettoyant enzymatique, vendu en animalerie ou au rayon entretien. Il faut en mettre assez pour atteindre la même profondeur que l'urine, puis lui laisser le temps indiqué sur le flacon. La couleur jaune peut rester un peu visible, alors que l'odeur, elle, a disparu." },
      { type: 'p', text: "L'eau oxygénée à 3 % atténue la couleur, mais elle éclaircit aussi le tissu : essayez d'abord sur le côté du matelas, et ne la mélangez à aucun autre produit." },
      { type: 'h2', text: 'Les quatre erreurs qui aggravent la tache' },
      { type: 'table', headers: ["L'erreur", 'Ce qui se passe'], rows: [
        ['Eau chaude ou nettoyeur vapeur', "La chaleur fixe la tache et l'odeur"],
        ['Eau de Javel', "Au contact de l'urine, elle dégage des vapeurs dangereuses à respirer"],
        ['Détremper le matelas', "Il ne sèche pas à cœur, l'odeur de moisi remplace la première"],
        ['Vaporiser du parfum', "Deux odeurs au lieu d'une"],
      ] },
      { type: 'h2', text: 'Mousse, latex ou ressorts : ce que ça change' },
      { type: 'p', text: "Un matelas en mousse à mémoire de forme absorbe comme une éponge et sèche très lentement : utilisez le moins d'eau possible. Le latex n'aime pas le soleil direct, séchez-le à l'ombre. Un matelas à ressorts sèche plus vite, parce que l'air y circule." },
      { type: 'h2', text: 'Protéger, surtout avec un enfant ou un animal' },
      { type: 'p', text: "Une alèse imperméable coûte moins cher que n'importe quel nettoyage, et se lave en machine. Avec un enfant en apprentissage de la propreté, gardez-en deux : une sur le lit, une au lavage. Avec un chat ou un chien, traitez la zone aux enzymes dès le premier accident, sinon l'odeur l'incite à revenir." },
      { type: 'h2', text: 'Quand faire appel à un professionnel ?' },
      { type: 'p', text: "Quand la tache est ancienne, que l'odeur revient, ou que le matelas est grand et difficile à déplacer. La Clean Compagny réalise le [nettoyage de matelas à domicile à Angers](/prestations/nettoyage-matelas) par extraction à faible humidité, et peut traiter le [canapé](/prestations/nettoyage-canape) ou un [siège de voiture](/prestations/nettoyage-interieur-voiture) lors du même passage. Le prix est fixé sur photo, avant de venir." },
    ],
  },
  {
    slug: 'enlever-sel-deneigement-voiture',
    title: 'Sel de déneigement sur la voiture : comment bien le rincer',
    excerpt:
      "Après les nuits de gel, le sel reste caché là où on ne regarde pas : passages de roue, bas de caisse, moquette. Où le chercher et comment l'enlever.",
    date: '2027-02-23',
    readTime: '4 min',
    metaDescription:
      "Sel de déneigement sur la voiture : où il se cache, comment rincer passages de roue, dessous et moquette en fin d'hiver, et quand appeler un pro à Angers.",
    image: { src: '/images/exterieur/ferrari-california-lavage-prestige-angers.jpg', alt: "Arrière d'une Ferrari California couvert de mousse pendant un lavage extérieur à Angers" },
    quickAnswers: [
      {
        question: 'Comment enlever le sel de déneigement sur une voiture ?',
        answer:
          "Rincez longuement à l'eau claire, en commençant par les passages de roue, le bas de caisse et le dessous, puis lavez la carrosserie. Le sel se dissout dans l'eau : c'est le temps de rinçage qui compte, pas la force du produit. Terminez par le bas des portes et la moquette, que l'on oublie souvent.",
      },
      {
        question: "Le sel abîme-t-il la voiture même si l'hiver est doux ?",
        answer:
          "Oui, s'il reste en place. Quelques nuits de gel suffisent pour que les routes soient salées, et le sel collé dans un passage de roue garde l'humidité contre le métal. Le risque est plus fort là où la peinture est déjà écaillée ou rayée.",
      },
    ],
    content: [
      { type: 'h2', text: 'Où se cache le sel en fin d’hiver' },
      { type: 'p', text: "Autour d'Angers, il neige peu, mais les routes sont salées quand il gèle. Le sel remonte avec l'eau projetée par les pneus et sèche dans des endroits que la pluie n'atteint pas. Sur la peinture, il fait un voile blanc facile à voir. Le reste ne se voit pas, et c'est là qu'il fait le plus de dégâts." },
      { type: 'table', headers: ["L'endroit", 'Ce que le sel y fait', 'Le bon geste'], rows: [
        ['Passages de roue', "Il se mélange à la boue et garde l'humidité", 'Jet de bas en haut, puis brosse souple'],
        ['Bas de caisse', "Il s'accroche aux éclats de gravillons", 'Rinçage long, sur toute la longueur'],
        ['Dessous de la voiture', 'Il touche les fixations et l’échappement', 'Piste équipée de jets par en dessous'],
        ['Bas et chants de porte', "Il reste dans les plis et près des trous d'écoulement", 'Chiffon humide, portes ouvertes'],
        ['Jantes', 'Il colle à la poussière de frein', 'Nettoyant jantes, brosse, rinçage'],
        ['Tapis et moquette', 'Il laisse des traces blanches et garde le tissu humide', 'Aspirer à sec, puis eau tiède'],
      ] },
      { type: 'h2', text: 'La méthode, dans le bon ordre' },
      { type: 'ol', items: [
        '**Choisissez une journée au-dessus de 5 °C**, sans gel annoncé la nuit suivante.',
        "**Rincez avant de toucher.** Du sel sec frotté avec une éponge raye le vernis comme du sable.",
        "**Commencez par le bas** : passages de roue, bas de caisse, arrière des pare-chocs. Restez plusieurs secondes sur chaque zone, jusqu'à ce que l'eau ressorte claire.",
        '**Rincez le dessous** sur une piste de lavage équipée pour cela. Chez vous, un jet tenu à la main n’atteint que les bords.',
        '**Lavez la carrosserie** au gant, avec deux seaux, puis rincez et séchez.',
        "**Ouvrez les quatre portes et le coffre**, essuyez les seuils et les chants, et vérifiez que les petits trous d'écoulement en bas des portes ne sont pas bouchés.",
      ] },
      { type: 'note', text: "**Nettoyeur haute pression** : gardez vos distances avec les pneus, les joints, les capteurs et une peinture écaillée. Pour une voiture électrique ou hybride, regardez la notice avant de diriger un jet sous la voiture." },
      { type: 'h2', text: 'Les traces blanches sur la moquette' },
      { type: 'p', text: "Elles viennent des chaussures. Laissez sécher, brossez doucement et aspirez : une bonne partie du sel part ainsi, sans eau. Tamponnez ensuite avec un chiffon humidifié à l'eau tiède, absorbez aussitôt avec une serviette, et recommencez jusqu'à ce que la trace disparaisse. Trop d'eau d'un coup ferait descendre le sel dans la mousse, et la marque reviendrait en séchant." },
      { type: 'pair', id: 8, caption: "Peugeot nettoyée près d'Angers : sable et terre ramenés par les chaussures, avant et après." },
      { type: 'p', text: "Si la moquette est encore humide au toucher plusieurs jours après, cherchez d'où vient l'eau avant de nettoyer. Nous l'expliquons dans [trouver la cause d'une odeur d'humidité](/conseils/enlever-odeur-humidite-voiture)." },
      { type: 'h2', text: 'Ce que le lavage ne répare pas' },
      { type: 'p', text: "Un rinçage arrête l'action du sel, il n'enlève pas la rouille. De petits points orange en surface peuvent être des particules de fer déposées sur la peinture, qui partent avec une décontamination. Une cloque, une peinture qui se soulève ou une rouille qui s'effrite sous le doigt, c'est le travail d'un carrossier. Plus on le voit tôt, moins la réparation est lourde." },
      { type: 'h2', text: 'Faire le nettoyage de sortie d’hiver à Angers' },
      { type: 'p', text: `Pour une voiture qui a passé l'hiver dehors, notre [lavage extérieur approfondi à domicile](/prestations/lavage-exterieur-domicile), dès ${eur(PRICE.approfondi)}, comprend les passages de roue en profondeur et une décontamination légère. Pour le châssis lui-même, une piste avec des jets par en dessous reste la bonne solution, et nous vous le dirons.` },
      { type: 'p', text: `Si l'intérieur a souffert aussi, la formule [Sortie de Concession](/prestations/nettoyage-interieur-voiture), dès ${eur(PRICE.sortie)}, comprend le shampouinage des tapis et donne droit au lavage extérieur classique à −50 %, dès ${eur(PRICE.lavagePromo)}. Nous intervenons chez vous, à Angers et dans ses alentours, et vous [réservez en quelques clics](/reserver). Pour l'hiver prochain, voyez [comment préparer sa voiture avant le froid](/conseils/preparer-voiture-hiver).` },
    ],
  },
  {
    slug: 'nettoyer-utilitaire-professionnel',
    title: 'Nettoyer un utilitaire : cabine, chargement et bon rythme',
    excerpt:
      "Un fourgon se salit autrement qu'une voiture. Par où commencer, comment traiter un plancher en bois, à quel rythme selon votre métier, et ce qu'il faut savoir sur la TVA.",
    date: '2027-03-02',
    readTime: '5 min',
    metaDescription:
      "Nettoyer un utilitaire ou un fourgon : la méthode pour la cabine et le chargement, le bon rythme selon le métier, la TVA, et le nettoyage sur site à Angers.",
    image: { src: '/images/evenements/enzo-nettoyage-utilitaire-angers.jpg', alt: "Nettoyage de la cabine d'un utilitaire par La Clean Compagny, à Angers" },
    quickAnswers: [
      {
        question: 'Comment nettoyer un utilitaire ?',
        answer:
          "Videz d'abord la zone de chargement, puis nettoyez de l'arrière vers l'avant et du haut vers le bas : parois, plancher, cabine, sièges, tapis. Aspirez toujours avant de mouiller, utilisez peu d'eau sur un plancher en bois, et laissez les portes ouvertes jusqu'au séchage complet.",
      },
      {
        question: 'À quelle fréquence nettoyer un véhicule professionnel ?',
        answer:
          "Une aspiration rapide par semaine et un nettoyage complet tous les trois mois conviennent à la plupart des utilitaires. Sur les chantiers, ou quand plusieurs conducteurs se partagent le véhicule, comptez plutôt tous les deux mois.",
      },
    ],
    content: [
      { type: 'h2', text: 'La zone de chargement, en premier' },
      { type: 'p', text: "Commencez par l'arrière : la poussière que vous allez soulever retombera en partie dans la cabine." },
      { type: 'ol', items: [
        "**Videz tout**, étagères et caisses comprises. C'est aussi le moment de trier et de retrouver les outils perdus.",
        "**Aspirez** le plancher, les angles, les rails et le bas des parois. Un balai déplace la poussière fine, un aspirateur la retire.",
        '**Essuyez les parois** avec une microfibre humide et un dégraissant doux, du haut vers le bas.',
        "**Traitez le plancher selon sa matière.** Le bois et le contreplaqué gonflent quand on les détrempe : serpillière bien essorée, pas de jet. Le caoutchouc et la résine supportent une brosse et plus d'eau. La tôle nue se sèche tout de suite, surtout si elle est rayée.",
        "**Laissez ouvert** jusqu'à ce que tout soit sec avant de recharger.",
      ] },
      { type: 'h2', text: 'La cabine : ce que vos mains touchent toute la journée' },
      { type: 'p', text: "Volant, levier de vitesse, frein à main, poignées, écran, accoudoir : ces surfaces sont les plus sales et les plus oubliées. Nettoyez-les avec une microfibre humide et un produit prévu pour les plastiques, jamais pulvérisé directement sur un écran ou des boutons. Aspirez ensuite sous les sièges et dans les rails, puis lavez les tapis en caoutchouc à part." },
      { type: 'pair', before: '/images/btp/nettoyage-utilitaire-renault-angers-avant.jpg', after: '/images/btp/nettoyage-utilitaire-renault-angers-apres.jpg', alt: 'Cabine d’utilitaire Renault nettoyée à Angers', caption: 'Utilitaire Renault à Angers : le plancher et le marchepied de la cabine, avant et après.' },
      { type: 'h2', text: 'Quel rythme selon votre métier ?' },
      { type: 'p', text: "Ce sont des repères. L'état réel du véhicule décide." },
      { type: 'table', headers: ['Votre usage', 'Ce qui salit le plus', 'Nettoyage complet'], rows: [
        ['Chantier, maçonnerie, plâtrerie', 'Poussière fine, boue, ciment', 'Tous les 2 mois'],
        ['Espaces verts', 'Terre, herbe, humidité', 'Tous les 2 à 3 mois'],
        ['Livraison, tournées', 'Poignées, sièges, marchepieds', 'Tous les 2 à 3 mois'],
        ['Dépannage, maintenance', 'Graisse, petites pièces', 'Tous les 3 mois'],
        ['Véhicule de visite client', 'Miettes, poussière, traces de doigts', 'Tous les 3 mois, lavage chaque mois'],
        ['Véhicule partagé', 'Volant, commandes, odeurs', 'Tous les 2 mois'],
      ] },
      { type: 'note', text: "**Amiante, plomb, produits chimiques** : un véhicule qui a pu transporter ces matières ne se nettoie pas avec un aspirateur classique. Il faut une entreprise spécialisée. Et pour le transport d'aliments, suivez d'abord votre plan d'hygiène : un nettoyage esthétique ne le remplace pas." },
      { type: 'h2', text: 'La TVA du nettoyage est-elle récupérable ?' },
      { type: 'p', text: "Cela dépend du véhicule. L'administration fiscale exclut du droit à déduction les véhicules conçus pour transporter des personnes, ainsi que les services qui s'y rapportent. Une camionnette ou un fourgon conçu pour les marchandises n'est pas visé par cette exclusion : la TVA de son entretien suit alors les règles habituelles de votre entreprise. Il existe des cas particuliers, comme certains pick-up ou le transport de personnes. Votre expert-comptable vous le confirmera. La règle est détaillée sur le [site officiel du BOFiP](https://bofip.impots.gouv.fr/doctrine/BOI-TVA-DED-30-30-20)." },
      { type: 'h2', text: 'Le faire vous-même ou le confier ?' },
      { type: 'p', text: "L'aspiration et les plastiques se font très bien en interne, à condition de bloquer un moment fixe. Un professionnel devient utile pour des sièges tachés, une odeur installée, un véhicule à rendre ou à revendre, ou quand plusieurs véhicules sont à traiter le même jour. Pour un contrat de location qui se termine, voir [le nettoyage avant une restitution](/conseils/nettoyage-voiture-restitution-loa-lld)." },
      { type: 'p', text: "La Clean Compagny intervient sur votre site, à Angers et dans ses alentours : dépôt, parking d'entreprise ou domicile. Pour un seul utilitaire, les prix figurent sur la page [tarifs](/tarifs). Pour plusieurs véhicules, notre [service de nettoyage de flotte](/pro) prévoit une facture groupée et un tarif dégressif selon le volume : [demandez un devis professionnel](/devis?pro=1)." },
    ],
  },
  {
    slug: 'nettoyer-siege-auto-enfant',
    title: "Comment nettoyer un siège auto enfant sans l'abîmer ?",
    excerpt:
      "La housse se lave, les sangles presque jamais. Ce qui passe en machine, ce qu'un chiffon humide suffit à nettoyer, et les produits à tenir loin du harnais.",
    date: '2027-03-09',
    readTime: '4 min',
    metaDescription:
      "Nettoyer un siège auto bébé ou enfant : housse, coque, harnais et boucle, pièce par pièce, avec les produits à éviter et la banquette à ne pas oublier.",
    image: { pair: 9 },
    quickAnswers: [
      {
        question: 'Comment nettoyer un siège auto pour enfant ?',
        answer:
          "Sortez le siège de la voiture, photographiez le passage des sangles, puis aspirez. Lavez la housse selon son étiquette, essuyez la coque et les sangles avec un chiffon humide et un peu de savon doux. Laissez sécher à l'air, remontez avec la notice sous les yeux.",
      },
      {
        question: "Peut-on laver les sangles d'un siège auto en machine ?",
        answer:
          "Non. Le lavage en machine, la javel et les détachants forts peuvent affaiblir les fibres qui retiennent l'enfant en cas de choc. Un chiffon humide et un savon doux suffisent. Si une sangle est effilochée, coupée ou raide, contactez le fabricant.",
      },
    ],
    content: [
      { type: 'h2', text: 'Avant de commencer : la notice et trois photos' },
      { type: 'p', text: "Chaque modèle se démonte à sa façon, et la notice a toujours raison sur un conseil lu en ligne, le nôtre compris. Si vous l'avez perdue, relevez la référence sur l'étiquette collée à la coque : la plupart des marques proposent leurs notices sur leur site. Photographiez ensuite le siège de face, de dos et au niveau des sangles. Ces photos vous feront gagner du temps au remontage." },
      { type: 'h2', text: 'Pièce par pièce' },
      { type: 'table', headers: ['Pièce', 'Ce qui convient', "Ce qu'il faut éviter"], rows: [
        ['Housse', "Lavage selon l'étiquette, souvent à 30 °C", 'Sèche-linge, essorage fort, javel'],
        ['Harnais et sangles', 'Chiffon humide, savon doux', 'Machine, trempage, détachant, adoucissant'],
        ['Boucle', 'Aspirateur, chiffon humide', 'Huile, lubrifiant, produit collant'],
        ['Coque en plastique', 'Microfibre humide, savon doux', 'Solvant, éponge abrasive'],
        ['Mousse de protection', 'Chiffon à peine humide', "Trempage, l'arracher ou la couper"],
        ['Base Isofix', 'Aspirateur, chiffon sec', "Jet d'eau"],
      ] },
      { type: 'h2', text: 'La méthode, étape par étape' },
      { type: 'ol', items: [
        "**Sortez le siège** et posez-le sur une serviette, à la lumière.",
        "**Retournez-le et aspirez** tous les plis. Les miettes se logent dans la boucle et dans la fente du harnais.",
        "**Retirez la housse** et lavez-la selon son étiquette, sans assouplissant.",
        '**Nettoyez les sangles sur place**, déroulées, avec un chiffon humide. Essuyez ensuite avec un chiffon rincé pour retirer le savon.',
        "**Essuyez la coque**, les réglages et le dessous, qui frotte sur la banquette.",
        "**Laissez sécher à l'air**, à l'ombre, le temps qu'il faut.",
        "**Remontez et vérifiez** : sangles à plat, sans torsion, boucle qui fait un clic net et se rouvre normalement.",
      ] },
      { type: 'note', text: "**Pas de trajet sans la housse.** Elle fait partie du siège tel qu'il a été homologué, et les notices demandent de ne pas l'utiliser sans elle. Lavez-la un soir où la voiture ne sert pas le lendemain matin." },
      { type: 'h2', text: 'Lait, compote, vomi : agir vite' },
      { type: 'p', text: "Ces taches se voient peu et sentent beaucoup. Retirez le plus gros sans étaler, tamponnez à l'eau froide et démontez la housse le jour même. Évitez les sprays désodorisants et les désinfectants sur les sangles. Si l'enfant a été malade pendant un trajet, le siège n'est qu'une partie du problème : la suite est dans [nettoyer du vomi dans la voiture](/conseils/nettoyer-vomi-voiture)." },
      { type: 'h2', text: 'La banquette dessous, toujours oubliée' },
      { type: 'p', text: "Quand vous retirez le siège, regardez la place qu'il occupait. Miettes, sable, jus séché et marques d'appui s'accumulent là pendant des mois. Aspirez la fente entre l'assise et le dossier, les ancrages Isofix et le dos du siège avant, où l'enfant pose ses pieds. Pour une marque sur le tissu, voyez [comment détacher un siège de voiture](/conseils/enlever-tache-siege-tissu-voiture)." },
      { type: 'pair', id: 9, caption: "Renault nettoyée près d'Angers : avant, le siège enfant en place et la terre au plancher ; après, la banquette et le dossier avant propres." },
      { type: 'h2', text: 'Quand il faut remplacer plutôt que nettoyer' },
      { type: 'ul', items: [
        "**Après un accident** : suivez la consigne du fabricant, qui demande en général de changer le siège, même sans dégât visible.",
        "**Coque fissurée, sangle abîmée ou boucle qui accroche** malgré le nettoyage.",
        "**Moisissures dans la mousse** : elles reviennent, et un produit fort abîmerait le reste.",
      ] },
      { type: 'h2', text: 'Faire nettoyer la voiture familiale à Angers' },
      { type: 'p', text: `Nous nous occupons de la voiture, et vous gardez la main sur le siège enfant, notice à l'appui. Retirez-le avant notre arrivée : nous pourrons traiter toute la banquette. Un nettoyage textile ciblé démarre à ${eur(PRICE.textileCible)}, un [nettoyage intérieur de voiture à domicile](/prestations/nettoyage-interieur-voiture) à ${eur(PRICE.coup)}. Nous venons à Angers et dans ses alentours, et vous [réservez en quelques clics](/reserver).` },
    ],
  },
  {
    slug: 'matelas-jauni-transpiration',
    title: 'Matelas jauni par la transpiration : comment le nettoyer ?',
    excerpt:
      "Ces auréoles jaunes n'ont rien d'un manque d'hygiène. D'où elles viennent, comment les atténuer sans détremper le matelas, et à partir de quand le changer.",
    date: '2027-03-16',
    readTime: '4 min',
    metaDescription:
      "Matelas jauni par la transpiration : la méthode au bicarbonate et au savon doux, l'eau oxygénée avec précaution, le séchage, et quand appeler un pro à Angers.",
    image: { src: '/images/equipe/enzo-nettoyage-tapis-la-clean-compagny.jpg', alt: 'Tapis de voiture brossé à la main par La Clean Compagny, à Angers' },
    quickAnswers: [
      {
        question: 'Comment nettoyer un matelas jauni ?',
        answer:
          "Aspirez, saupoudrez de bicarbonate, laissez agir plusieurs heures et aspirez à nouveau. Tamponnez ensuite les auréoles avec un chiffon à peine humide et un peu de savon doux, rincez au chiffon, absorbez et aérez toute la journée. La tache s'atténue, mais un jaunissement ancien ne part pas toujours en entier.",
      },
      {
        question: 'Pourquoi un matelas devient-il jaune ?',
        answer:
          "La transpiration et le sébum de la peau traversent le drap, se déposent dans le tissu et jaunissent en vieillissant. Les crèmes, les huiles et les cheveux mouillés accentuent les marques. Cela arrive aussi sur un lit dont les draps sont changés chaque semaine.",
      },
    ],
    content: [
      { type: 'h2', text: 'Transpiration, urine ou humidité : reconnaître la tache' },
      { type: 'p', text: "La méthode dépend de l'origine. Regardez la forme et sentez la zone avant de sortir un produit." },
      { type: 'table', headers: ['Ce que vous voyez', 'Origine probable', 'Que faire'], rows: [
        ['Grande zone jaune pâle, au niveau du dos', 'Transpiration et sébum', 'La méthode ci-dessous'],
        ['Jaune à la place de la tête', 'Cheveux mouillés, soins, salive', 'Savon doux, puis protège-matelas'],
        ['Tache nette, bord foncé, odeur forte', 'Urine', "[Traiter aux enzymes](/conseils/tache-urine-matelas)"],
        ['Points gris ou noirs, odeur de renfermé', 'Moisissures', 'Chercher la source, changer le matelas si la mousse est touchée'],
      ] },
      { type: 'h2', text: 'La méthode, sans détremper' },
      { type: 'ol', items: [
        "**Choisissez un jour sec** et commencez le matin. Au printemps, fenêtre ouverte, le séchage est bien plus facile qu'en janvier.",
        "**Aspirez** toute la surface avec l'embout textile, en insistant sur les coutures.",
        '**Saupoudrez de bicarbonate**, étalez à la main et laissez agir plusieurs heures. Il absorbe une partie de l’humidité et de l’odeur.',
        "**Aspirez à nouveau**, lentement, pour ne pas laisser de poudre dans le tissu.",
        "**Tamponnez les auréoles** avec une microfibre à peine humide et quelques gouttes de savon doux, du bord vers le centre.",
        "**Rincez au chiffon humide**, puis absorbez en appuyant avec une serviette sèche.",
        '**Laissez sécher** toute la journée, matelas relevé si possible. Refaites le lit quand la surface est sèche au toucher.',
      ] },
      { type: 'pair', before: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-avant.jpg', after: '/images/avant-apres/aureole-siege-citroen-c4-picasso-trelaze-apres.jpg', alt: 'Auréole sur le siège en tissu d’un Citroën C4 Picasso, à Trélazé', caption: "Un exemple sur un siège de voiture, à Trélazé. Sur un matelas aussi, trop d'eau à un seul endroit laisse un contour comme celui-ci." },
      { type: 'h2', text: "Et l'eau oxygénée ?" },
      { type: 'p', text: "À 3 %, elle éclaircit les auréoles jaunes, parce qu'elle décolore. Elle peut donc aussi décolorer le tissu. Essayez d'abord sur le côté, appliquez-la au chiffon sur la tache seulement, portez des gants et aérez la chambre. Ne la mélangez à aucun autre produit ménager. La javel, elle, jaunit certaines fibres et n'a pas sa place sur un matelas." },
      { type: 'h2', text: 'Ce que le nettoyage ne change pas' },
      { type: 'ul', items: [
        "**Une tache de plusieurs années** s'éclaircit, sans toujours disparaître.",
        "**Un matelas affaissé** le reste. S'il creuse ou si vous dormez mieux ailleurs, gardez l'argent du nettoyage pour le prochain.",
        "**Une allergie aux acariens** ne se règle pas avec un nettoyage. Une housse anti-acariens et l'avis de votre médecin comptent davantage.",
      ] },
      { type: 'h2', text: 'Éviter que le jaune revienne' },
      { type: 'ul', items: [
        "**Un protège-matelas respirant**, lavé régulièrement : c'est lui qui prend la tache.",
        '**Le lit ouvert le matin**, couette repliée, le temps d’aérer la chambre.',
        '**Des cheveux secs** et une crème bien absorbée avant de se coucher.',
        "**Un matelas tourné tête-bêche** deux fois par an. Ne le retournez que si le fabricant prévoit deux faces.",
      ] },
      { type: 'h2', text: 'Quand faire appel à un professionnel ?' },
      { type: 'p', text: "Quand les auréoles couvrent une grande surface, quand une odeur reste, ou pour un lit d'amis ou une location à remettre en état. Nous réalisons le [nettoyage de matelas à domicile à Angers](/prestations/nettoyage-matelas) et dans ses alentours, par extraction à faible humidité : la machine injecte peu de solution et la ré-aspire aussitôt. Envoyez une photo et la taille du matelas : vous recevez un prix avant notre venue. Le [canapé](/prestations/nettoyage-canape) ou un [tapis](/prestations/nettoyage-tapis) peuvent être faits lors du même passage." },
    ],
  },
  {
    slug: 'enlever-pollen-voiture',
    title: "Pollen sur la voiture : comment l'enlever sans rayer ?",
    excerpt:
      "Le premier réflexe, passer un chiffon sec, est le pire. La bonne façon de retirer le pollen sur la peinture, le pare-brise et dans l'habitacle, filtre compris.",
    date: '2027-03-23',
    readTime: '4 min',
    metaDescription:
      "Pollen sur la voiture : comment l'enlever sans rayer la peinture, nettoyer le pare-brise, aspirer l'habitacle et quand changer le filtre. Conseils à Angers.",
    image: { src: '/images/exterieur/ferrari-lavage-mousse-angers.jpg', alt: 'Ferrari couverte de mousse de prélavage, devant un véhicule La Clean Compagny à Angers' },
    quickAnswers: [
      {
        question: 'Comment enlever le pollen sur une voiture ?',
        answer:
          "Rincez d'abord à l'eau claire, de haut en bas, pour emporter le plus gros. Lavez ensuite avec un shampoing auto et un gant en microfibre, rincez et séchez en tamponnant. N'essuyez jamais le pollen à sec : il est mêlé à de la poussière, et le tout raye le vernis.",
      },
      {
        question: 'Comment éviter le pollen dans la voiture ?',
        answer:
          "Changez le filtre d'habitacle au début du printemps, gardez les vitres fermées quand l'air en est chargé, et aspirez les sièges et la moquette chaque semaine. Une microfibre humide sur le tableau de bord retient le pollen, un plumeau le remet dans l'air.",
      },
    ],
    content: [
      { type: 'h2', text: 'Pourquoi il ne faut pas essuyer à sec' },
      { type: 'p', text: "Le pollen seul est une poudre fine. Sur une voiture garée dehors, il se mélange à la poussière de la route et au sable. Un coup de chiffon, de manche ou d'essuie-glace sur une surface sèche fait glisser ce mélange sur le vernis. Le résultat se voit au soleil : des traits très fins, parfois en cercle. Nous expliquons comment les reconnaître dans [micro-rayures sur la carrosserie](/conseils/micro-rayures-carrosserie-voiture)." },
      { type: 'h2', text: 'Sur la carrosserie : la méthode' },
      { type: 'ol', items: [
        "**Mettez la voiture à l'ombre**, capot froid. Un produit qui sèche au soleil laisse des traces.",
        "**Rincez longtemps à l'eau claire**, du toit vers le bas. Une bonne partie du pollen part à cette étape.",
        '**Appliquez une mousse ou un shampoing auto** et laissez agir sans laisser sécher.',
        '**Passez un gant en microfibre**, sans appuyer, en le rinçant souvent dans un second seau.',
        "**Ouvrez le capot et le coffre** : le pollen s'accumule dans les rainures, sous le pare-brise et autour des joints. Un chiffon humide suffit.",
        '**Rincez et séchez** en tamponnant avec une grande microfibre.',
      ] },
      { type: 'p', text: "Une petite pluie ne remplace pas ce lavage. Elle regroupe le pollen en gouttes qui sèchent et laissent des cernes jaunes. Après une averse, un simple rinçage avant que tout sèche évite de devoir frotter le lendemain." },
      { type: 'h2', text: 'Selon la surface' },
      { type: 'table', headers: ['Où', 'Ce qui marche', "L'erreur fréquente"], rows: [
        ['Carrosserie', 'Rinçage, shampoing auto, gant microfibre', 'Essuyer à sec avant de partir'],
        ['Pare-brise', "Beaucoup d'eau, puis nettoyant vitres", 'Lancer les essuie-glaces sans lave-glace'],
        ["Balais d'essuie-glace", "Chiffon humide le long de la lame, jusqu'à ce qu'il reste propre", 'Les croire usés alors qu’ils sont sales'],
        ['Tableau de bord', 'Microfibre humide', 'Plumeau ou chiffon sec'],
        ['Sièges et moquette', 'Aspirateur à embout brosse', 'Mouiller avant d’aspirer'],
        ['Joints de porte', 'Chiffon humide, puis séchage', 'Les oublier'],
      ] },
      { type: 'h2', text: "Dans l'habitacle, pensez au filtre" },
      { type: 'p', text: "Le filtre d'habitacle, aussi appelé filtre à pollen, nettoie l'air qui entre par la ventilation. Quand il est saturé, l'air arrive moins fort et les vitres s'embuent plus vite. On le change en général une fois par an, et le début du printemps est le bon moment. L'intervalle exact figure dans le carnet d'entretien. Il se trouve souvent derrière la boîte à gants et beaucoup de modèles permettent de le remplacer soi-même." },
      { type: 'p', text: "Nous ne remplaçons pas ce filtre : un garage ou un centre auto s'en charge. En revanche, faites-le avant le nettoyage intérieur, pour ne pas souffler de la poussière dans une voiture propre." },
      { type: 'note', text: "**Allergique ?** Un habitacle aspiré et un filtre neuf limitent le pollen en voiture, ils ne soignent pas une allergie. À Angers, un [pollinarium sentinelle](https://www.data.gouv.fr/datasets/pollinarium-sentinelle-angers), dans le parc Bellefontaine, suit chaque jour la floraison d'espèces locales et prévient les personnes inscrites quand les pollens arrivent." },
      { type: 'h2', text: 'Faut-il protéger la peinture ?' },
      { type: 'p', text: "Une carrosserie protégée se rince plus vite, parce que la saleté y accroche moins. Une cire ou un [traitement céramique](/prestations/traitement-ceramique) n'empêche pas le pollen de se poser, il facilite seulement le lavage. Si vous vous garez sous des arbres, le plus efficace reste de changer de place pendant les semaines les plus chargées." },
      { type: 'h2', text: 'Faire laver sa voiture au printemps à Angers' },
      { type: 'p', text: `Si vous n'avez ni tuyau ni envie de frotter, notre [lavage auto à la main, à domicile](/prestations/lavage-exterieur-domicile), démarre à ${eur(PRICE.lavage)} : prélavage, gant, jantes, rinçage et séchage. Pour l'intérieur, comptez à partir de ${eur(PRICE.coup)} pour un [nettoyage intérieur de la voiture](/prestations/nettoyage-interieur-voiture). Nous nous déplaçons à Angers et dans ses alentours. Indiquez à la [réservation](/reserver) si la voiture dort sous un arbre : nous prévoirons le temps qu'il faut.` },
    ],
  },
  {
    slug: 'enlever-fiente-oiseau-voiture',
    title: "Fiente d'oiseau sur la voiture : l'enlever sans abîmer la peinture",
    metaTitle: "Fiente d'oiseau sur la voiture : l'enlever sans rayer",
    excerpt:
      "Une fiente marque le vernis quand elle reste au soleil, et elle le raye quand on la frotte. Le geste à faire tout de suite, et les solutions si la trace est déjà là.",
    date: '2027-03-30',
    readTime: '4 min',
    metaDescription:
      "Fiente d'oiseau sur la voiture : comment la retirer sans rayer, que faire si elle a laissé une marque, et quand un lustrage suffit. Méthode et prix à Angers.",
    image: { src: '/images/lustrage/bmw-capot-lustrage-fini-miroir-angers.jpg', alt: 'Capot de BMW foncé, brillant comme un miroir après un lustrage à Angers' },
    quickAnswers: [
      {
        question: "Comment enlever une fiente d'oiseau sur une voiture ?",
        answer:
          "Posez dessus un chiffon bien mouillé et laissez-le quelques minutes. La fiente ramollit et se soulève toute seule. Retirez-la en un seul geste, sans frotter, rincez, puis séchez avec une microfibre propre. À sec, les petits grains qu'elle contient rayent le vernis.",
      },
      {
        question: 'Une fiente peut-elle abîmer la peinture ?',
        answer:
          "Oui. Elle est acide, et la chaleur aggrave les choses : sur un capot au soleil, elle peut marquer le vernis en peu de temps. Plus elle est retirée tôt, plus vous avez de chances de ne garder aucune trace.",
      },
    ],
    content: [
      { type: 'h2', text: 'Le bon geste, en cinq étapes' },
      { type: 'ol', items: [
        "**Mouillez largement.** Une bouteille d'eau suffit. Si la carrosserie est brûlante, mettez d'abord la voiture à l'ombre.",
        "**Posez un chiffon ou un essuie-tout trempé** sur la fiente et attendez quelques minutes. Ajoutez de l'eau s'il sèche.",
        '**Soulevez sans frotter**, en ramassant vers le centre. Repliez le chiffon et recommencez avec une face propre.',
        "**Rincez** à l'eau claire, puis séchez en tamponnant.",
        '**Regardez de biais**, à la lumière. Si la surface est lisse et brillante, c’est terminé.',
      ] },
      { type: 'p', text: "Gardez un petit nécessaire dans le coffre de mars à juin : une bouteille d'eau, deux microfibres et un sac pour les rapporter sales. Évitez de gratter une fiente sèche, pour la peinture comme pour vous : la poussière ne se respire pas. Lavez-vous les mains ensuite." },
      { type: 'h2', text: 'Les fausses bonnes idées' },
      { type: 'table', headers: ['Ce que l’on essaie', 'Ce qui se passe'], rows: [
        ['Gratter avec l’ongle ou une raclette', 'Les grains durs tracent des rayures'],
        ["L'éponge de cuisine, côté vert", 'Le vernis devient mat à cet endroit'],
        ["Les essuie-glaces sur une fiente sèche", 'Elle s’étale et encrasse les balais'],
        ['Le vinaigre pur', 'Un acide de plus sur un vernis déjà attaqué'],
        ['Attendre la pluie', 'Elle mouille la surface et laisse le reste sécher'],
      ] },
      { type: 'img', src: '/images/exterieur/ferrari-jaune-lavage-mousse-angers.jpg', alt: "Ferrari jaune couverte de mousse pendant un prélavage à Angers", caption: 'Même principe pour toute la voiture : la mousse ramollit la saleté avant le premier contact.' },
      { type: 'h2', text: 'La fiente est partie, mais il reste une marque' },
      { type: 'p', text: "Lavez et séchez la zone, puis passez le doigt dessus. Ce que vous sentez et ce que vous voyez indiquent la suite." },
      { type: 'table', headers: ['Ce que vous voyez', "Ce que c'est", 'La solution', 'Prix (citadine)'], rows: [
        ['Voile mat, surface lisse', 'Vernis terni en surface', 'Lustrage minute ou Express', `dès ${eur(PRICE.minute)} ou dès ${eur(PRICE.express)}`],
        ['Contour visible, sans relief', 'Vernis légèrement attaqué', 'Lustrage Finition ou correction avancée', `dès ${eur(PRICE.finition)} ou dès ${eur(PRICE.correction)}`],
        ['Creux sous le doigt', 'Vernis attaqué en profondeur', 'Avis sur photo, résultat parfois partiel', 'au devis'],
        ['Peinture qui craquelle ou se décolle', 'Vernis ou peinture traversés', 'Carrossier', 'hors de nos prestations'],
      ] },
      { type: 'p', text: `Un lavage extérieur, dès ${eur(PRICE.lavage)}, s'ajoute à chaque lustrage : on ne travaille jamais une carrosserie sale. Et un polissage retire un peu de vernis. Si la marque est minuscule et ne se voit que de près, la laisser est parfois le meilleur choix.` },
      { type: 'h2', text: 'Et la résine des arbres ?' },
      { type: 'p', text: "Elle colle au lieu d'attaquer, et l'eau seule ne suffit pas. Utilisez un produit prévu pour la résine et la carrosserie, après un essai sur une zone cachée, puis laissez-lui le temps d'agir. N'employez ni couteau, ni acétone, ni white-spirit. Lavez ensuite la zone : ces produits retirent aussi la cire." },
      { type: 'h2', text: 'Limiter les dégâts au printemps' },
      { type: 'ul', items: [
        '**Éloignez-vous des arbres, des fils et des lampadaires** : ce sont les perchoirs habituels.',
        "**Protégez la peinture.** Une cire ou une céramique vous laisse un peu plus de temps pour agir, sans rendre le vernis invulnérable. Les deux sont comparées dans [céramique ou cire](/conseils/traitement-ceramique-vs-cire).",
        "**Lavez la voiture régulièrement** : toutes les deux semaines si elle dort sous un arbre, comme dans nos [repères de fréquence](/conseils/frequence-nettoyage-voiture).",
        "**Méfiez-vous d'une bâche posée sur une voiture sale** : elle frotte la poussière au moindre vent.",
      ] },
      { type: 'h2', text: 'Un doute sur une marque ? Envoyez une photo' },
      { type: 'p', text: "Prenez-la de biais, à l'ombre, voiture propre. Nous vous disons si un [lustrage ou un polissage à Angers](/prestations/lustrage-polissage) peut la faire disparaître, ou s'il vaut mieux voir un carrossier. Nous intervenons à domicile, à Angers et dans ses alentours, et vous voyez le prix avant de [réserver](/reserver)." },
    ],
  },
]
