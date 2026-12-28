import type {
  CharacterFilter,
  CharacterProfile,
  ContractState,
  ExpressionKey,
  FloorId,
  VillaRoom,
} from '../types';

export const R2_IMAGE_BASE = 'https://pub-629384913ea14407b909cda63624f273.r2.dev/FG';

export const EXPRESSION_ORDER: ExpressionKey[] = ['default', 'smile', 'excited'];

export const STORAGE_KEY_CONTRACT = 'dajeong_villa_contract_v1';

export function buildCharacterImageUrl(
  character: Pick<CharacterProfile, 'code' | 'gender'>,
  expressionCode: number
): string {
  // Rule from world setting: male characters only use everyday expression codes 1~8.
  const safeCode =
    character.gender === 'male' && expressionCode > 8 ? 6 : expressionCode;
  return `${R2_IMAGE_BASE}/${character.code}${safeCode}.jpg`;
}

export function getNextExpression(current: ExpressionKey): ExpressionKey {
  const idx = EXPRESSION_ORDER.indexOf(current);
  return EXPRESSION_ORDER[(idx + 1) % EXPRESSION_ORDER.length];
}

export function getExpressionUrl(
  character: CharacterProfile,
  expressionKey: ExpressionKey
): string {
  const meta = character.expressions[expressionKey];
  return buildCharacterImageUrl(character, meta.code);
}

export function filterCharacters(
  characters: CharacterProfile[],
  filter: CharacterFilter
): CharacterProfile[] {
  switch (filter) {
    case 'female':
      return characters.filter((c) => c.gender === 'female');
    case 'male':
      return characters.filter((c) => c.gender === 'male');
    case '2f':
      return characters.filter((c) => c.floor === '2f');
    case '3f':
      return characters.filter((c) => c.floor === '3f');
    case 'all':
    default:
      return characters;
  }
}

export function getRoomsByFloor(rooms: VillaRoom[], floor: FloorId): VillaRoom[] {
  return rooms.filter((r) => r.floor === floor);
}

export function getResidentsForRoom(
  room: VillaRoom,
  characters: CharacterProfile[]
): CharacterProfile[] {
  return room.residentIds
    .map((id) => characters.find((c) => c.id === id))
    .filter((c): c is CharacterProfile => Boolean(c));
}

export function sanitizeResidentName(raw: string): string {
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 20) : '{user}';
}

export function formatKoreanDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '2026년 12월 27일';
  }
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return `${y}년 ${m}월 ${d}일`;
}

export function createDefaultContract(): ContractState {
  return {
    signed: false,
    residentName: '{user}',
    signedAt: null,
    selectedUnit: '201호',
  };
}

export function parseStoredContract(raw: string | null): ContractState {
  if (!raw) return createDefaultContract();
  try {
    const parsed = JSON.parse(raw) as Partial<ContractState>;
    const unit = parsed.selectedUnit === '관리실' ? '관리실' : '201호';
    return {
      signed: Boolean(parsed.signed),
      residentName: sanitizeResidentName(
        typeof parsed.residentName === 'string' ? parsed.residentName : '{user}'
      ),
      signedAt: typeof parsed.signedAt === 'string' ? parsed.signedAt : null,
      selectedUnit: unit,
    };
  } catch {
    return createDefaultContract();
  }
}

export function toggleSecretId(revealedIds: string[], targetId: string): string[] {
  if (revealedIds.includes(targetId)) {
    return revealedIds.filter((id) => id !== targetId);
  }
  return [...revealedIds, targetId];
}

export function groupSecretsByRoom<T extends { roomId: string }>(
  secrets: T[]
): { roomId: string; items: T[] }[] {
  const map = new Map<string, T[]>();
  for (const s of secrets) {
    const arr = map.get(s.roomId) ?? [];
    arr.push(s);
    map.set(s.roomId, arr);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([roomId, items]) => ({ roomId, items }));
}

export function countRevealedSecrets(
  revealedIds: string[],
  validIds: string[]
): number {
  const validSet = new Set(validIds);
  return new Set(revealedIds.filter((id) => validSet.has(id))).size;
}
