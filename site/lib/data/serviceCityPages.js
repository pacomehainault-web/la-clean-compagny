// Pages « prestation + commune » (ex. /prestations/nettoyage-interieur-voiture/trelaze),
// sur le modèle des sites concurrents les mieux classés. Chaque page a un texte
// et une FAQ propres : jamais une simple copie de la page prestation ou de la
// page commune, pour ne pas se concurrencer soi-même sur Google.
// Décembre 2026 : les 2 premières pages (intérieur à Trélazé et Avrillé) sont celles qui
// sortent le mieux dans la Search Console ; 6 pages ajoutées sur le même principe.
// Règle : un texte et une FAQ propres à chaque page, jamais un copier-coller avec le nom
// de la commune changé (Google pénalise ces « pages satellites »).

export const SERVICE_CITY_PAGES = [
  {
    service: "nettoyage-interieur-voiture",
    city: "trelaze",
    lead: "Nettoyage intérieur de votre voiture à Trélazé, devant chez vous ou sur le parking de votre entreprise : aspiration complète, plastiques, vitres, tapis et désodorisation, sans frais de déplacement.",
    paragraphs: [
      "Trélazé est à 7 km d'Angers : c'est l'une des communes où Enzo intervient le plus souvent, du centre-ville à Grand-Bellevue, en passant par La Quantinière, Malaquais et le secteur des Ardoisières.",
      "Vous travaillez dans une zone d'activité le long de la D323 ? Donnez-nous rendez-vous sur le parking : votre voiture est nettoyée pendant votre journée, vous la récupérez propre le soir.",
      "Pour un entretien courant, la formule Coup de Propre suffit. Pour une voiture familiale très utilisée, des sièges tachés ou une voiture d'occasion à remettre à neuf, choisissez la Sortie de Concession : plastiques en profondeur avec dressing UV, shampouinage des tapis et tous les recoins.",
    ],
    faq: [
      {
        question:
          "Quel est le prix d’un nettoyage intérieur de voiture à Trélazé ?",
        answer:
          "Le même qu'à Angers, déplacement compris : à partir de 109 € pour le Coup de Propre et de 179 € pour la Sortie de Concession, selon le gabarit du véhicule. Le prix exact est confirmé au devis.",
      },
      {
        question: "Combien de temps faut-il prévoir ?",
        answer:
          "Comptez 2 h à 3 h pour un Coup de Propre et 4 h à 6 h pour une Sortie de Concession. Vous n’avez pas besoin de rester à côté de la voiture pendant l’intervention.",
      },
      {
        question: "Que faut-il prévoir sur place à Trélazé ?",
        answer:
          "Un emplacement accessible pour garer la voiture et, selon la prestation, un point d'eau et d'électricité à proximité. Pensez simplement à vider la voiture de vos effets personnels avant notre arrivée.",
      },
      {
        question: "Mes enfants ont taché les sièges : est-ce que ça part ?",
        answer:
          "Dans la grande majorité des cas, oui. Le nettoyage textile des sièges et le shampouinage des tapis viennent à bout des taches de boisson, de chocolat ou de boue. Envoyez une photo avec votre demande de devis pour un avis plus précis.",
      },
    ],
  },
  {
    service: "nettoyage-interieur-voiture",
    city: "avrille",
    lead: "Nettoyage intérieur de voiture à domicile à Avrillé : habitacle aspiré, plastiques, vitres et tapis nettoyés chez vous, le week-end ou sur votre lieu de travail en semaine.",
    paragraphs: [
      "Avrillé est à 5 km d'Angers. Nous intervenons dans toute la commune, du centre-ville au Plateau de la Mayenne et au Bois du Roy, sans supplément.",
      "Vous venez d'acheter une voiture d'occasion dans l'un des garages de la commune ? C'est le bon moment pour une Sortie de Concession : on repart d'un habitacle remis à neuf, sans les traces de l'ancien propriétaire.",
      "Une odeur de tabac, d'animal ou d'humidité persiste ? On peut ajouter une désinfection à l'ozone au nettoyage intérieur, pour traiter l'odeur à la source plutôt que de la masquer.",
    ],
    faq: [
      {
        question: "Combien coûte un nettoyage intérieur de voiture à Avrillé ?",
        answer:
          "À partir de 109 € pour un Coup de Propre et 179 € pour une Sortie de Concession, déplacement inclus. Le tarif dépend du gabarit (citadine, berline, SUV) et de l’état du véhicule, et il est fixé au devis avant toute intervention.",
      },
      {
        question: "Quelle formule choisir pour une voiture d’occasion ?",
        answer:
          "La Sortie de Concession : nettoyage en profondeur des plastiques avec dressing UV, shampouinage des tapis et passage dans tous les recoins. Si une odeur reste, ajoutez une désinfection à l'ozone.",
      },
      {
        question: "Pouvez-vous venir chez moi le week-end à Avrillé ?",
        answer:
          "Nous adaptons les créneaux selon nos disponibilités : à domicile le week-end, ou au travail en journée. Indiquez vos préférences dans la demande de devis.",
      },
      {
        question: "Nettoyez-vous les sièges en cuir ?",
        answer:
          "Oui, avec un traitement cuir dédié (nettoyage, nourrissage, protection) à partir de 60 €, qui garde le cuir souple et évite qu’il craquelle.",
      },
    ],
  },
  {
    service: "lavage-exterieur-domicile",
    city: "avrille",
    lead: "Lavage auto à domicile à Avrillé : votre voiture est lavée à la main devant chez vous ou sur le parking de votre travail, carrosserie, jantes et séchage compris, sans passer par une station.",
    paragraphs: [
      "Avrillé est à 5 km d'Angers : Enzo s'y déplace sans frais, du centre-ville au Plateau de la Mayenne et au Bois du Roy. Vous n'avez pas à faire la queue aux rouleaux ni à sortir la voiture un samedi.",
      "Le lavage se fait à la main, en deux phases (prélavage puis lavage manuel), suivi du séchage : pas de rouleaux ni de brosses, qui laissent à la longue des micro-rayures en toile d'araignée sur le vernis. Les jantes sont nettoyées à part.",
      "Si la carrosserie accroche au toucher après le lavage (goudron, pollen, résine des arbres), le lavage approfondi ou la décontamination complète retirent ce qu'un lavage simple laisse en place. On vous le dit sur place, après avoir vu la peinture.",
    ],
    faq: [
      {
        question: "Combien coûte un lavage auto à domicile à Avrillé ?",
        answer: "À partir de 45 € pour un lavage extérieur, déplacement inclus. Le lavage approfondi démarre à 70 € et la décontamination complète à 100 €, selon le gabarit du véhicule. Le prix est confirmé avant l'intervention.",
      },
      {
        question: "Faut-il un point d'eau chez moi ?",
        answer: "Un point d'eau et une prise électrique à proximité simplifient l'intervention. Si vous n'en avez pas (parking de résidence, rue), dites-le au moment du devis : on vous indique ce qui est faisable sur place.",
      },
      {
        question: "Quelle différence avec une station de lavage à Avrillé ?",
        answer: "Vous ne vous déplacez pas et vous n'attendez pas. Le lavage est fait à la main, sans rouleaux, avec un séchage complet : c'est plus doux pour la peinture et le résultat est contrôlé avec vous avant de partir.",
      },
      {
        question: "Pouvez-vous laver l'extérieur et l'intérieur le même jour ?",
        answer: "Oui. La formule Sortie de Concession comprend le nettoyage intérieur approfondi et le lavage extérieur, offert, à partir de 179 €.",
      },
    ],
  },
  {
    service: "lavage-exterieur-domicile",
    city: "trelaze",
    lead: "Lavage extérieur de voiture à domicile à Trélazé : lavage à la main, jantes et séchage, chez vous ou sur le parking de votre entreprise, dès 45 € déplacement compris.",
    paragraphs: [
      "À 7 km d'Angers, Trélazé fait partie des communes où Enzo intervient le plus souvent : Grand-Bellevue, La Quantinière, Malaquais, le secteur des Ardoisières ou les abords de l'Arena Loire.",
      "Beaucoup de voitures y dorment dehors, sous les arbres ou le long des axes passants : pollen, résine, fientes et film routier s'accumulent vite. Lavés tôt, ces dépôts partent sans abîmer le vernis ; laissés des semaines, ils le marquent.",
      "Pour un véhicule de société ou un utilitaire stationné en zone d'activité, le lavage peut se faire sur place pendant vos heures de travail. Pour plusieurs véhicules, voyez aussi notre offre pour les professionnels.",
    ],
    faq: [
      {
        question: "Quel est le prix d'un lavage extérieur à Trélazé ?",
        answer: "À partir de 45 €, sans frais de déplacement. Comptez à partir de 70 € pour un lavage approfondi (passages de roues, décontamination légère). Le tarif dépend du gabarit : citadine, berline, SUV ou grand SUV.",
      },
      {
        question: "Lavez-vous les utilitaires et les véhicules de société ?",
        answer: "Oui, à l'unité ou pour une flotte. Les conditions pour les professionnels sont détaillées sur notre page Espace Pro.",
      },
      {
        question: "Les fientes d'oiseaux ont marqué ma carrosserie, que faire ?",
        answer: "Elles sont acides : il faut les retirer vite. Si une trace reste après le lavage, un lustrage permet souvent de l'atténuer ou de l'effacer ; on regarde ça ensemble après le lavage.",
      },
      {
        question: "Sous combien de temps pouvez-vous venir à Trélazé ?",
        answer: "La réponse arrive sous 24 h ouvrées et le rendez-vous est en général fixé dans la semaine, selon les disponibilités.",
      },
    ],
  },
  {
    service: "nettoyage-interieur-voiture",
    city: "les-ponts-de-ce",
    lead: "Nettoyage intérieur de voiture à domicile aux Ponts-de-Cé : aspiration, plastiques, vitres, tapis et désodorisation chez vous, sur les deux rives de la Loire, sans frais de déplacement.",
    paragraphs: [
      "Les Ponts-de-Cé sont à 7 km d'Angers. Enzo intervient sur toute la commune, de Saint-Aubin et Saint-Maurille à Sorges et La Chesnaie, comme sur le parking de votre travail du côté de Moulin-Marcille.",
      "Sable et terre ramenés des bords de Loire, miettes du goûter, poils du chien après la balade sur la levée : ce sont les habitacles qu'on voit le plus souvent ici. L'aspiration en profondeur des moquettes et du coffre fait l'essentiel du travail, avant le nettoyage des plastiques et des vitres.",
      "L'humidité près du fleuve favorise aussi les odeurs de renfermé et la buée grasse sur le pare-brise. Si l'odeur persiste après le nettoyage, une désinfection à l'ozone traite la cause plutôt que de la masquer.",
    ],
    faq: [
      {
        question: "Combien coûte un nettoyage intérieur de voiture aux Ponts-de-Cé ?",
        answer: "À partir de 109 € pour la formule Coup de Propre et de 179 € pour la Sortie de Concession, déplacement inclus. Le prix dépend du gabarit et de l'état du véhicule et il est confirmé au devis.",
      },
      {
        question: "Intervenez-vous des deux côtés de la Loire ?",
        answer: "Oui, sur toute la commune, rive nord comme rive sud, au même tarif.",
      },
      {
        question: "Pouvez-vous enlever le sable et les poils de chien incrustés ?",
        answer: "Oui. Les poils et le sable sont décollés des fibres puis aspirés avant le nettoyage des textiles. Pour une voiture très chargée, la Sortie de Concession, avec shampouinage des tapis, est la plus adaptée.",
      },
      {
        question: "Ma voiture sent l'humidité, le nettoyage suffit-il ?",
        answer: "Souvent, oui, si l'odeur vient des tapis et des moquettes. Si elle revient, on ajoute une désinfection à l'ozone, à partir de 59 €.",
      },
    ],
  },
  {
    service: "nettoyage-interieur-voiture",
    city: "saint-barthelemy-danjou",
    lead: "Nettoyage intérieur de voiture à Saint-Barthélemy-d'Anjou, à domicile ou sur votre lieu de travail : habitacle aspiré, plastiques, vitres et tapis nettoyés pendant que vous faites autre chose.",
    paragraphs: [
      "Saint-Barthélemy-d'Anjou touche Angers par l'est, à 4 km : c'est l'une des communes les plus proches pour Enzo, qui y intervient dans les quartiers pavillonnaires comme La Jaudette ou autour du parc de Pignerolle.",
      "La commune compte beaucoup d'entreprises, dans la zone industrielle et le long de la rocade. Si vous y travaillez, le plus simple est de nous confier la voiture sur le parking le matin : elle est prête avant la fin de votre journée, sans rien changer à votre emploi du temps.",
      "Véhicule de fonction à rendre, voiture de location longue durée en fin de contrat ou simple remise au propre : dites-nous le contexte au devis, on vous oriente vers le Coup de Propre ou la Sortie de Concession.",
    ],
    faq: [
      {
        question: "Quel est le prix d'un nettoyage intérieur à Saint-Barthélemy-d'Anjou ?",
        answer: "À partir de 109 € (Coup de Propre) et de 179 € (Sortie de Concession), sans frais de déplacement. Le tarif exact dépend du gabarit et de l'état du véhicule.",
      },
      {
        question: "Pouvez-vous nettoyer ma voiture sur le parking de mon entreprise ?",
        answer: "Oui, c'est très courant. Il faut l'accord de votre employeur si le parking est privé, et idéalement un point d'eau et une prise à proximité selon la prestation.",
      },
      {
        question: "Je rends un véhicule en LOA ou LLD, quelle formule choisir ?",
        answer: "La Sortie de Concession : elle remet l'habitacle en état dans les moindres recoins et inclut le lavage extérieur. Un habitacle impeccable limite les frais de remise en état facturés à la restitution.",
      },
      {
        question: "Combien de temps la voiture est-elle immobilisée ?",
        answer: "2 h à 3 h pour un Coup de Propre, 4 h à 6 h pour une Sortie de Concession.",
      },
    ],
  },
  {
    service: "nettoyage-interieur-voiture",
    city: "beaucouze",
    lead: "Nettoyage intérieur de voiture à domicile à Beaucouzé : chez vous ou sur le parking de votre entreprise, aspiration complète, plastiques, vitres, tapis et désodorisation.",
    paragraphs: [
      "Beaucouzé est à 6 km à l'ouest d'Angers. Enzo se déplace dans le bourg et les quartiers résidentiels comme dans les zones d'activité et commerciales, du Landreau aux abords de l'Atoll.",
      "Beaucoup de professionnels de la zone nous sollicitent directement sur leur lieu de travail, pour ne pas immobiliser leur véhicule. Café renversé, poussière de chantier, traces sur les plastiques : un Coup de Propre régulier évite que l'habitacle ne se dégrade.",
      "Pour une voiture familiale, la Sortie de Concession reprend tout à zéro : plastiques nettoyés en profondeur avec dressing UV, tapis shampouinés, rails de sièges et aérateurs compris.",
    ],
    faq: [
      {
        question: "Combien coûte un nettoyage intérieur de voiture à Beaucouzé ?",
        answer: "À partir de 109 € pour un Coup de Propre et de 179 € pour une Sortie de Concession, déplacement compris. Le prix est fixé au devis selon le gabarit et l'état du véhicule.",
      },
      {
        question: "Nettoyez-vous l'intérieur des utilitaires ?",
        answer: "Oui : cabine, sièges, plastiques et sols. Pour plusieurs véhicules ou un entretien régulier, voyez notre offre pour les professionnels.",
      },
      {
        question: "Proposez-vous un entretien régulier ?",
        answer: "Oui. Un Coup de Propre tous les deux à trois mois garde l'intérieur sain sans gros travail à chaque passage. Parlez-en au moment du devis.",
      },
      {
        question: "Peut-on traiter une tache de café sur un siège en tissu ?",
        answer: "Oui, dans la grande majorité des cas, avec un nettoyage textile ciblé. Envoyez une photo avec votre demande pour un avis précis.",
      },
    ],
  },
  {
    service: "nettoyage-interieur-voiture",
    city: "bouchemaine",
    lead: "Nettoyage intérieur de voiture à domicile à Bouchemaine : nous venons chez vous, au bourg, à La Pointe ou à Pruniers, pour remettre l'habitacle au propre sans que vous bougiez la voiture.",
    paragraphs: [
      "Bouchemaine est à 9 km d'Angers, au confluent de la Maine et de la Loire. Le déplacement est compris dans le prix, comme partout dans notre zone de 30 km.",
      "Commune résidentielle, Bouchemaine se prête bien aux formules complètes : vous nous laissez la voiture dans l'allée ou le garage une matinée, et vous la retrouvez prête. Un abri ou un garage est un plus par temps de pluie, mais ce n'est pas obligatoire pour l'intérieur.",
      "Sièges en cuir, voiture de collection ou véhicule peu utilisé qui a pris la poussière : précisez-le au devis, les produits et le temps passé ne sont pas les mêmes que pour une citadine du quotidien.",
    ],
    faq: [
      {
        question: "Quel est le tarif d'un nettoyage intérieur à Bouchemaine ?",
        answer: "À partir de 109 € pour le Coup de Propre et de 179 € pour la Sortie de Concession, sans frais de déplacement. Le prix exact est confirmé au devis.",
      },
      {
        question: "Y a-t-il un supplément pour venir jusqu'à Bouchemaine ?",
        answer: "Non. Le déplacement est inclus dans un rayon de 30 km autour d'Angers, Bouchemaine comprise.",
      },
      {
        question: "Entretenez-vous les intérieurs en cuir ?",
        answer: "Oui, avec un traitement cuir dédié (nettoyage, nourrissage, protection) à partir de 60 €.",
      },
      {
        question: "Faut-il que je sois présent pendant l'intervention ?",
        answer: "Seulement au début pour confier les clés et à la fin pour vérifier le résultat ensemble.",
      },
    ],
  },
];

export function getServiceCityPage(service, city) {
  return (
    SERVICE_CITY_PAGES.find((p) => p.service === service && p.city === city) ||
    null
  );
}

export function serviceCityHref(p) {
  return `/prestations/${p.service}/${p.city}`;
}
