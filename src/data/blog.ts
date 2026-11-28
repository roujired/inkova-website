/**
 * Blog (decisions doc §7, phase P5). Articles are written in French (POSTS);
 * AR/EN/DE texts live in blog.{ar,en,de}.ts and share slug, date, cover and links.
 * Rules: practical advice, no prices, no invented figures, only real Inkova facts.
 */
import type { ServiceKey } from './services';
import type { Lang } from '../lib/i18n';
import { EN } from './blog.en';
import { AR } from './blog.ar';
import { DE } from './blog.de';

export type Block =
  | { h: string }
  | { p: string }
  | { ul: string[] }
  | { tip: string };

export interface Post {
  slug: string;
  date: string; // ISO
  title: string;
  description: string; // meta description (≤ 158 chars)
  excerpt: string;
  readMin: number;
  cover: { slug: string; src: string; alt: string };
  services: ServiceKey[]; // related service pages (internal links)
  body: Block[];
}

export const POSTS: Post[] = [
  {
    slug: 'bache-autocollant-one-way-vision',
    date: '2026-11-28',
    title: 'Bâche, autocollant ou one way vision : quel support grand format choisir ?',
    description: 'Bâche, vinyle adhésif ou one way vision : avantages, limites et bons usages de chaque support grand format pour vos façades, vitrines et événements.',
    excerpt: 'Trois supports, trois usages. Voici comment choisir le bon grand format selon l’endroit, la durée et le message.',
    readMin: 5,
    cover: { slug: 'astoria-ecsel-expo-2026', src: 'after', alt: 'Murs de stand habillés en grand format pour Astoria' },
    services: ['grand-format', 'affichage-exterieur', 'branding-espaces'],
    body: [
      { p: 'Façade de magasin, vitrine, stand de salon, chantier, événement en plein air : le grand format est souvent le support le plus visible d’une marque. Mais entre la bâche, l’autocollant (vinyle adhésif) et le one way vision, le choix n’est pas toujours évident. Chacun a ses forces, ses limites et ses bons usages.' },
      { h: 'La bâche : le support polyvalent' },
      { p: 'La bâche PVC est une toile souple imprimée, généralement finie avec des œillets ou un ourlet pour être tendue sur une structure, un mur ou des barrières.' },
      { ul: [
        'Idéale pour : banderoles, façades temporaires, palissades, fonds de scène, photowalls, événements extérieurs.',
        'Points forts : se pose et se dépose facilement, se transporte roulée, supporte bien l’extérieur.',
        'Limites : elle doit être tendue proprement, sinon elle fait des plis ; pour les zones très ventées, on choisit une bâche micro-perforée.',
      ] },
      { tip: 'Un photowall ou un fond de scène voyage très bien en rouleau. Le photowall de la Jugendsession de Schwyz a été imprimé à Alger puis expédié en Suisse.' },
      { h: 'L’autocollant (vinyle adhésif) : pour coller à la surface' },
      { p: 'Le vinyle adhésif s’applique directement sur une surface lisse : vitre, mur peint, panneau, véhicule, mobilier. Il peut être imprimé en quadrichromie ou découpé à la forme (lettrage, logo).' },
      { ul: [
        'Idéal pour : vitrines, signalétique intérieure, habillage de murs ou de comptoirs, véhicules, étiquettes.',
        'Points forts : rendu net et intégré, découpe à la forme possible, nombreuses finitions (mat, brillant, dépoli).',
        'Limites : la pose demande une surface propre et lisse ; c’est un support plus « permanent » qu’une bâche, à prévoir avec un adhésif adapté si vous voulez pouvoir le retirer.',
      ] },
      { h: 'Le one way vision : la vitrine visible d’un seul côté' },
      { p: 'Le one way vision est un vinyle micro-perforé. Vu de l’extérieur, on voit le visuel ; vu de l’intérieur, on voit à travers. C’est la solution classique pour habiller une vitrine ou une vitre de véhicule sans plonger l’intérieur dans le noir.' },
      { ul: [
        'Idéal pour : vitrines de boutiques, agences, vitres arrière de véhicules, bureaux en rez-de-chaussée.',
        'Points forts : grande surface de communication tout en gardant la lumière et la vue depuis l’intérieur.',
        'Limites : les petits textes et les détails fins se lisent mal à cause des perforations ; on privilégie des visuels forts et des textes de grande taille.',
      ] },
      { h: 'Comment choisir en 4 questions' },
      { ul: [
        'Où sera posé le support ? Une surface lisse et rigide appelle l’adhésif ; une structure, des barrières ou un mur brut appellent la bâche.',
        'Combien de temps doit-il rester ? Pour un événement ponctuel, la bâche est souvent plus simple ; pour une vitrine permanente, l’adhésif ou le one way vision.',
        'Faut-il voir à travers ? Si oui, le one way vision s’impose.',
        'Qui le pose ? Une bâche se fixe facilement ; un adhésif grand format se pose mieux par une équipe habituée.',
      ] },
      { h: 'Les erreurs fréquentes' },
      { ul: [
        'Envoyer un visuel en basse résolution : il faut un fichier prévu pour la taille réelle (voir notre guide sur la préparation des fichiers).',
        'Oublier les zones de fixation : œillets et ourlets mangent quelques centimètres au bord ; on n’y place ni texte ni logo.',
        'Mettre trop de texte : un grand format se lit de loin et en quelques secondes. Un message, un visuel, un contact.',
      ] },
      { p: 'Vous hésitez entre plusieurs supports ? Envoyez-nous une photo de l’endroit et ses dimensions : nous vous conseillons le support adapté et nous nous occupons de la production et de la pose.' },
    ],
  },
  {
    slug: 'serigraphie-dtf-dtf-uv',
    date: '2026-11-28',
    title: 'Sérigraphie, DTF ou DTF-UV : quelle technique pour vos textiles et objets ?',
    description: 'Sérigraphie, DTF ou DTF-UV : comment choisir la bonne technique de marquage selon le support, la quantité, le nombre de couleurs et la durabilité.',
    excerpt: 'T-shirts, gilets, sacs, stylos, gourdes… Trois techniques de marquage, trois logiques différentes.',
    readMin: 5,
    cover: { slug: 'dtf-gilets-crds-daguiani', src: 'vest-back', alt: 'Logo pressé en DTF au dos d’un gilet haute visibilité' },
    services: ['serigraphie', 'dtf', 'dtf-uv'],
    body: [
      { p: 'Personnaliser des tenues de travail, des tote bags pour un événement ou des objets publicitaires : la question revient toujours, quelle technique choisir ? Les trois plus utilisées aujourd’hui sont la sérigraphie, le DTF et le DTF-UV. Elles ne s’opposent pas : chacune répond à un besoin précis.' },
      { h: 'La sérigraphie : la référence pour les grandes séries' },
      { p: 'En sérigraphie, l’encre passe à travers un écran (un cadre tendu de tissu) préparé pour chaque couleur. Une fois les écrans prêts, l’impression est rapide et très régulière.' },
      { ul: [
        'Idéale pour : grandes quantités, visuels avec peu de couleurs en aplat, sacs, t-shirts, supports plats.',
        'Points forts : couleurs intenses et couvrantes, excellente tenue au lavage, coût unitaire qui baisse avec la quantité.',
        'Limites : chaque couleur demande un écran, donc la préparation pèse sur les petites séries ; les dégradés et les photos sont plus délicats.',
      ] },
      { h: 'Le DTF : la souplesse pour le textile' },
      { p: 'DTF signifie Direct To Film. Le visuel est imprimé sur un film, saupoudré d’une poudre adhésive, puis transféré sur le textile à la presse à chaud. C’est la technique utilisée pour les gilets haute visibilité de CRDS et DAGUIANI (logo au dos et sur la poitrine).' },
      { ul: [
        'Idéal pour : petites et moyennes séries, visuels en quadrichromie, dégradés, noms ou numéros différents, textiles variés (coton, polyester, mélanges).',
        'Points forts : pas d’écran à préparer, toutes les couleurs en une fois, très bon rendu des détails, fonctionne sur les textiles clairs comme foncés.',
        'Limites : sur de très grandes surfaces, le transfert se sent davantage au toucher qu’une sérigraphie.',
      ] },
      { h: 'Le DTF-UV : pour les objets rigides' },
      { p: 'Le DTF-UV reprend l’idée du transfert, mais avec des encres UV sur un film autocollant. On obtient un sticker très résistant, légèrement en relief, que l’on applique sur des objets durs.' },
      { ul: [
        'Idéal pour : stylos, gourdes, mugs, clés USB, boîtes, coffrets, carnets, surfaces lisses et dures.',
        'Points forts : rendu net et brillant, couleurs vives, pose possible sur des formes que l’on ne peut pas passer sous une machine.',
        'Limites : ne convient pas aux textiles ; la surface doit être propre et lisse pour une bonne adhérence.',
      ] },
      { h: 'Le tableau de décision' },
      { ul: [
        'Vous avez beaucoup de pièces identiques avec 1 à 3 couleurs : sérigraphie.',
        'Vous avez un visuel en couleurs, des dégradés ou peu de pièces : DTF.',
        'Vous personnalisez des objets rigides (stylo, gourde, coffret) : DTF-UV.',
        'Vous avez un mélange textile + objets pour un même événement : on combine les techniques en gardant la même charte.',
      ] },
      { tip: 'Pensez à l’usage réel : des gilets de chantier lavés souvent, des tote bags distribués une seule fois et des stylos de salon n’ont pas les mêmes exigences.' },
      { h: 'Ce qu’il faut nous envoyer' },
      { ul: [
        'Le logo ou le visuel en vectoriel (AI, EPS, SVG ou PDF).',
        'Le type de support (t-shirt, polo, gilet, sac, stylo…) et sa couleur.',
        'Les emplacements souhaités (cœur, dos, manche…) et la quantité approximative.',
      ] },
      { p: 'Avec ces informations, nous vous recommandons la technique la plus adaptée et nous vous envoyons un devis clair.' },
    ],
  },
  {
    slug: 'preparer-stand-salon-algerie-checklist',
    date: '2026-11-28',
    title: 'Préparer votre stand de salon en Algérie : la checklist complète',
    description: 'Dimensions, visuels, impression, pose, supports à distribuer : la checklist pour préparer un stand de salon en Algérie sans mauvaise surprise.',
    excerpt: 'Un stand réussi se prépare bien avant l’ouverture. Voici la liste de ce qu’il faut vérifier, étape par étape.',
    readMin: 6,
    cover: { slug: 'astoria-ecsel-expo-2026', src: 'install-night', alt: 'Installation de nuit du stand Astoria avant l’ouverture du salon' },
    services: ['stands', 'plv', 'grand-format'],
    body: [
      { p: 'Salons professionnels, foires, expositions : un stand est souvent le premier contact physique entre une marque et ses futurs clients. Et la plupart des problèmes viennent d’un détail oublié en amont. Voici la checklist que nous utilisons.' },
      { h: '1. Récupérer les informations de l’organisateur' },
      { ul: [
        'Dimensions exactes du stand (largeur, profondeur, hauteur des cloisons).',
        'Type de stand : équipé (cloisons fournies) ou espace nu.',
        'Horaires et créneaux de montage et de démontage.',
        'Règles du salon : hauteur maximale, fixations autorisées, électricité disponible.',
      ] },
      { tip: 'Demandez un plan ou une photo d’un stand vide du même salon. Cela évite de découvrir sur place une cloison plus basse que prévu.' },
      { h: '2. Définir le message' },
      { p: 'Un visiteur passe devant votre stand en quelques secondes. Il doit comprendre immédiatement qui vous êtes et ce que vous proposez.' },
      { ul: [
        'Un logo bien visible en hauteur (il doit se voir au-dessus des visiteurs).',
        'Une phrase claire sur ce que vous faites.',
        'Un appel à l’action : QR code, site, numéro WhatsApp.',
      ] },
      { h: '3. Choisir les supports' },
      { ul: [
        'Habillage des cloisons : bâche tendue ou adhésif selon les cloisons et les règles du salon.',
        'Roll-up : mobile, rapide à installer, utile à l’entrée du stand.',
        'Comptoir ou PLV habillé : pour accueillir et poser la documentation.',
        'Écran : si vous avez une vidéo ou une démo, prévoyez le contenu au bon format.',
        'Supports à distribuer : flyers, brochures, cartes de visite, goodies.',
      ] },
      { h: '4. Préparer les fichiers' },
      { p: 'Chaque support a ses dimensions et ses marges. Les fichiers doivent être prévus à la taille réelle, en CMJN, avec des fonds perdus. Si le design vient de votre équipe, nous vérifions les fichiers avant impression.' },
      { h: '5. Planifier production et pose' },
      { ul: [
        'Valider les maquettes suffisamment tôt pour laisser le temps à l’impression.',
        'Prévoir qui pose et à quel moment (souvent la veille, parfois la nuit).',
        'Garder une marge pour les imprévus : une retouche, un format à corriger.',
      ] },
      { tip: 'Les délais serrés existent : pour Astoria à ECSEL EXPO 2026, les murs du stand ont été habillés en moins de 12 heures. Mais un stand préparé à l’avance reste toujours plus serein.' },
      { h: '6. Le jour J' },
      { ul: [
        'Vérifier l’éclairage et la lisibilité du logo depuis l’allée.',
        'Tester le QR code avec plusieurs téléphones.',
        'Avoir un stock de flyers et de cartes de visite à portée de main.',
        'Prendre des photos du stand terminé : elles serviront pour vos réseaux et vos prochains salons.',
      ] },
      { h: '7. Après le salon' },
      { p: 'Rouler et ranger les bâches et roll-ups pour les réutiliser, relancer les contacts dans la semaine, et noter ce qui a fonctionné pour le prochain événement.' },
      { p: 'Vous préparez un salon ? Envoyez-nous les dimensions du stand et la date : nous vous proposons un habillage complet, de la conception à la pose.' },
    ],
  },
  {
    slug: 'plv-materiaux-bois-plexi-forex',
    date: '2026-11-28',
    title: 'PLV : comment les matériaux (bois, plexi, forex…) construisent votre image',
    description: 'Forex, plexiglas, bois, carton, métal : le choix du matériau d’une PLV change la perception de votre marque. Guide pour choisir le bon.',
    excerpt: 'Une PLV ne se résume pas à un visuel. Le matériau dit déjà quelque chose de votre marque.',
    readMin: 5,
    cover: { slug: 'astoria-ecsel-expo-2026', src: 'rollup', alt: 'Roll-up Astoria imprimé pour ECSEL EXPO 2026' },
    services: ['plv', 'signaletique'],
    body: [
      { p: 'La PLV (publicité sur le lieu de vente) regroupe tout ce qui attire l’œil près du produit ou du point de contact : présentoirs, totems, panneaux, chevalets, comptoirs habillés. On pense souvent d’abord au visuel, mais le matériau compte autant : il influence la perception de qualité, la durée de vie et le budget.' },
      { h: 'Le forex (PVC expansé) : léger et polyvalent' },
      { p: 'Plaque rigide et légère, facile à découper. Le forex est le matériau de base de beaucoup de panneaux et présentoirs.' },
      { ul: ['Usages : panneaux, signalétique intérieure, présentoirs simples, lettres découpées.', 'Image : propre et efficace.', 'À savoir : plutôt pour l’intérieur ou l’extérieur protégé.'] },
      { h: 'Le plexiglas (acrylique) : premium et lumineux' },
      { p: 'Transparent, coloré ou opaque, le plexi apporte de la brillance et un aspect haut de gamme. Il peut être imprimé, gravé ou découpé.' },
      { ul: ['Usages : présentoirs de comptoir, plaques de façade, enseignes lumineuses, porte-documents.', 'Image : moderne, haut de gamme.', 'À savoir : il se raye plus facilement qu’on ne le pense ; on prévoit une manipulation soigneuse.'] },
      { h: 'Le bois : naturel et chaleureux' },
      { ul: ['Usages : présentoirs, comptoirs, éléments de stand, signalétique pour boutiques et restaurants.', 'Image : artisanale, naturelle, chaleureuse.', 'À savoir : plus lourd ; le rendu dépend beaucoup de la finition.'] },
      { h: 'Le carton : éphémère et économique' },
      { ul: ['Usages : présentoirs de lancement, box de distribution, PLV de courte durée.', 'Image : pratique, souvent perçue comme responsable.', 'À savoir : sensible à l’humidité ; conçu pour une durée limitée.'] },
      { h: 'Le métal et le verre : pour durer' },
      { ul: ['Usages : enseignes, totems extérieurs, plaques, éléments de décoration permanents.', 'Image : solide, institutionnelle.', 'À savoir : plus de délai de fabrication et plus de poids à prévoir pour la pose.'] },
      { h: 'Comment choisir' },
      { ul: [
        'Durée : quelques jours (carton, forex) ou plusieurs années (plexi, métal, bois) ?',
        'Lieu : intérieur, extérieur, zone de passage où les PLV sont manipulées ?',
        'Image : la matière doit être cohérente avec votre marque (un produit premium sur un présentoir trop léger perd en valeur).',
        'Logistique : faut-il la transporter, la démonter, la réutiliser ?',
      ] },
      { tip: 'Pour un salon, la PLV la plus utile est souvent la plus simple à transporter et à remonter : un roll-up bien conçu fait parfois plus qu’une structure lourde.' },
      { p: 'Nous vous aidons à choisir le matériau et la technique (impression directe, découpe, gravure) adaptés à votre usage, puis nous coordonnons la fabrication avec nos ateliers partenaires.' },
    ],
  },
  {
    slug: 'preparer-fichier-impression-sans-erreur',
    date: '2026-11-28',
    title: 'Préparer un fichier d’impression (fonds perdus, CMJN, résolution) sans erreur',
    description: 'Fonds perdus, CMJN, résolution, polices vectorisées, format PDF : les règles simples pour envoyer un fichier prêt à imprimer.',
    excerpt: 'La plupart des mauvaises surprises à l’impression viennent du fichier. Voici les règles à connaître.',
    readMin: 6,
    cover: { slug: 'yupa-jugendsession-schwyz', src: 'backdrop-print', alt: 'Photowall YUPA imprimé, déroulé avant expédition' },
    services: ['conception-graphique', 'offset-numerique', 'grand-format'],
    body: [
      { p: 'Couleurs ternes, logo flou, texte coupé au bord, bande blanche après découpe : ces problèmes viennent presque toujours du fichier envoyé. Bonne nouvelle, quelques règles suffisent pour les éviter.' },
      { h: '1. Travailler au bon format' },
      { p: 'Le document doit avoir les dimensions finales du support (par exemple 85 × 55 mm pour une carte de visite, ou la taille réelle d’une bâche). Pour les très grands formats, on peut travailler à l’échelle réduite (au 1/10 par exemple), mais il faut le préciser.' },
      { h: '2. Ajouter des fonds perdus' },
      { p: 'Les fonds perdus sont une marge supplémentaire autour du document, où l’on prolonge les fonds et les images. Ils évitent un liseré blanc si la découpe bouge légèrement. Pour les petits formats, on prévoit généralement quelques millimètres de chaque côté.' },
      { h: '3. Garder une marge de sécurité' },
      { p: 'À l’inverse, les textes et logos importants doivent rester à l’intérieur, à distance du bord de coupe. Pour une bâche avec œillets, cette marge est plus grande.' },
      { h: '4. Passer en CMJN' },
      { p: 'Les écrans affichent en RVB, les imprimantes impriment en CMJN (cyan, magenta, jaune, noir). Un fichier laissé en RVB peut donner des couleurs plus ternes que prévu, surtout les bleus et verts très vifs. Convertissez en CMJN et vérifiez le rendu avant d’envoyer.' },
      { tip: 'Pour un noir profond sur un grand aplat, demandez-nous la bonne composition de noir : un noir à 100 % seul peut paraître gris.' },
      { h: '5. Vérifier la résolution' },
      { ul: [
        'Pour les petits formats vus de près (flyers, cartes, brochures), les images doivent être en haute résolution à la taille réelle.',
        'Pour les grands formats vus de loin (bâches, panneaux), une résolution plus basse suffit, mais l’image ne doit jamais être agrandie depuis un petit fichier.',
        'Une image récupérée sur un site ou une messagerie est presque toujours trop légère.',
      ] },
      { h: '6. Vectoriser ou incorporer les polices' },
      { p: 'Si la police n’est pas incluse, le texte peut être remplacé par une autre. Vectorisez les textes ou exportez un PDF avec les polices incorporées.' },
      { h: '7. Logos en vectoriel' },
      { p: 'Un logo doit être fourni en vectoriel (AI, EPS, SVG ou PDF vectoriel). Un logo en JPG agrandi devient flou ou pixelisé, surtout en grand format.' },
      { h: '8. Exporter un PDF propre' },
      { ul: [
        'Un PDF par support, en haute qualité, avec fonds perdus et traits de coupe si demandé.',
        'Vérifier l’orthographe, les numéros de téléphone et les QR codes (testez-les !).',
        'Nommer clairement les fichiers : support, format, version.',
      ] },
      { p: 'Pas de panique si votre fichier n’est pas parfait : envoyez ce que vous avez. Nous vérifions chaque fichier avant impression et nous vous signalons ce qu’il faut corriger, ou nous préparons les fichiers pour vous.' },
    ],
  },
  {
    slug: 'cadeaux-entreprise-goodies-utiles',
    date: '2026-11-28',
    title: 'Cadeaux d’entreprise : choisir des goodies que vos clients gardent vraiment',
    description: 'Comment choisir des cadeaux d’entreprise et goodies utiles, cohérents avec votre marque et bien personnalisés, pour qu’ils restent sur les bureaux.',
    excerpt: 'Un goodie réussi, c’est un objet qu’on utilise encore des mois plus tard. Voici comment le choisir.',
    readMin: 4,
    cover: { slug: 'amk-onglerie', src: 'press-on-kit', alt: 'Coffret et supports imprimés aux couleurs d’AMK Onglerie' },
    services: ['goodies', 'dtf-uv', 'serigraphie'],
    body: [
      { p: 'Fin d’année, salon, séminaire, lancement de produit : les cadeaux d’entreprise sont partout. Pourtant, beaucoup finissent dans un tiroir. Un goodie qui fonctionne, c’est un objet utile, de bonne qualité, et qui porte votre marque avec élégance.' },
      { h: '1. Partir de l’usage, pas de l’objet' },
      { p: 'Demandez-vous qui reçoit le cadeau et ce qu’il fait de sa journée. Un commercial sur la route, une équipe en bureau, des étudiants sur un salon n’ont pas les mêmes besoins.' },
      { ul: [
        'Bureau : carnets, stylos de qualité, mugs, chargeurs, tapis de souris.',
        'Mobilité : gourdes, tote bags, sacoches, clés USB.',
        'Événement : t-shirts, casquettes, badges, tours de cou.',
      ] },
      { h: '2. Privilégier la qualité à la quantité' },
      { p: 'Un objet fragile ou mal fini renvoie une mauvaise image de votre marque. Mieux vaut moins de pièces, mais des objets qui durent.' },
      { h: '3. Soigner la personnalisation' },
      { ul: [
        'Un logo discret et bien placé est souvent plus apprécié qu’un logo énorme.',
        'Choisir la technique adaptée : sérigraphie ou DTF pour le textile, DTF-UV ou gravure pour les objets rigides.',
        'Respecter votre charte : couleurs, typographie, tagline.',
      ] },
      { tip: 'Le packaging compte autant que l’objet : un coffret ou une carte de remerciement aux couleurs de la marque transforme un goodie en vrai cadeau. C’est ce que nous avons fait pour le kit d’AMK Onglerie (coffret, cartes, stickers).' },
      { h: '4. Penser au timing' },
      { p: 'Les périodes de fin d’année et de salons sont chargées. Commander tôt laisse le temps de valider un échantillon ou une maquette et d’éviter les compromis de dernière minute.' },
      { h: '5. Ajouter un lien vers vous' },
      { p: 'Un QR code sur la carte qui accompagne le cadeau (vers votre site, votre catalogue ou un message de remerciement) prolonge la relation au-delà de l’objet.' },
      { p: 'Dites-nous pour qui sont les cadeaux, l’occasion et la quantité approximative : nous vous proposons une sélection d’objets et de personnalisations cohérente avec votre marque.' },
    ],
  },
];

/** Translatable parts of a post. */
export interface PostText {
  title: string;
  description: string;
  excerpt: string;
  alt: string;
  body: Block[];
}

const TR: Record<Exclude<Lang, 'fr'>, Record<string, PostText>> = { en: EN, ar: AR, de: DE };

/** Posts in the given language (falls back to French for any missing translation). */
export function postsFor(lang: Lang): Post[] {
  if (lang === 'fr') return POSTS;
  return POSTS.map((p) => {
    const t = TR[lang][p.slug];
    return t ? { ...p, title: t.title, description: t.description, excerpt: t.excerpt, cover: { ...p.cover, alt: t.alt }, body: t.body } : p;
  });
}

export const postBySlug = (s: string, lang: Lang = 'fr') => postsFor(lang).find((p) => p.slug === s);
