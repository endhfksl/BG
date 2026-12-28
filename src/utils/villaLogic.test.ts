import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCharacterImageUrl,
  countRevealedSecrets,
  filterCharacters,
  getNextExpression,
  getResidentsForRoom,
  groupSecretsByRoom,
  parseStoredContract,
  sanitizeResidentName,
  toggleSecretId,
} from './villaLogic';
import { CHARACTERS, RESIDENT_SECRETS, VILLA_ROOMS } from '../data/villaData';

test('buildCharacterImageUrl enforces everyday codes (<=8) for male residents', () => {
  const seoyeon = CHARACTERS.find((c) => c.code === 'A');
  const dohyun = CHARACTERS.find((c) => c.code === 'K');
  assert.ok(seoyeon && dohyun);

  assert.equal(
    buildCharacterImageUrl(seoyeon, 9),
    'https://pub-629384913ea14407b909cda63624f273.r2.dev/FG/A9.jpg'
  );
  // Male requesting code > 8 safely falls back to code 6 (설렘·부끄)
  assert.equal(
    buildCharacterImageUrl(dohyun, 9),
    'https://pub-629384913ea14407b909cda63624f273.r2.dev/FG/K6.jpg'
  );
  assert.equal(
    buildCharacterImageUrl(dohyun, 2),
    'https://pub-629384913ea14407b909cda63624f273.r2.dev/FG/K2.jpg'
  );
});

test('getNextExpression cycles default -> smile -> excited -> default', () => {
  assert.equal(getNextExpression('default'), 'smile');
  assert.equal(getNextExpression('smile'), 'excited');
  assert.equal(getNextExpression('excited'), 'default');
});

test('filterCharacters returns accurate counts across filters', () => {
  assert.equal(filterCharacters(CHARACTERS, 'all').length, 12);
  assert.equal(filterCharacters(CHARACTERS, 'female').length, 7);
  assert.equal(filterCharacters(CHARACTERS, 'male').length, 5);
  assert.equal(filterCharacters(CHARACTERS, '2f').length, 6);
  assert.equal(filterCharacters(CHARACTERS, '3f').length, 6);
});

test('getResidentsForRoom maps rooms to resident profiles accurately', () => {
  const room202 = VILLA_ROOMS.find((r) => r.id === '202');
  const room201 = VILLA_ROOMS.find((r) => r.id === '201');
  assert.ok(room202 && room201);

  const r202 = getResidentsForRoom(room202, CHARACTERS);
  assert.deepEqual(
    r202.map((c) => c.name),
    ['이서연', '김도현']
  );
  assert.equal(getResidentsForRoom(room201, CHARACTERS).length, 0);
});

test('sanitizeResidentName and parseStoredContract keep safe defaults', () => {
  assert.equal(sanitizeResidentName(''), '{user}');
  assert.equal(sanitizeResidentName('  민수  '), '민수');

  const broken = parseStoredContract('{invalid');
  assert.equal(broken.signed, false);
  assert.equal(broken.residentName, '{user}');
  assert.equal(broken.selectedUnit, '201호');

  const valid = parseStoredContract(
    JSON.stringify({
      signed: true,
      residentName: '지훈',
      signedAt: '2026-12-27T10:00:00.000Z',
      selectedUnit: '관리실',
    })
  );
  assert.equal(valid.signed, true);
  assert.equal(valid.residentName, '지훈');
  assert.equal(valid.selectedUnit, '관리실');
});

test('toggleSecretId, groupSecretsByRoom, and countRevealedSecrets work accurately', () => {
  const first = toggleSecretId([], 'seoyeon');
  assert.deepEqual(first, ['seoyeon']);
  const second = toggleSecretId(first, 'cerise');
  assert.deepEqual(second, ['seoyeon', 'cerise']);
  assert.deepEqual(toggleSecretId(second, 'seoyeon'), ['cerise']);

  const grouped = groupSecretsByRoom(RESIDENT_SECRETS);
  assert.deepEqual(
    grouped.map((g) => g.roomId),
    ['202', '203', '204', '301', '302', '303', '304']
  );
  assert.equal(RESIDENT_SECRETS.length, 12);

  const validIds = RESIDENT_SECRETS.map((s) => s.characterId);
  assert.equal(countRevealedSecrets(['seoyeon', 'cerise', 'unknown'], validIds), 2);
});
