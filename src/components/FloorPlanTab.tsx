import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  DoorOpen,
  ZoomIn,
  Building2,
} from 'lucide-react';
import type {
  CharacterProfile,
  FloorId,
  LightboxItem,
  VillaRoom,
} from '../types';
import { VILLA_IMAGES } from '../data/villaData';
import {
  getExpressionUrl,
  getResidentsForRoom,
  getRoomsByFloor,
} from '../utils/villaLogic';
import NarratorBubble from './NarratorBubble';

interface FloorPlanTabProps {
  rooms: VillaRoom[];
  characters: CharacterProfile[];
  initialFloor: FloorId;
  initialRoomId: string;
  onSelectCharacter: (charId: string) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

const FLOOR_TABS: { id: FloorId; label: string; desc: string }[] = [
  { id: 'rooftop', label: '옥상', desc: '공용 테라스' },
  { id: '3f', label: '3층', desc: '301 ~ 304호' },
  { id: '2f', label: '2층', desc: '201 ~ 204호' },
  { id: '1f', label: '1층', desc: '관리실 · 공용공간' },
];

export default function FloorPlanTab({
  rooms,
  characters,
  initialFloor,
  initialRoomId,
  onSelectCharacter,
  onOpenLightbox,
}: FloorPlanTabProps) {
  const [activeFloor, setActiveFloor] = useState<FloorId>(initialFloor);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomId);

  const floorRooms = getRoomsByFloor(rooms, activeFloor);
  const selectedRoom =
    floorRooms.find((r) => r.id === selectedRoomId) || floorRooms[0];
  const residents = selectedRoom
    ? getResidentsForRoom(selectedRoom, characters)
    : [];

  const handleFloorChange = (floor: FloorId) => {
    setActiveFloor(floor);
    const nextRooms = getRoomsByFloor(rooms, floor);
    if (nextRooms.length > 0) {
      setSelectedRoomId(nextRooms[0].id);
    }
  };

