import { useState } from 'react';
import {
  ArrowRight,
  Lock,
  LockOpen,
  Eye,
  EyeOff,
  ZoomIn,
} from 'lucide-react';
import type {
  CharacterProfile,
  LightboxItem,
  ResidentSecret,
  VillaRoom,
} from '../types';
import {
  CUCKOO_SERVICE_OVERVIEW,
  CUCKOO_STEPS,
} from '../data/villaData';
import {
  countRevealedSecrets,
  getExpressionUrl,
  groupSecretsByRoom,
  toggleSecretId,
} from '../utils/villaLogic';
import NarratorBubble from './NarratorBubble';

interface CuckooTabProps {
  characters: CharacterProfile[];
  rooms: VillaRoom[];
  secrets: ResidentSecret[];
  onSelectCharacter: (charId: string) => void;
  onJumpToRoom: (roomId: string) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

type FloorFilter = 'all' | '2f' | '3f';

export default function CuckooTab({
  characters,
  rooms,
  secrets,
  onSelectCharacter,
  onJumpToRoom,
  onOpenLightbox,
}: CuckooTabProps) {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [floorFilter, setFloorFilter] = useState<FloorFilter>('all');

  const validIds = secrets.map((s) => s.characterId);
  const revealedCount = countRevealedSecrets(revealedIds, validIds);
  const allRevealed = revealedCount === validIds.length && validIds.length > 0;

  const groupedAll = groupSecretsByRoom(secrets);
  const groupedVisible = groupedAll.filter(({ roomId }) => {
    if (floorFilter === 'all') return true;
    if (floorFilter === '2f') return roomId.startsWith('2');
    return roomId.startsWith('3');
  });

  const handleToggle = (characterId: string) => {
    setRevealedIds((prev) => toggleSecretId(prev, characterId));
  };

  const handleRevealAll = () => {
    setRevealedIds(validIds);
  };

  const handleCloseAll = () => {
    setRevealedIds([]);
  };

  return (
    <div className="space-y-14 pb-16 text-[#F5EFEA]">
      {/* Intro Section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#A4969B]">
            관리실 비공개 안내 · 다정 빌라 특별 규정
          </p>
          <h1 className="font-serif-kr text-3xl font-bold tracking-tight text-[#FAF5F2] sm:text-4xl">
            {CUCKOO_SERVICE_OVERVIEW.headline}
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-[#C9BEB9]">
            {CUCKOO_SERVICE_OVERVIEW.subheadline}. 서로의 경계와 비밀을 지키며
            이루어지는 다정 빌라만의 운영 방식과, 각 호실 거주민들이 말하지 못한
            속사정을 한곳에 모았습니다.
          </p>
        </div>

        <NarratorBubble
          speaker="관리실 안내인"
          mood="소곤소곤"
          variant="dark"
          text={CUCKOO_SERVICE_OVERVIEW.narratorIntro}
        />

        {/* 4-column Service Principles Strip */}
        <div className="grid gap-6 border-y border-[#2A2226] py-7 sm:grid-cols-2 lg:grid-cols-4">
          {CUCKOO_SERVICE_OVERVIEW.principles.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-[#9D9095]">{item.label}</p>
              <p className="font-serif-kr text-lg font-bold text-[#FAF5F2]">
                {item.value}
              </p>
              <p className="text-xs text-[#B8ACAF]">{item.note}</p>
            </div>
          ))}
        </div>

        {/* 4-step Flow */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUCKOO_STEPS.map((step) => (
            <div
              key={step.number}
              className="space-y-2 rounded-2xl border border-[#2B2327] bg-[#141012] p-5"
            >
              <p className="font-display-num text-base font-semibold text-[#F07380] tabular-nums">
                {step.number}.
              </p>
              <h2 className="font-serif-kr text-base font-bold text-[#FAF5F2]">
                {step.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#BFB4B0]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hidden Secrets by Room */}
      <section className="space-y-8">
        <div className="flex flex-col gap-4 border-b border-[#2A2226] pb-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-serif-kr text-2xl font-bold tracking-tight text-[#FAF5F2] sm:text-3xl">
              호실 거주민별 숨겨진 비밀
            </h2>
            <p className="text-sm text-[#B8ACB0] tabular-nums">
              봉인된 카드를 클릭하면 각 거주민의 속사정이 열립니다 · 열어본 비밀{' '}
              <strong className="font-semibold text-[#F07380]">
                {revealedCount} / {validIds.length}
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="층별 비밀 보기"
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#1A1518] p-1 border border-[#2B2327]"
            >
              {(
                [
                  { id: 'all', label: '전체' },
                  { id: '2f', label: '2층' },
                  { id: '3f', label: '3층' },
                ] as const
              ).map((tab) => {
                const active = floorFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFloorFilter(tab.id)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F07380] ${
                      active
                        ? 'bg-[#2E252A] text-[#FAF5F2]'
                        : 'text-[#9F9297] hover:text-[#FAF5F2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={allRevealed ? handleCloseAll : handleRevealAll}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#382E33] bg-[#161214] px-3.5 py-1.5 text-xs font-semibold text-[#EAE1DC] transition-colors hover:border-[#F07380] hover:text-[#F07380] focus-visible:outline-2 focus-visible:outline-[#F07380]"
            >
              {allRevealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>전체 닫기</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>전체 열기</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Grouped Room Sections */}
        <div className="space-y-9">
          {groupedVisible.map(({ roomId, items }) => {
            const room = rooms.find((r) => r.id === roomId);
            return (
              <div key={roomId} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <h3 className="font-serif-kr text-xl font-bold text-[#FAF5F2] tabular-nums">
                      {roomId}호
                    </h3>
                    {room && (
                      <span className="text-xs text-[#9E9196]">
                        {room.subLabel} · {room.moveInInfo}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToRoom(roomId)}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#F07380] transition-colors hover:text-[#FF95A0]"
                  >
                    <span>도면에서 보기</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {items.map((secret) => {
                    const char = characters.find((c) => c.id === secret.characterId);
                    if (!char) return null;

                    const isOpen = revealedIds.includes(char.id);
                    const imgUrl = getExpressionUrl(char, 'default');

                    return (
                      <article
                        key={char.id}
                        className={`flex flex-col rounded-2xl border bg-[#141012] p-5 transition-all duration-200 ${
                          isOpen
                            ? 'border-[#6B3A43] shadow-[0_14px_34px_-18px_rgba(240,115,128,0.28)]'
                            : 'border-[#2B2327] shadow-[0_10px_28px_-18px_rgba(0,0,0,0.6)]'
                        }`}
                      >
                        {/* Resident Header */}
                        <div className="flex items-center gap-3.5 pb-4">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                kind: 'character',
                                title: `${char.name} (${char.room})`,
                                subtitle: `${char.age}세 · ${char.role} · 평상시`,
                                imageUrl: imgUrl,
                                characterId: char.id,
                                expressionKey: 'default',
                                caption: char.expressions.default.caption,
                              })
                            }
                            aria-label={`${char.name} 사진 확대 보기`}
                            className="group relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#241E21]"
                          >
                            <img
                              src={imgUrl}
                              alt={char.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                              <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-serif-kr text-base font-bold text-[#FAF5F2]">
                                {char.name}
                              </h4>
                              <span className="text-[11px] text-[#9A8C91]">
                                {char.gender === 'female' ? '여성' : '남성'}
                              </span>
                            </div>
                            <p className="truncate text-xs text-[#B3A7AA] tabular-nums">
                              {char.age}세 · {char.role} · {char.mbti}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectCharacter(char.id)}
                            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#B5A7AC] transition-colors hover:bg-[#231D20] hover:text-[#F07380]"
                          >
                            <span>인물</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Interactive Secret Envelope Area */}
                        <div className="flex flex-1 flex-col">
                          {!isOpen ? (
                            <button
                              type="button"
                              aria-expanded={false}
                              data-testid={`secret-toggle-${char.id}`}
                              onClick={() => handleToggle(char.id)}
                              className="group flex flex-1 flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#47383E] bg-[#191417] px-5 py-6 text-center transition-all hover:border-[#F07380] hover:bg-[#22161A] focus-visible:outline-2 focus-visible:outline-[#F07380]"
                            >
                              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4D2E35] bg-[#24161A] text-[#F07380] transition-transform duration-200 group-hover:scale-105">
                                <Lock className="h-4 w-4" />
                              </span>
                              <p className="text-xs leading-relaxed text-[#C0B4B8]">
                                “{secret.hint}”
                              </p>
                              <span className="mt-0.5 text-xs font-semibold text-[#F07380]">
                                클릭하여 숨겨진 비밀 열기
                              </span>
                            </button>
                          ) : (
                            <div
                              data-testid={`secret-content-${char.id}`}
                              className="animate-bubble-enter flex flex-1 flex-col justify-between gap-4 rounded-xl border border-[#522D35] bg-[#1F1417] p-4"
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F58591]">
                                    <LockOpen className="h-3.5 w-3.5" />
                                    <span>{secret.secretTitle}</span>
                                  </span>
                                  <button
                                    type="button"
                                    aria-expanded={true}
                                    data-testid={`secret-toggle-${char.id}`}
                                    onClick={() => handleToggle(char.id)}
                                    className="whitespace-nowrap text-[11px] font-medium text-[#A89A9F] transition-colors hover:text-[#FAF5F2]"
                                  >
                                    닫기
                                  </button>
                                </div>

                                <p className="text-[13.5px] leading-relaxed text-[#EFE6E2]">
                                  {secret.secretDetail}
                                </p>
                              </div>

                              <div className="border-t border-[#40262C] pt-2.5 text-xs text-[#CFAAB0]">
                                <span className="font-semibold text-[#F58591]">
                                  민원 성향
                                </span>
                                <span className="mx-1.5 text-[#7D525B]">·</span>
                                <span>{secret.cuckooTendency}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
