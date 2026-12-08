import type { ReactNode } from 'react';
import type { TrancheId } from '../types';

/*
  Repères de développement de l'enfant.
  Source : CDC, « Learn the Signs. Act Early. » (révision 2022, pages consultées en 2026) :
  https://www.cdc.gov/act-early/milestones/
  Chaque repère décrit ce que la plupart des enfants (au moins 3 sur 4) savent faire à l'âge indiqué.
  Traduction et sélection pour l'application ; ce n'est pas un outil de dépistage.
*/

export type DomaineId = 'social' | 'langage' | 'cognitif' | 'moteur';

export interface Domaine {
  id: DomaineId;
  nom: string;
  couleur: string;
  fond: string;
  icone: ReactNode;
}

const trait = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const DOMAINES: Domaine[] = [
  {
    id: 'social', nom: 'Social et émotions', couleur: '#E05A47', fond: '#FBE5E1',
    icone: <svg viewBox="0 0 24 24"><path {...trait} d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" /></svg>,
  },
  {
    id: 'langage', nom: 'Langage et communication', couleur: '#D9417A', fond: '#FBE4EC',
    icone: <svg viewBox="0 0 24 24"><path {...trait} d="M4 5.5h16v10H10l-4.5 4v-4H4z" /><path {...trait} d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" strokeWidth={2.6} /></svg>,
  },
  {
    id: 'cognitif', nom: 'Réflexion et découverte', couleur: '#7B5CD6', fond: '#ECE6FA',
    icone: <svg viewBox="0 0 24 24"><path {...trait} d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></svg>,
  },
  {
    id: 'moteur', nom: 'Mouvement et corps', couleur: '#0A7A22', fond: '#E0F3E6',
    icone: <svg viewBox="0 0 24 24"><circle {...trait} cx="12" cy="4.5" r="2" /><path {...trait} d="M6 9.5l6 1.5 6-1.5M12 11v4.5M12 15.5 8.5 21M12 15.5l3.5 5.5" /></svg>,
  },
];

export const domaine = (id: DomaineId) => DOMAINES.find((d) => d.id === id)!;

export interface Repere {
  id: string;
  domaine: DomaineId;
  /** Âge du repère, en mois */
  mois: number;
  /** Libellé court (2 à 4 mots), affiché sur la tuile */
  court: string;
  /** Pictogramme (components/Picto) */
  picto: string;
  /** Phrase complète */
  texte: string;
}

