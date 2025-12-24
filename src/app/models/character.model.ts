export interface Character {
  id?: number;
  name: string;
  player: string;
  chronicle: string;
  clan: string;
  generation: number;
  concept: string;
  nature: string;
  demeanor: string;

  // Atributos Físicos
  strength: number;
  dexterity: number;
  stamina: number;

  // Atributos Sociales
  charisma: number;
  manipulation: number;
  appearance: number;

  // Atributos Mentales
  perception: number;
  intelligence: number;
  wits: number;

  // Virtudes
  conscience: number;
  selfcontrol: number;
  courage: number;

  // Otros
  humanity: number;
  willpower: number;
  blood_pool: number;
  experience_total: number;
  experience_spent: number;
  notes: string;

  created_at?: string;
  updated_at?: string;
}

export interface Ability {
  id?: number;
  character_id?: number;
  name: string;
  category: 'talent' | 'skill' | 'knowledge';
  value: number;
  specialty?: string;
}

export interface Discipline {
  id?: number;
  character_id?: number;
  name: string;
  value: number;
}

export interface Background {
  id?: number;
  character_id?: number;
  name: string;
  value: number;
  details?: string;
}

export interface MeritFlaw {
  id?: number;
  character_id?: number;
  name: string;
  type: 'merit' | 'flaw';
  cost: number;
  description?: string;
}

export interface FullCharacter extends Character {
  abilities: Ability[];
  disciplines: Discipline[];
  backgrounds: Background[];
  meritsFlaws: MeritFlaw[];
}

export function createEmptyCharacter(): Character {
  return {
    name: '',
    player: '',
    chronicle: '',
    clan: 'Caitiff',
    generation: 13,
    concept: '',
    nature: '',
    demeanor: '',
    strength: 1,
    dexterity: 1,
    stamina: 1,
    charisma: 1,
    manipulation: 1,
    appearance: 1,
    perception: 1,
    intelligence: 1,
    wits: 1,
    conscience: 1,
    selfcontrol: 1,
    courage: 1,
    humanity: 7,
    willpower: 1,
    blood_pool: 10,
    experience_total: 0,
    experience_spent: 0,
    notes: ''
  };
}

export type AttributeKey =
  | 'strength' | 'dexterity' | 'stamina'
  | 'charisma' | 'manipulation' | 'appearance'
  | 'perception' | 'intelligence' | 'wits';

export interface DicePoolSelection {
  attribute: AttributeKey;
  abilityName: string;
  attributeValue: number;
  abilityValue: number;
  totalPool: number;
}
