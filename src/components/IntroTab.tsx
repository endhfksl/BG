import { useState } from 'react';
import { ArrowRight, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ContractState, LightboxItem, TabId } from '../types';
import {
  INTRO_NARRATOR_LINES,
  VILLA_AMENITIES,
  VILLA_HIGHLIGHTS,
  VILLA_IMAGES,
} from '../data/villaData';
import NarratorBubble from './NarratorBubble';

interface IntroTabProps {
  contract: ContractState;
  onNavigateTab: (tab: TabId) => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onOpenContract: () => void;
}

export default function IntroTab({
  contract,
  onNavigateTab,
  onOpenLightbox,
  onOpenContract,
}: IntroTabProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const currentLine = INTRO_NARRATOR_LINES[stepIdx];

  const handleOpenPhoto = (src: string, title: string, caption: string) => {
    onOpenLightbox({
      kind: 'photo',
      title,
      subtitle: '서울 은평구 다정 빌라',
      imageUrl: src,
      caption,
    });
  };

  return (
    <div className="space-y-16 pb-16 sm:space-y-20">
      {/* Split Hero */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4">
          <div className="space-y-5">
            <p className="text-xs font-medium text-[#8C7B80]">
              서울 은평구 신축 공동주택 · {contract.residentName}님 환영합니다
            </p>
            <h1 className="font-serif-kr text-4xl font-bold leading-[1.24] tracking-tight text-[#221E20] text-balance sm:text-[2.8rem]">
              햇살과 이웃의 온기가
              <br />
              머무는, 다정 빌라
            </h1>
            <p className="max-w-xl text-[15px] leading-relaxed text-[#5C5357]">
              작년 막 완공된 아담한 3층 신축 빌라예요. 1층 관리실 작은 창문 너머로
              오가는 발걸음과 소소한 인사가 모여, 평범한 하루가 조금씩 설레는
              이야기로 번져가는 곳입니다.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('characters')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#D94F5E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C03F4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F5E]"
              >
                <span>입주민 만나보기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('floorplan')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#DDD3CC] bg-white px-5 py-2.5 text-sm font-semibold text-[#3B3336] transition-colors hover:border-[#D94F5E]/50 hover:text-[#D94F5E] focus-visible:outline-2 focus-visible:outline-[#D94F5E]"
              >
                <span>다정빌라 도면도 보기</span>
              </button>
            </div>
          </div>

          {/* Interactive 3rd-person Narrator Bubble inside Hero */}
          <div className="space-y-3 pt-2">
            <NarratorBubble
              key={currentLine.id}
              speaker={currentLine.speaker}
              mood={`${stepIdx + 1} / ${INTRO_NARRATOR_LINES.length} · ${currentLine.mood}`}
              text={currentLine.text}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pl-11">
              <div className="flex items-center gap-1.5">
                {INTRO_NARRATOR_LINES.map((line, i) => (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => setStepIdx(i)}
                    aria-label={`${i + 1}번째 안내 이야기: ${line.title}`}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                      i === stepIdx
                        ? 'bg-[#FDF0F1] text-[#C03F4D]'
                        : 'text-[#84787C] hover:bg-[#F3ECE8] hover:text-[#221E20]'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setStepIdx(
                      (prev) =>
                        (prev - 1 + INTRO_NARRATOR_LINES.length) %
                        INTRO_NARRATOR_LINES.length
                    )
                  }
                  aria-label="이전 안내 보기"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DCD5] bg-white text-[#5C5357] transition-colors hover:border-[#D94F5E] hover:text-[#D94F5E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setStepIdx((prev) => (prev + 1) % INTRO_NARRATOR_LINES.length)
                  }
                  aria-label="다음 안내 보기"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5DCD5] bg-white px-2.5 text-xs font-semibold text-[#3B3336] transition-colors hover:border-[#D94F5E] hover:text-[#D94F5E]"
                >
                  <span>다음</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Photo */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() =>
              handleOpenPhoto(
                VILLA_IMAGES.exterior,
                '다정 빌라 전경',
                '서울 은평구 골목에 자리한 작년 완공 신축 3층 빌라. 1층 현관 옆에는 아담한 관리실 창문이 있습니다.'
              )
            }
            className="group relative block h-full min-h-[300px] w-full overflow-hidden rounded-2xl border border-[#E8E1DC] bg-[#F2ECE7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F5E]"
            aria-label="다정 빌라 외관 사진 확대 보기"
          >
            <img
              src={VILLA_IMAGES.exterior}
              alt="햇살이 비추는 서울 은평구 3층 신축 다정 빌라 외관"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent px-5 pb-4 pt-12 text-white">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif-kr text-base font-bold">
                    다정 빌라 외관
                  </p>
                  <p className="text-xs text-white/85">
                    클릭하여 크게 보기 · 서울 은평구 신축 3층
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
                  <ZoomIn className="h-4 w-4 text-white" />
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 4-column Highlights Row */}
      <section className="grid gap-6 border-y border-[#E8E1DC] py-8 sm:grid-cols-2 lg:grid-cols-4">
        {VILLA_HIGHLIGHTS.map((item) => (
          <div key={item.label} className="space-y-1">
            <p className="text-xs font-medium text-[#8C7B80]">{item.label}</p>
            <p className="font-serif-kr text-lg font-bold text-[#221E20] tabular-nums">
              {item.value}
            </p>
            <p className="text-xs text-[#665D61]">{item.note}</p>
          </div>
        ))}
      </section>

      {/* Story & Rooftop Split */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() =>
              handleOpenPhoto(
                VILLA_IMAGES.rooftop,
                '옥상 공용 테라스',
                '알전구와 은은한 바람이 어우러지는 다정 빌라 옥상. 해 질 녘 은평구 풍경과 함께 여유를 즐길 수 있습니다.'
              )
            }
            className="group relative block h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-[#E8E1DC] bg-[#F2ECE7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F5E]"
            aria-label="다정 빌라 옥상 테라스 사진 확대 보기"
          >
            <img
              src={VILLA_IMAGES.rooftop}
              alt="알전구가 켜진 노을빛 다정 빌라 옥상 테라스"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-5 pb-4 pt-10 text-white">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-serif-kr text-base font-bold">
                    옥상 공용 테라스
                  </p>
                  <p className="text-xs text-white/85">클릭하여 크게 보기</p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
                  <ZoomIn className="h-4 w-4 text-white" />
                </span>
              </div>
            </div>
          </button>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div className="space-y-3">
            <h2 className="font-serif-kr text-2xl font-bold tracking-tight text-[#221E20] sm:text-3xl">
              공간 곳곳에 스며든 생활의 온도
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#5C5357]">
              거창한 시설은 없어도 마주치면 반가운 소소한 공용 공간들이 다정 빌라를
              특별하게 만들어요.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {VILLA_AMENITIES.map((amenity, idx) => (
              <div
                key={amenity.title}
                className="space-y-1.5 border-t border-[#ECE4DF] pt-4"
              >
                <h3 className="font-serif-kr text-base font-bold text-[#221E20]">
                  <span className="font-display-num mr-2 text-sm text-[#D94F5E] tabular-nums">
                    0{idx + 1}.
                  </span>
                  {amenity.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5F565A]">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signed Welcome & Quick Guide Bar */}
      <section className="rounded-2xl border border-[#EDE3DE] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1 space-y-3">
            <h2 className="font-serif-kr text-xl font-bold text-[#221E20] sm:text-2xl">
              {contract.residentName}님의 입실이 준비되었습니다
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5357]">
              선택하신 거주 공간은{' '}
              <strong className="font-semibold text-[#221E20]">
                {contract.selectedUnit}
              </strong>
              입니다. 이제 2층과 3층에 살고 있는 12명의 이웃들을 만나보거나, 평면
              도면도를 눌러 각 호실의 이야기를 먼저 살펴보세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContract}
              className="min-h-[42px] whitespace-nowrap rounded-lg border border-[#DDD3CC] bg-white px-4 py-2 text-sm font-medium text-[#473F42] transition-colors hover:border-[#D94F5E]/50 hover:text-[#D94F5E]"
            >
              입실 계약서 다시 보기
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('characters')}
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#221E20] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#3A3236]"
            >
              <span>인물 소개로 이동</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