/** Pictogramme et libellé court de chaque repère */
const VISUELS: Record<string, [string, string]> = {
  '6m-familier': ['visage', 'Reconnaît ses proches'], '6m-rit': ['rire', 'Rit aux éclats'],
  '9m-coucou': ['oeil', 'Rit au coucou-caché'], '9m-depart': ['coeur', 'Réagit à votre départ'],
  '6m-tour': ['son', 'Babille avec vous'], '9m-sons': ['bulle', '« Mamama », « bababa »'], '9m-bras': ['bras', 'Lève les bras'],
  '6m-bouche': ['rire', 'Explore avec la bouche'], '6m-attrape': ['main', 'Attrape un jouet'],
  '9m-cherche': ['loupe', 'Cherche l’objet tombé'], '9m-tape': ['mains', 'Tape deux objets'],
  '6m-retourne': ['vis', 'Se retourne'], '6m-bras': ['bras', 'Se redresse sur les bras'],
  '9m-assis': ['assis', 'S’assoit seul'], '9m-mains': ['mains', 'Change de main'],
  '12m-jeux': ['mains', 'Joue avec vous'], '15m-imite': ['groupe', 'Imite les autres'],
  '15m-montre': ['etoile', 'Montre ce qu’il aime'], '18m-pointe': ['doigt', 'Pointe du doigt'],
  '12m-non': ['stop', 'Comprend « non »'], '15m-mots': ['bulle', 'Premiers mots'],
  '15m-consigne': ['main', 'Donne quand on demande'], '18m-consigne': ['oreille', 'Suit une consigne'],
  '12m-contenant': ['boite', 'Met dans un contenant'], '12m-cache': ['tissu', 'Trouve l’objet caché'],
  '15m-empile': ['cubes', 'Empile deux objets'], '18m-imite': ['balai', 'Imite vos tâches'],
  '12m-pince': ['pince', 'Pince pouce-index'], '15m-pas': ['pas', 'Premiers pas'],
  '18m-gribouille': ['crayon', 'Gribouille'], '18m-grimpe': ['chaise', 'Grimpe sur une chaise'],
  '24m-empathie': ['coeur', 'Voit la tristesse'], '24m-visage': ['visage', 'Lit votre visage'],
  '30m-cote': ['groupe', 'Joue près des autres'], '30m-routine': ['boite', 'Range ses jouets'],
  '24m-deuxmots': ['bulle', 'Deux mots ensemble'], '24m-livre': ['livre', 'Montre dans un livre'],
  '30m-50mots': ['son', 'Environ 50 mots'], '30m-nomme': ['oeil', 'Nomme les images'],
  '24m-deuxmains': ['mains', 'Deux mains ensemble'], '24m-plusieurs': ['cubes', 'Combine ses jouets'],
  '30m-semblant': ['masque', 'Fait semblant'], '30m-couleur': ['palette', 'Connaît une couleur'],
  '24m-ballon': ['ballon', 'Tape dans un ballon'], '24m-court': ['pas', 'Court'],
  '30m-visse': ['vis', 'Dévisse un couvercle'], '30m-saute': ['saut', 'Saute à pieds joints'],
  '36m-separation': ['coeur', 'Se calme sans vous'], '36m-rejoint': ['groupe', 'Rejoint les autres'],
  '36m-conversation': ['bulle', 'Petite conversation'], '36m-questions': ['question', 'Pose des questions'],
  '36m-image': ['livre', 'Décrit une image'], '36m-prenom': ['visage', 'Dit son prénom'],
  '36m-compris': ['son', 'Se fait comprendre'], '36m-rond': ['crayon', 'Dessine un rond'],
  '36m-chaud': ['flamme', 'Évite le chaud'], '36m-enfile': ['perles', 'Enfile des perles'],
  '36m-habille': ['tshirt', 'S’habille un peu'], '36m-fourchette': ['couverts', 'Mange seul'],
  '48m-semblant': ['masque', 'Joue un rôle'], '48m-console': ['coeur', 'Console les autres'],
  '48m-aide': ['maison', 'Aime aider'], '60m-regles': ['des', 'Respecte les règles'],
  '48m-phrases': ['bulle', 'Phrases de 4 mots'], '48m-journee': ['soleil', 'Raconte sa journée'],
  '60m-histoire': ['livre', 'Raconte une histoire'], '60m-rimes': ['note', 'Fait des rimes'],
  '48m-couleurs': ['palette', 'Nomme les couleurs'], '48m-bonhomme': ['bonhomme', 'Dessine un bonhomme'],
  '60m-compte': ['nombres', 'Compte jusqu’à 10'], '60m-chiffres': ['nombres', 'Lit les chiffres 1 à 5'],
  '60m-attention': ['sablier', 'Reste concentré'], '60m-lettres': ['lettre', 'Nomme des lettres'],
  '48m-attrape': ['ballon', 'Attrape un ballon'], '48m-crayon': ['crayon', 'Tient bien le crayon'],
  '60m-pied': ['saut', 'Saute à cloche-pied'], '60m-boutons': ['tshirt', 'Boutonne'],
};

const r = (id: string, domaine: DomaineId, mois: number, texte: string): Repere => {
  const [picto, court] = VISUELS[id] ?? ['etoile', texte];
  return { id, domaine, mois, texte, picto, court };
};

