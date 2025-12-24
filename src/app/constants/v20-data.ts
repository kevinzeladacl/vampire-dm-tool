// Vampiro: La Mascarada V20 - Datos del Sistema

export const CLANS = [
  'Assamita',
  'Brujah',
  'Gangrel',
  'Giovanni',
  'Lasombra',
  'Malkavian',
  'Nosferatu',
  'Ravnos',
  'Seguidores de Set',
  'Toreador',
  'Tremere',
  'Tzimisce',
  'Ventrue',
  'Caitiff'
] as const;

export const ATTRIBUTES = {
  physical: [
    { key: 'strength', label: 'Fuerza' },
    { key: 'dexterity', label: 'Destreza' },
    { key: 'stamina', label: 'Resistencia' }
  ],
  social: [
    { key: 'charisma', label: 'Carisma' },
    { key: 'manipulation', label: 'Manipulación' },
    { key: 'appearance', label: 'Apariencia' }
  ],
  mental: [
    { key: 'perception', label: 'Percepción' },
    { key: 'intelligence', label: 'Inteligencia' },
    { key: 'wits', label: 'Astucia' }
  ]
} as const;

export const ALL_ATTRIBUTES = [
  ...ATTRIBUTES.physical,
  ...ATTRIBUTES.social,
  ...ATTRIBUTES.mental
];

export const TALENTS = [
  'Alerta',
  'Atletismo',
  'Callejeo',
  'Consciencia',
  'Empatía',
  'Expresión',
  'Intimidación',
  'Liderazgo',
  'Pelea',
  'Subterfugio'
] as const;

export const SKILLS = [
  'Armas C.C.',
  'Armas de Fuego',
  'Conducir',
  'Etiqueta',
  'Interpretación',
  'Oficio',
  'Seguridad',
  'Sigilo',
  'Supervivencia',
  'Trato con Animales'
] as const;

export const KNOWLEDGES = [
  'Academicismo',
  'Ciencias',
  'Finanzas',
  'Informática',
  'Investigación',
  'Leyes',
  'Lingüística',
  'Medicina',
  'Ocultismo',
  'Política'
] as const;

export const ALL_ABILITIES = {
  talents: TALENTS,
  skills: SKILLS,
  knowledges: KNOWLEDGES
};

export const DISCIPLINES = [
  'Animalismo',
  'Auspex',
  'Celeridad',
  'Dementación',
  'Dominación',
  'Extinción',
  'Fortaleza',
  'Nigromancia',
  'Obtenebración',
  'Ofuscación',
  'Potencia',
  'Presencia',
  'Protean',
  'Quietus',
  'Quimerismo',
  'Serpentis',
  'Taumaturgia',
  'Vicisitud'
] as const;

export const BACKGROUNDS = [
  'Aliados',
  'Contactos',
  'Dominio',
  'Fama',
  'Generación',
  'Manada',
  'Mentor',
  'Recursos',
  'Rebaño',
  'Criados',
  'Estatus'
] as const;

export const ARCHETYPES = [
  'Arquitecto',
  'Autócrata',
  'Bon Vivant',
  'Bravo',
  'Bufón',
  'Camaleón',
  'Capitán',
  'Celebrante',
  'Competidor',
  'Confabulador',
  'Conformista',
  'Crítico',
  'Cuidador',
  'Defensor',
  'Director',
  'Fanático',
  'Galante',
  'Gurú',
  'Idealista',
  'Juez',
  'Libertino',
  'Mártir',
  'Masoquista',
  'Monstruo',
  'Niño',
  'Pedagogo',
  'Penitente',
  'Perfeccionista',
  'Rebelde',
  'Sádico',
  'Soldado',
  'Sobreviviente',
  'Tradicionalista',
  'Visionario'
] as const;

// Combinaciones comunes de tiradas
export const COMMON_ROLLS = [
  { name: 'Iniciativa', attribute: 'dexterity', ability: 'Alerta' },
  { name: 'Ataque Cuerpo a Cuerpo', attribute: 'dexterity', ability: 'Pelea' },
  { name: 'Ataque Arma C.C.', attribute: 'dexterity', ability: 'Armas C.C.' },
  { name: 'Disparo', attribute: 'dexterity', ability: 'Armas de Fuego' },
  { name: 'Esquivar', attribute: 'dexterity', ability: 'Atletismo' },
  { name: 'Absorber Daño', attribute: 'stamina', ability: null },
  { name: 'Percepción', attribute: 'perception', ability: 'Alerta' },
  { name: 'Investigar', attribute: 'perception', ability: 'Investigación' },
  { name: 'Intimidar', attribute: 'strength', ability: 'Intimidación' },
  { name: 'Seducir', attribute: 'charisma', ability: 'Subterfugio' },
  { name: 'Persuadir', attribute: 'charisma', ability: 'Liderazgo' },
  { name: 'Mentir', attribute: 'manipulation', ability: 'Subterfugio' },
  { name: 'Hackear', attribute: 'intelligence', ability: 'Informática' },
  { name: 'Ocultismo', attribute: 'intelligence', ability: 'Ocultismo' },
  { name: 'Sigilo', attribute: 'dexterity', ability: 'Sigilo' },
  { name: 'Conducir', attribute: 'dexterity', ability: 'Conducir' }
] as const;

export type ClanType = typeof CLANS[number];
export type TalentType = typeof TALENTS[number];
export type SkillType = typeof SKILLS[number];
export type KnowledgeType = typeof KNOWLEDGES[number];
export type DisciplineType = typeof DISCIPLINES[number];
export type BackgroundType = typeof BACKGROUNDS[number];
export type ArchetypeType = typeof ARCHETYPES[number];
