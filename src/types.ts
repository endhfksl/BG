export type TabId = 'intro' | 'characters' | 'floorplan' | 'cuckoo';

export type Gender = 'female' | 'male';

export type ExpressionKey = 'default' | 'smile' | 'excited';

export type FloorId = 'rooftop' | '3f' | '2f' | '1f';

export type CharacterFilter = 'all' | 'female' | 'male' | '2f' | '3f';

export interface ExpressionMeta {
  key: ExpressionKey;
  label: string;
  code: number;
  caption: string;
}

export interface CharacterProfile {
  id: string;
  code: string;
  name: string;
  gender: Gender;
  room: string;
  floor: '2f' | '3f';
  age: number;
  role: string;
  moveIn: string;
  mbti: string;
  enneagram: string;
  appearance: string;
  outfit: string;
  personality: string;
  speechStyle: string;
  background: string;
  relationNote: string;
  charmPoint: string;
  narratorBubble: string;
  expressions: Record<ExpressionKey, ExpressionMeta>;
}

export interface VillaRoom {
  id: string;
  floor: FloorId;
  label: string;
  subLabel: string;
  type: 'residential' | 'vacant' | 'common' | 'office';
  areaHint: string;
  moveInInfo: string;
  residentIds: string[];
  description: string;
  narratorBubble: string;
  gridAreaClass?: string;
}

export interface NarratorLine {
  id: string;
  speaker: string;
  title: string;
  text: string;
  mood: string;
}

export interface ContractState {
  signed: boolean;
  residentName: string;
  signedAt: string | null;
  selectedUnit: '201호' | '관리실';
}

export interface LightboxItem {
  kind: 'character' | 'photo';
  title: string;
  subtitle: string;
  imageUrl: string;
  characterId?: string;
  expressionKey?: ExpressionKey;
  caption?: string;
}

export interface ResidentSecret {
  characterId: string;
  roomId: string;
  hint: string;
  secretTitle: string;
  secretDetail: string;
  cuckooTendency: string;
}

export interface CuckooStep {
  number: string;
  title: string;
  description: string;
}