/** Repères par tranche d'âge : 6 et 9 mois · 12, 15, 18 mois · 2 ans, 30 mois · 3 ans · 4 et 5 ans */
export const REPERES: Record<TrancheId, Repere[]> = {
  0: [
    r('6m-familier', 'social', 6, 'Reconnaît les personnes familières'),
    r('6m-rit', 'social', 6, 'Rit'),
    r('9m-coucou', 'social', 9, 'Sourit ou rit quand vous jouez à coucou-caché'),
    r('9m-depart', 'social', 9, 'Réagit quand vous partez : vous regarde, tend les bras ou pleure'),
    r('6m-tour', 'langage', 6, 'Fait des sons à tour de rôle avec vous'),
    r('9m-sons', 'langage', 9, 'Fait beaucoup de sons différents, comme « mamama » ou « bababa »'),
    r('9m-bras', 'langage', 9, 'Lève les bras pour être porté'),
    r('6m-bouche', 'cognitif', 6, 'Met les objets à la bouche pour les découvrir'),
    r('6m-attrape', 'cognitif', 6, 'Tend la main pour attraper un jouet qu’il veut'),
    r('9m-cherche', 'cognitif', 9, 'Cherche un objet qui tombe hors de sa vue'),
    r('9m-tape', 'cognitif', 9, 'Tape deux objets l’un contre l’autre'),
    r('6m-retourne', 'moteur', 6, 'Se retourne du ventre sur le dos'),
    r('6m-bras', 'moteur', 6, 'Se redresse sur les bras tendus quand il est sur le ventre'),
    r('9m-assis', 'moteur', 9, 'S’assoit sans appui'),
    r('9m-mains', 'moteur', 9, 'Passe un objet d’une main à l’autre'),
  ],
  1: [
    r('12m-jeux', 'social', 12, 'Joue à des jeux avec vous, comme taper dans les mains'),
    r('15m-imite', 'social', 15, 'Imite les autres enfants en jouant, par exemple sortir les jouets d’une boîte'),
    r('15m-montre', 'social', 15, 'Vous montre un objet qu’il aime'),
    r('18m-pointe', 'social', 18, 'Pointe du doigt pour vous montrer quelque chose d’intéressant'),
    r('12m-non', 'langage', 12, 'Comprend « non » : s’arrête un instant quand vous le dites'),
    r('15m-mots', 'langage', 15, 'Essaie de dire un ou deux mots en plus de « maman » ou « papa »'),
    r('15m-consigne', 'langage', 15, 'Suit une consigne avec un geste : vous donne le jouet quand vous tendez la main'),
    r('18m-consigne', 'langage', 18, 'Suit une consigne simple sans geste, comme « Donne-le-moi »'),
    r('12m-contenant', 'cognitif', 12, 'Met un objet dans un contenant, comme un cube dans une tasse'),
    r('12m-cache', 'cognitif', 12, 'Cherche un objet qu’il vous a vu cacher, sous un tissu par exemple'),
    r('15m-empile', 'cognitif', 15, 'Empile au moins deux petits objets, comme des cubes'),
    r('18m-imite', 'cognitif', 18, 'Imite vos tâches, comme balayer'),
    r('12m-pince', 'moteur', 12, 'Prend de petits objets entre le pouce et l’index'),
    r('15m-pas', 'moteur', 15, 'Fait quelques pas tout seul'),
    r('18m-gribouille', 'moteur', 18, 'Gribouille'),
    r('18m-grimpe', 'moteur', 18, 'Monte et descend d’une chaise sans aide'),
  ],
  2: [
    r('24m-empathie', 'social', 24, 'Remarque quand quelqu’un a mal ou est triste'),
    r('24m-visage', 'social', 24, 'Regarde votre visage pour savoir comment réagir face à une situation nouvelle'),
    r('30m-cote', 'social', 30, 'Joue à côté des autres enfants, et parfois avec eux'),
    r('30m-routine', 'social', 30, 'Suit une routine simple, comme ranger les jouets quand vous le demandez'),
    r('24m-deuxmots', 'langage', 24, 'Dit au moins deux mots ensemble, comme « encore lait »'),
    r('24m-livre', 'langage', 24, 'Montre une image dans un livre quand vous demandez « Où est le chien ? »'),
    r('30m-50mots', 'langage', 30, 'Dit environ 50 mots'),
    r('30m-nomme', 'langage', 30, 'Nomme ce qu’il voit dans un livre quand vous demandez « Qu’est-ce que c’est ? »'),
    r('24m-deuxmains', 'cognitif', 24, 'Tient un objet d’une main et agit de l’autre, comme ouvrir le couvercle d’une boîte'),
    r('24m-plusieurs', 'cognitif', 24, 'Joue avec plusieurs jouets à la fois, comme poser de la nourriture-jouet dans une assiette'),
    r('30m-semblant', 'cognitif', 30, 'Fait semblant avec des objets, comme donner un cube à manger à une poupée'),
    r('30m-couleur', 'cognitif', 30, 'Connaît au moins une couleur : montre le crayon rouge quand vous le demandez'),
    r('24m-ballon', 'moteur', 24, 'Donne un coup de pied dans un ballon'),
    r('24m-court', 'moteur', 24, 'Court'),
    r('30m-visse', 'moteur', 30, 'Tourne les mains pour dévisser un couvercle ou ouvrir une poignée'),
    r('30m-saute', 'moteur', 30, 'Saute à pieds joints'),
  ],
  3: [
    r('36m-separation', 'social', 36, 'Se calme en moins de 10 minutes après votre départ, à la crèche par exemple'),
    r('36m-rejoint', 'social', 36, 'Remarque les autres enfants et va jouer avec eux'),
    r('36m-conversation', 'langage', 36, 'Fait une petite conversation avec vous, avec au moins deux échanges'),
    r('36m-questions', 'langage', 36, 'Pose des questions « qui », « quoi », « où » ou « pourquoi »'),
    r('36m-image', 'langage', 36, 'Dit ce qui se passe sur une image : « il court », « il mange »'),
    r('36m-prenom', 'langage', 36, 'Dit son prénom quand on le lui demande'),
    r('36m-compris', 'langage', 36, 'Parle assez bien pour être compris la plupart du temps'),
    r('36m-rond', 'cognitif', 36, 'Dessine un rond quand vous lui montrez comment faire'),
    r('36m-chaud', 'cognitif', 36, 'Évite de toucher ce qui est chaud quand vous le prévenez'),
    r('36m-enfile', 'moteur', 36, 'Enfile des objets, comme de grosses perles ou des macaronis'),
    r('36m-habille', 'moteur', 36, 'Met seul certains vêtements, comme un pantalon large'),
    r('36m-fourchette', 'moteur', 36, 'Mange avec une fourchette'),
  ],
  4: [
    r('48m-semblant', 'social', 48, 'Fait semblant d’être quelqu’un d’autre en jouant : maître, animal…'),
    r('48m-console', 'social', 48, 'Console un enfant qui a mal ou qui est triste'),
    r('48m-aide', 'social', 48, 'Aime « aider »'),
    r('60m-regles', 'social', 60, 'Respecte les règles et attend son tour dans un jeu avec d’autres enfants'),
    r('48m-phrases', 'langage', 48, 'Fait des phrases de quatre mots ou plus'),
    r('48m-journee', 'langage', 48, 'Raconte une chose qui s’est passée dans sa journée'),
    r('60m-histoire', 'langage', 60, 'Raconte une histoire, entendue ou inventée, avec au moins deux événements'),
    r('60m-rimes', 'langage', 60, 'Reconnaît ou fait des rimes simples : bateau, gâteau'),
    r('48m-couleurs', 'cognitif', 48, 'Nomme quelques couleurs'),
    r('48m-bonhomme', 'cognitif', 48, 'Dessine un bonhomme avec au moins trois parties du corps'),
    r('60m-compte', 'cognitif', 60, 'Compte jusqu’à 10'),
    r('60m-chiffres', 'cognitif', 60, 'Nomme quelques chiffres entre 1 et 5 quand vous les montrez'),
    r('60m-attention', 'cognitif', 60, 'Reste attentif 5 à 10 minutes pendant une activité (les écrans ne comptent pas)'),
    r('60m-lettres', 'cognitif', 60, 'Nomme quelques lettres quand vous les montrez'),
    r('48m-attrape', 'moteur', 48, 'Attrape un gros ballon la plupart du temps'),
    r('48m-crayon', 'moteur', 48, 'Tient le crayon entre les doigts et le pouce, pas dans le poing'),
    r('60m-pied', 'moteur', 60, 'Saute à cloche-pied'),
    r('60m-boutons', 'moteur', 60, 'Boutonne quelques boutons'),
  ],
};