  const getRoomSurfaceClass = (room: VillaRoom, isSelected: boolean) => {
    if (isSelected) {
      return 'border-[#D94F5E] bg-[#FFF4F5] shadow-[0_10px_28px_-16px_rgba(217,79,94,0.45)]';
    }
    if (room.type === 'vacant') {
      return 'border-dashed border-[#C78F96] bg-[#FFFBFB] hover:border-[#D94F5E]';
    }
    if (room.type === 'office') {
      return 'border-[#DFC6B8] bg-[#FCF7F3] hover:border-[#D94F5E]/60';
    }
    if (room.type === 'common') {
      return 'border-[#D7DFDA] bg-[#F7FAF8] hover:border-[#6B8E7A]';
    }
    return 'border-[#E2D9D2] bg-white hover:border-[#D94F5E]/55';
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Floor Selector */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif-kr text-3xl font-bold tracking-tight text-[#221E20] sm:text-4xl">
            다정 빌라 도면도
          </h1>
          <p className="mt-2 text-sm text-[#665D61]">
            층을 선택하고 각 호실을 눌러 내부 구조와 거주 중인 입주민 이야기를
            확인해 보세요.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="층 선택"
          className="inline-flex items-center gap-1 rounded-xl bg-[#F2ECE7] p-1"
        >
          {FLOOR_TABS.map((f) => {
            const active = activeFloor === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFloorChange(f.id)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                  active
                    ? 'bg-white text-[#221E20] shadow-xs'
                    : 'text-[#6A6064] hover:text-[#221E20]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Blueprint Canvas + Narrator Detail Panel */}
      <div className="grid items-start gap-7 lg:grid-cols-12">
        {/* Blueprint Container */}
        <div className="blueprint-grid rounded-2xl border border-[#E4DAD3] p-5 sm:p-7 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DBD4] pb-3.5 text-xs text-[#7D7075]">
            <div className="flex items-center gap-2 font-semibold text-[#2B2427]">
              <Building2 className="h-4 w-4 text-[#D94F5E]" />
              <span>
                {FLOOR_TABS.find((f) => f.id === activeFloor)?.label} 평면도 ·{' '}
                {FLOOR_TABS.find((f) => f.id === activeFloor)?.desc}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#8C7B80]">
              <Compass className="h-3.5 w-3.5" />
              <span>남향 (엘리베이터 없음 · 중앙 계단)</span>
            </div>
          </div>

          {/* Rooftop Layout */}
          {activeFloor === 'rooftop' && floorRooms[0] && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedRoomId(floorRooms[0].id)}
                className={`block w-full overflow-hidden rounded-xl border-2 p-5 text-left transition-all ${getRoomSurfaceClass(
                  floorRooms[0],
                  selectedRoom?.id === floorRooms[0].id
                )}`}
              >
                <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
                  <div className="overflow-hidden rounded-lg border border-[#E8E1DC] sm:col-span-6">
                    <img
                      src={VILLA_IMAGES.rooftop}
                      alt="다정 빌라 옥상 테라스 모습"
                      className="h-44 w-full object-cover"
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-6">
                    <p className="font-serif-kr text-xl font-bold text-[#221E20]">
                      {floorRooms[0].label}
                    </p>
                    <p className="text-xs font-medium text-[#7D7075]">
                      {floorRooms[0].subLabel}
                    </p>
                    <p className="text-xs leading-relaxed text-[#5C5357]">
                      우드 데크, 알전구 조명, 화분 벤치가 있는 공용 휴식 공간.
                      우측 하단 출입문을 통해 3층 계단과 연결됩니다.
                    </p>
                  </div>
                </div>
              </button>

              <div className="flex items-center justify-end gap-2 rounded-lg border border-dashed border-[#D6CBC3] bg-white/70 px-4 py-2.5 text-xs text-[#7D7075]">
                <DoorOpen className="h-4 w-4 text-[#9A8A8E]" />
                <span>옥상 출입문 (3층 계단 연결)</span>
              </div>
            </div>
          )}

          {/* 2F & 3F Residential Layout */}
          {(activeFloor === '2f' || activeFloor === '3f') && (
            <div className="space-y-4">
              {/* Top Row: 1호 & 2호 */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                {floorRooms.slice(0, 2).map((room) => {
                  const isSelected = selectedRoom?.id === room.id;
                  const roomResidents = getResidentsForRoom(room, characters);
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`flex min-h-[144px] flex-col justify-between rounded-xl border-2 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${getRoomSurfaceClass(
                        room,
                        isSelected
                      )}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-kr text-lg font-bold text-[#221E20] tabular-nums">
                            {room.label}
                          </span>
                          <span className="text-[11px] font-medium text-[#8C7B80]">
                            {room.type === 'vacant' ? '공실' : '투룸'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#665D61]">
                          {room.subLabel}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#EEE6E1] pt-2.5">
                        <span className="text-[11px] text-[#8E8085]">
                          {room.type === 'vacant'
                            ? '즉시 입주 가능'
                            : '큰방 · 작은방 · 욕실'}
                        </span>
                        {roomResidents.length > 0 && (
                          <span className="text-[11px] font-semibold text-[#D94F5E]">
                            {roomResidents.length}명
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Center Corridor & Stairwell */}
              <div className="flex items-center justify-between rounded-lg border border-dashed border-[#D6CBC3] bg-white/80 px-4 py-3 text-xs text-[#7D7075]">
                <span>공용 복도 (현관 도어락)</span>
                <span className="font-medium text-[#5A5054]">
                  중앙 계단 ({activeFloor === '3f' ? '2층 ↔ 옥상' : '1층 ↔ 3층'})
                </span>
              </div>

              {/* Bottom Row: 3호 & 4호 */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                {floorRooms.slice(2, 4).map((room) => {
                  const isSelected = selectedRoom?.id === room.id;
                  const roomResidents = getResidentsForRoom(room, characters);
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`flex min-h-[144px] flex-col justify-between rounded-xl border-2 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${getRoomSurfaceClass(
                        room,
                        isSelected
                      )}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-kr text-lg font-bold text-[#221E20] tabular-nums">
                            {room.label}
                          </span>
                          <span className="text-[11px] font-medium text-[#8C7B80]">
                            투룸
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#665D61]">
                          {room.subLabel}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#EEE6E1] pt-2.5">
                        <span className="text-[11px] text-[#8E8085]">
                          큰방 · 작은방 · 욕실
                        </span>
                        {roomResidents.length > 0 && (
                          <span className="text-[11px] font-semibold text-[#D94F5E]">
                            {roomResidents.length}명
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 1F Amenities Layout */}
          {activeFloor === '1f' && (
            <div className="space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {floorRooms.map((room) => {
                  const isSelected = selectedRoom?.id === room.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`flex min-h-[132px] flex-col justify-between rounded-xl border-2 p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${getRoomSurfaceClass(
                        room,
                        isSelected
                      )}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-kr text-lg font-bold text-[#221E20]">
                            {room.label}
                          </span>
                          <span className="text-[11px] font-medium text-[#8C7B80]">
                            {room.type === 'office' ? '업무·숙소' : '공용'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#665D61]">
                          {room.subLabel}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-[#EEE6E1] pt-2.5 text-[11px] text-[#8E8085]">
                        {room.areaHint}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between rounded-lg border border-dashed border-[#D6CBC3] bg-white/80 px-4 py-3 text-xs text-[#7D7075]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#3B3336]">
                  <DoorOpen className="h-4 w-4 text-[#D94F5E]" />
                  빌라 정문 현관 (관리실 바로 옆)
                </span>
                <span>2층 계단 연결</span>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5DBD4] pt-4 text-[11px] text-[#786C70]">
            <span>선택됨: 장미색 테두리</span>
            <span aria-hidden="true">·</span>
            <span>점선 박스: 공실(201호)</span>
            <span aria-hidden="true">·</span>
            <span>우측 패널에서 상세 안내 확인</span>
          </div>
        </div>

        {/* Selected Room Detail & Narrator Panel */}
        {selectedRoom && (
          <div className="space-y-5 lg:col-span-5">
            <NarratorBubble
              key={selectedRoom.id}
              speaker="도면 안내인"
              mood={selectedRoom.label}
              text={selectedRoom.narratorBubble}
            />

            <div className="space-y-5 rounded-2xl border border-[#E8E1DC] bg-white p-6">
              <div className="space-y-1.5 border-b border-[#EFE8E3] pb-4">
                <p className="text-xs font-medium text-[#8C7B80]">
                  {selectedRoom.areaHint} · {selectedRoom.moveInInfo}
                </p>
                <h2 className="font-serif-kr text-2xl font-bold text-[#221E20]">
                  {selectedRoom.label}
                </h2>
                <p className="text-sm font-medium text-[#D94F5E]">
                  {selectedRoom.subLabel}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#52494D]">
                {selectedRoom.description}
              </p>

              {/* Residents in Selected Room */}
              {residents.length > 0 && (
                <div className="space-y-3 border-t border-[#EFE8E3] pt-4">
                  <p className="text-xs font-semibold text-[#3B3336]">
                    이 공간에 사는 입주민
                  </p>
                  <div className="space-y-3">
                    {residents.map((res) => {
                      const imgUrl = getExpressionUrl(res, 'default');
                      return (
                        <div
                          key={res.id}
                          className="flex items-center gap-3.5 rounded-xl border border-[#EFE7E2] bg-[#FCF9F6] p-2.5"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                kind: 'character',
                                title: `${res.name} (${res.room})`,
                                subtitle: `${res.age}세 · ${res.role} · 평상시`,
                                imageUrl: imgUrl,
                                characterId: res.id,
                                expressionKey: 'default',
                                caption: res.expressions.default.caption,
                              })
                            }
                            aria-label={`${res.name} 사진 확대 보기`}
                            className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EAE2DC]"
                          >
                            <img
                              src={imgUrl}
                              alt={res.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                              <ZoomIn className="h-4 w-4 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                            </span>
                          </button>

                          <div className="min-w-0 flex-1">
                            <p className="font-serif-kr text-sm font-bold text-[#221E20]">
                              {res.name}
                            </p>
                            <p className="truncate text-xs text-[#73676B]">
                              {res.age}세 · {res.role} · {res.mbti}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectCharacter(res.id)}
                            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#D94F5E] transition-colors hover:bg-[#FDF0F1]"
                          >
                            <span>상세</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedRoom.type === 'vacant' && (
                <div className="rounded-xl bg-[#FDF5F5] px-4 py-3 text-xs leading-relaxed text-[#6E494E]">
                  관리인 입주 가능 공실입니다. 상단 <strong className="font-semibold text-[#221E20]">계약서 보기</strong>에서 희망 거주 공간을 201호 또는 관리실로 변경할 수 있어요.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
