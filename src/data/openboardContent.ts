export interface TimelineEntry {
  year: string;
  milestone: string;
  detail: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface ArchitectureLayer {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
}

export const OPENBOARD_IMAGES = {
  hero: {
    src: '/src/assets/images/hero_openboard_classroom_1796724737121.jpg',
    alt: 'Salle de classe baignée de lumière naturelle où une enseignante commente des courbes vectorielles sur un tableau numérique interactif.',
    figure: 'Fig. 01',
    caption:
      'En situation réelle, OpenBoard efface la frontière entre le tableau noir traditionnel et la projection numérique interactive.',
  },
  diagram: {
    src: '/src/assets/images/diagram_openboard_architecture_1796724737835.jpg',
    alt: 'Illustration isométrique en trois strates expliquant l’architecture logicielle d’OpenBoard : bureau, canevas interactif avec compas et équerre, et export PDF ou vidéo.',
    figure: 'Fig. 02',
    caption:
      'Anatomie d’une séance OpenBoard : du navigateur et des manuels (socle) vers la planche vectorielle puis l’archive pérenne (.ubz, PDF, podcast).',
  },
  atelier: {
    src: '/src/assets/images/atelier_teacher_stylus_1796724738681.jpg',
    alt: 'Gros plan sur la main d’un enseignant annotant une coupe botanique au stylet sur un écran tactile mat équipé d’une palette d’outils latérale.',
    figure: 'Fig. 03',
    caption:
      'Le geste retrouve sa précision : stylo, surligneur, captures sélectives et schémas tracés à main levée sans latence ni surcharge visuelle.',
  },
} as const;

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: '2003',
    milestone: 'Uniboard à l’Université de Lausanne',
    detail:
      'Né dans les auditoires de l’UNIL, le moteur initial vise une prise de notes fluide pour les cours magistraux et l’enregistrement simultané de la voix.',
  },
  {
    year: '2010',
    milestone: 'L’aventure francophone Open-Sankoré',
    detail:
      'Le code passe en logiciel libre et irrigue des milliers d’écoles publiques en Europe et en Afrique francophone, mais son interface s’alourdit.',
  },
  {
    year: '2013',
    milestone: 'Naissance d’OpenBoard à Genève',
    detail:
      'Le Service écoles-médias (SEM) du Canton de Genève reprend la base C++/Qt pour recentrer l’outil sur la simplicité : OpenBoard est né.',
  },
  {
    year: '2026',
    milestone: 'Référence libre du TNI multi-écrans',
    detail:
      'Maintenu en open source sous licence GPLv3, OpenBoard 1.7+ tourne indifféremment sur Windows, macOS et Linux sans jamais lier l’école à un fabricant.',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    index: '01',
    title: 'Mode Tableau',
    subtitle: 'La planche vectorielle infinie',
    description:
      'Un espace vierge, quadrillé ou ligné à l’ergonomie immédiate. Chaque trait au stylet est vectorisé : il reste net en projection 4K, déplaçable à l’infini et redimensionnable sans pixelisation.',
    tools: ['Stylo vectoriel', 'Surligneur', 'Pointeur laser', 'Fonds millimétrés'],
  },
  {
    index: '02',
    title: 'Mode Bureau',
    subtitle: 'Annoter n’importe quel logiciel en direct',
    description:
      'D’un clic, la fenêtre d’OpenBoard s’efface pour laisser apparaître une palette flottante au-dessus du système. L’enseignant entoure un passage d’un manuel PDF, surligne un article ou capture une zone vers le tableau.',
    tools: ['Ciseaux de capture', 'Clavier virtuel', 'Annotation sur PDF', 'Navigation système'],
  },
  {
    index: '03',
    title: 'Outils & Applications W3C',
    subtitle: 'Instruments de géométrie et micro-labos',
    description:
      'Règle graduée, équerre magnétique, rapporteur de précision, compas, mais aussi rideau de masquage et loupe. Les applets HTML5/W3C s’intègrent directement dans la page sans connexion Internet requise.',
    tools: ['Règle & Compas', 'Rapporteur 360°', 'Rideau progressif', 'Widgets HTML5'],
  },
  {
    index: '04',
    title: 'Podcast & Archive .ubz',
    subtitle: 'La mémoire ouverte du cours',
    description:
      'Chaque séquence s’enregistre en vidéo MP4 commentée pour les élèves absents, ou s’archive au format .ubz — une simple enveloppe ZIP contenant des pages SVG lisibles hors de tout écosystème propriétaire.',
    tools: ['Export PDF vectoriel', 'Format ouvert .ubz', 'Enregistreur vidéo', 'Partage multi-OS'],
  },
];

export const TECH_SPECS: SpecRow[] = [
  { label: 'Éditeur & Gouvernance', value: 'Canton de Genève (DIP / SEM) & contributeurs' },
  { label: 'Licence logicielle', value: 'GNU GPL v3 (libre et gratuit sans restriction)' },
  { label: 'Portail officiel', value: 'openboard.ch' },
  { label: 'Systèmes supportés', value: 'Windows 10/11 · macOS (Intel & Apple Silicon) · Linux (Ubuntu / Flatpak)' },
  { label: 'Architecture technique', value: 'C++ / Qt · WebEngine embarqué' },
  { label: 'Format de document', value: '.ubz (archive ZIP ouverte avec planches SVG et médias)' },
  { label: 'Compatibilité matérielle', value: 'Tout TNI, vidéoprojecteur interactif, écran tactile ou tablette graphique' },
  { label: 'Modèle économique', value: '0 € par poste · Aucun compte requis · Zéro télémétrie' },
];