export const tousReperes = () => Object.values(REPERES).flat();
export const repere = (id: string) => tousReperes().find((x) => x.id === id);

/** « 6 mois », « 2 ans », « 30 mois » */
export const libelleMois = (m: number) => (m >= 24 && m % 12 === 0 ? `${m / 12} ans` : `${m} mois`);

/** Gestes du quotidien, sans matériel (d'après les conseils du CDC pour chaque âge) */
export const GESTES: Record<TrancheId, { picto: string; texte: string }[]> = {
  0: [
    { picto: 'bulle', texte: 'Répondez à ses sourires et à ses sons' },
    { picto: 'livre', texte: 'Regardez des images et nommez-les' },
    { picto: 'main', texte: 'Posez un jouet un peu loin de lui' },
  ],
  1: [
    { picto: 'doigt', texte: 'Nommez ce qu’il montre du doigt' },
    { picto: 'maison', texte: 'Laissez-le aider à la maison' },
    { picto: 'sablier', texte: 'Gardez des horaires réguliers' },
  ],
  2: [
    { picto: 'etoile', texte: 'Laissez-le jouer librement' },
    { picto: 'ballon', texte: 'Lancez, roulez, tapez dans une balle' },
    { picto: 'question', texte: 'Posez des questions sur les images' },
  ],
  3: [
    { picto: 'loupe', texte: 'Laissez-le chercher la solution' },
    { picto: 'coeur', texte: 'Mettez des mots sur ses émotions' },
    { picto: 'stop', texte: 'Quelques règles claires, toujours les mêmes' },
  ],
  4: [
    { picto: 'livre', texte: 'Racontez des histoires ensemble' },
    { picto: 'palette', texte: 'Couleurs, formes et tailles au quotidien' },
    { picto: 'bulle', texte: 'Des mots pour régler un désaccord' },
  ],
};

