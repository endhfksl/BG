import { useState } from 'react';
import { ZoomIn, ArrowRight } from 'lucide-react';
import type {
  CharacterFilter,
  CharacterProfile,
  ExpressionKey,
  LightboxItem,
} from '../types';
import {
  EXPRESSION_ORDER,
  filterCharacters,
  getExpressionUrl,
  getNextExpression,
} from '../utils/villaLogic';
import NarratorBubble from './NarratorBubble';

interface CharactersTabProps {
  characters: CharacterProfile[];
  highlightedId: string | null;
  onClearHighlight: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onJumpToRoom: (roomId: string) => void;
}

const FILTER_OPTIONS: { id: CharacterFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'female', label: '여성' },
  { id: 'male', label: '남성' },
  { id: '2f', label: '2층' },
  { id: '3f', label: '3층' },
];

export default function CharactersTab({
  characters,
  highlightedId,
  onClearHighlight,
  onOpenLightbox,
  onJumpToRoom,
}: CharactersTabProps) {
  const [filter, setFilter] = useState<CharacterFilter>('all');
  const [expressionMap, setExpressionMap] = useState<Record<string, ExpressionKey>>(
    {}
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visible = filterCharacters(characters, filter);

  const getActiveExpr = (charId: string): ExpressionKey =>
    expressionMap[charId] || 'default';

  const setCharExpr = (charId: string, expr: ExpressionKey) => {
    setExpressionMap((prev) => ({ ...prev, [charId]: expr }));
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Intro Narrator Header */}
      <div className="space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <h1 className="font-serif-kr text-3xl font-bold tracking-tight text-[#221E20] sm:text-4xl">
              다정 빌라 입주민 소개
            </h1>
            <p className="mt-2 text-sm text-[#665D61]">
              각 인물의 표정 버튼을 눌러 평상시 · 웃음 · 흥분(설렘) 모습을 미리
              확인하고, 이미지를 클릭하면 크게 볼 수 있습니다.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="입주민 필터"
            className="inline-flex shrink-0 flex-nowrap items-center gap-1 self-start overflow-x-auto rounded-xl bg-[#F2ECE7] p-1 md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(opt.id);
                    onClearHighlight();
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                    active
                      ? 'bg-white text-[#221E20] shadow-xs'
                      : 'text-[#6A6064] hover:text-[#221E20]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <NarratorBubble
          speaker="동네 안내인"
          mood="입주민 가이드"
          text="다정 빌라에는 총 12명의 이웃들이 살고 있어요. 각자 다른 속도와 사연을 품은 분들이니, 아래 표정 미리보기(평상시 → 웃음 → 흥분·설렘)를 눌러가며 천천히 눈인사를 건네 보세요."
        />
      </div>

      {/* Character Cards Grid */}
      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((char) => {
          const exprKey = getActiveExpr(char.id);
          const exprMeta = char.expressions[exprKey];
          const imageUrl = getExpressionUrl(char, exprKey);
          const imgKey = `${char.id}-${exprKey}`;
          const isHighlighted = highlightedId === char.id;
          const roomNum = char.room.replace('호', '');

          return (
            <article
              key={char.id}
              id={`char-${char.id}`}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                isHighlighted
                  ? 'border-[#D94F5E] shadow-[0_12px_36px_-18px_rgba(217,79,94,0.45)]'
                  : 'border-[#E8E1DC] shadow-[0_6px_22px_-16px_rgba(40,28,32,0.18)]'
              }`}
            >
              {/* Portrait Clickable to Lightbox */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EEEA]">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      kind: 'character',
                      title: `${char.name} (${char.room})`,
                      subtitle: `${char.age}세 · ${char.role} · ${exprMeta.label}`,
                      imageUrl,
                      characterId: char.id,
                      expressionKey: exprKey,
                      caption: exprMeta.caption,
                    })
                  }
                  aria-label={`${char.name} ${exprMeta.label} 이미지 확대 보기`}
                  className="group block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D94F5E]"
                >
                  {!brokenImages[imgKey] ? (
                    <img
                      src={imageUrl}
                      alt={`${char.name} ${exprMeta.label} 표정`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [imgKey]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7ECEB] to-[#EDE5DF] p-6 text-center">
                      <span className="font-serif-kr text-2xl font-bold text-[#7A6A6E]">
                        {char.name}
                      </span>
                      <span className="mt-1 text-xs text-[#9A8A8E]">
                        {exprMeta.label} 이미지 준비 중
                      </span>
                    </div>
                  )}

                  {/* Subtle zoom cue bottom-right on hover */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-black/15 to-transparent px-4 pb-3 pt-10 text-white">
                    <span className="text-xs font-medium text-white/95">
                      {exprMeta.label} · {exprMeta.caption}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/35">
                      <ZoomIn className="h-3.5 w-3.5 text-white" />
                    </span>
                  </div>
                </button>
              </div>

              {/* Expression Preview Switcher (평상시 > 웃음 > 흥분/설렘) */}
              <div className="flex items-center justify-between gap-2 border-b border-[#EFE8E3] bg-[#FCF9F6] px-4 py-2.5">
                <div
                  className="inline-flex items-center gap-1"
                  role="group"
                  aria-label={`${char.name} 표정 선택`}
                >
                  {EXPRESSION_ORDER.map((k, idx) => {
                    const meta = char.expressions[k];
                    const active = exprKey === k;
                    return (
                      <div key={k} className="inline-flex items-center">
                        <button
                          type="button"
                          onClick={() => setCharExpr(char.id, k)}
                          className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                            active
                              ? 'bg-[#D94F5E] text-white'
                              : 'text-[#6A5F63] hover:bg-[#EFE6E1] hover:text-[#221E20]'
                          }`}
                        >
                          {meta.label}
                        </button>
                        {idx < EXPRESSION_ORDER.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="mx-0.5 text-[11px] text-[#C6B8B1]"
                          >
                            ›
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setCharExpr(char.id, getNextExpression(exprKey))}
                  aria-label={`${char.name} 다음 표정으로 전환`}
                  className="whitespace-nowrap text-[11px] font-medium text-[#8C7B80] transition-colors hover:text-[#D94F5E]"
                >
                  다음 표정
                </button>
              </div>

              {/* Content Body */}
              <div className="flex flex-1 flex-col gap-4 p-5">
                {/* Identity Header (Zero-Pill Metadata) */}
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif-kr text-xl font-bold text-[#221E20]">
                      {char.name}
                    </h2>
                    <button
                      type="button"
                      onClick={() => onJumpToRoom(roomNum)}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#D94F5E] transition-colors hover:text-[#B53745]"
                    >
                      <span>{char.room}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="text-xs text-[#7D7175] tabular-nums">
                    {char.age}세 · {char.role} · {char.mbti} · {char.enneagram}
                  </p>
                </div>

                {/* Personality & Background */}
                <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#4C4347]">
                  <div>
                    <span className="font-semibold text-[#2B2427]">성격</span>
                    <span className="mx-1.5 text-[#C9BBB5]">·</span>
                    <span>{char.personality}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#2B2427]">말투</span>
                    <span className="mx-1.5 text-[#C9BBB5]">·</span>
                    <span>{char.speechStyle}</span>
                  </div>
                  <p className="pt-0.5 text-[#594F53]">{char.background}</p>
                </div>

                {/* Subtle Details */}
                <div className="mt-auto space-y-3 pt-2">
                  <div className="border-t border-[#EFE8E3] pt-3 text-xs leading-relaxed text-[#72666A]">
                    <span className="font-semibold text-[#473E42]">관계</span>
                    <span className="mx-1.5 text-[#C9BBB5]">·</span>
                    <span>{char.relationNote}</span>
                  </div>

                  {/* Third-person mini speech bubble */}
                  <NarratorBubble
                    speaker="안내인"
                    text={char.narratorBubble}
                    compact
                    tailPosition="top"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