export interface Stimulation {
  titre: string;
  detail: string;
  picto: string;
  couleur: string;
  fond: string;
}

const s = (titre: string, detail: string, picto: string, couleur: string, fond: string): Stimulation =>
  ({ titre, detail, picto, couleur, fond });

const C_ORANGE = ['#E8320F', '#FDE8E3'] as const;
const C_VIOLET = ['#7B5CD6', '#ECE6FA'] as const;
const C_BLEU = ['#0A7A22', '#E0F2E4'] as const;
const C_VERT = ['#0A7A22', '#E0F3E6'] as const;
const C_ROSE = ['#D9417A', '#FBE4EC'] as const;
const C_CORAIL = ['#E05A47', '#FBE5E1'] as const;

/** Parties et fonctions cérébrales à stimuler pour chaque tranche d'âge */
export const STIMULATION: Record<TrancheId, Stimulation[]> = {
  0: [
    s('Développement sensoriel', 'Toucher, vue et ouïe', 'main', ...C_ORANGE),
    s('Perception visuelle et auditive', 'Suivre du regard, écouter', 'oeil', ...C_BLEU),
    s('Mémoire sensorielle', 'Voix et sons familiers', 'son', ...C_VIOLET),
    s('Attention', 'Fixer son regard', 'loupe', ...C_VERT),
    s('Coordination', 'Attraper et manipuler', 'mains', ...C_CORAIL),
  ],
  1: [
    s('Mémoire', 'Retrouver un objet caché', 'tissu', ...C_VIOLET),
    s('Reconnaissance', 'Proches, objets et images', 'visage', ...C_CORAIL),
    s('Langage', 'Premiers mots et consignes', 'bulle', ...C_ROSE),
    s('Imitation', 'Reproduire les gestes', 'groupe', ...C_ORANGE),
    s('Exploration', 'Ouvrir, vider, empiler', 'loupe', ...C_VERT),
    s('Premières relations de cause à effet', 'Une action, un résultat', 'vis', ...C_BLEU),
  ],
  2: [
    s('Logique élémentaire', 'Formes, tailles et paires', 'cubes', ...C_VIOLET),
    s('Classification', 'Trier et regrouper', 'boite', ...C_ORANGE),
    s('Langage', 'Assembler plusieurs mots', 'livre', ...C_ROSE),
    s('Mémoire', 'Comptines et habitudes', 'etoile', ...C_BLEU),
    s('Attention', 'Rester concentré', 'oeil', ...C_VERT),
    s('Résolution de problèmes simples', 'Encastrer, ouvrir, atteindre', 'question', ...C_CORAIL),
  ],
  3: [
    s('Raisonnement', 'Comprendre les « pourquoi ? »', 'question', ...C_VIOLET),
    s('Imagination', 'Inventer, faire semblant', 'masque', ...C_ROSE),
    s('Créativité', 'Dessiner, modeler, créer', 'palette', ...C_ORANGE),
    s('Concentration', 'Aller au bout d’un jeu', 'sablier', ...C_VERT),
    s('Mémoire de travail', 'Retenir plusieurs consignes', 'perles', ...C_BLEU),
    s('Premières notions mathématiques', 'Compter, comparer, formes', 'nombres', ...C_CORAIL),
  ],
  4: [
    s('Pensée logique', 'Classer et ordonner', 'des', ...C_VIOLET),
    s('Anticipation', 'Prévoir avant d’agir', 'oeil', ...C_BLEU),
    s('Planification simple', 'Organiser les étapes', 'maison', ...C_ORANGE),
    s('Résolution de problèmes', 'Tester plusieurs solutions', 'loupe', ...C_VERT),
    s('Raisonnement mathématique', 'Compter, ajouter, mesurer', 'nombres', ...C_ROSE),
    s('Maîtrise progressive des émotions', 'Dire ses émotions, attendre', 'coeur', ...C_CORAIL),
  ],
};
