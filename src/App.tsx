import { useEffect, useState } from 'react';
import type {
  ContractState,
  ExpressionKey,
  FloorId,
  LightboxItem,
  TabId,
} from './types';
import { CHARACTERS, RESIDENT_SECRETS, VILLA_ROOMS } from './data/villaData';
import {
  STORAGE_KEY_CONTRACT,
  createDefaultContract,
  getExpressionUrl,
  parseStoredContract,
} from './utils/villaLogic';
import ContractModal from './components/ContractModal';
import IntroTab from './components/IntroTab';
import CharactersTab from './components/CharactersTab';
import FloorPlanTab from './components/FloorPlanTab';
import CuckooTab from './components/CuckooTab';
import ImageLightbox from './components/ImageLightbox';

const NAV_TABS: { id: TabId; label: string }[] = [
  { id: 'intro', label: '소개' },
  { id: 'characters', label: '인물' },
  { id: 'floorplan', label: '도면도' },
  { id: 'cuckoo', label: '뻐꾸기' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('intro');
  const [contract, setContract] = useState<ContractState>(() => {
    try {
      return parseStoredContract(window.localStorage.getItem(STORAGE_KEY_CONTRACT));
    } catch {
      return createDefaultContract();
    }
  });

  // Always show entrance lease contract on arrival unless ?autostart=1 is provided or already signed.
  const [showContract, setShowContract] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return false;
    }
    try {
      const saved = parseStoredContract(
        window.localStorage.getItem(STORAGE_KEY_CONTRACT)
      );
      return !saved.signed;
    } catch {
      return true;
    }
  });

  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [highlightedCharId, setHighlightedCharId] = useState<string | null>(null);
  const [floorTarget, setFloorTarget] = useState<{
    floor: FloorId;
    roomId: string;
  }>({ floor: '2f', roomId: '201' });

  useEffect(() => {
    if (!highlightedCharId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`char-${highlightedCharId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [highlightedCharId, activeTab]);

  const handleContractComplete = (signedState: ContractState) => {
    setContract(signedState);
    try {
      window.localStorage.setItem(
        STORAGE_KEY_CONTRACT,
        JSON.stringify(signedState)
      );
    } catch {
      // ignore storage quota failures
    }
    setShowContract(false);
  };

  const handleJumpToRoom = (roomId: string) => {
    const room = VILLA_ROOMS.find((r) => r.id === roomId);
    if (room) {
      setFloorTarget({ floor: room.floor, roomId: room.id });
    }
    setActiveTab('floorplan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToCharacter = (charId: string) => {
    setHighlightedCharId(charId);
    setActiveTab('characters');
  };

  const handleLightboxCharacterChange = (
    charId: string,
    exprKey: ExpressionKey
  ) => {
    const char = CHARACTERS.find((c) => c.id === charId);
    if (!char) return;
    const exprMeta = char.expressions[exprKey];
    setLightbox({
      kind: 'character',
      title: `${char.name} (${char.room})`,
      subtitle: `${char.age}세 · ${char.role} · ${exprMeta.label}`,
      imageUrl: getExpressionUrl(char, exprKey),
      characterId: char.id,
      expressionKey: exprKey,
      caption: exprMeta.caption,
    });
  };

  const handleLightboxExpressionChange = (exprKey: ExpressionKey) => {
    if (!lightbox || lightbox.kind !== 'character' || !lightbox.characterId) return;
    handleLightboxCharacterChange(lightbox.characterId, exprKey);
  };

  const isDarkTab = activeTab === 'cuckoo';

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkTab
          ? 'bg-[#0C0A0B] text-[#F5EFEA]'
          : 'bg-[#FAF8F6] text-[#221E20]'
      }`}
    >
      {/* Clean 3-Zone Top Navigation Bar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300 ${
          isDarkTab
            ? 'border-[#262023] bg-[#0C0A0B]/90'
            : 'border-[#EAE2DC] bg-[#FAF8F6]/90'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-8 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('intro');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-serif-kr whitespace-nowrap shrink-0 text-lg sm:text-xl font-bold tracking-tight transition-colors focus-visible:outline-2 ${
              isDarkTab
                ? 'text-[#FAF5F2] hover:text-[#F07380] focus-visible:outline-[#F07380]'
                : 'text-[#221E20] hover:text-[#D94F5E] focus-visible:outline-[#D94F5E]'
            }`}
          >
            다정 빌라
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="주요 메뉴"
            className="flex items-center gap-3 sm:gap-8"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-[13px] sm:text-sm font-semibold transition-colors focus-visible:outline-2 ${
                    isDarkTab
                      ? active
                        ? 'text-[#F07380] focus-visible:outline-[#F07380]'
                        : 'text-[#A89CA1] hover:text-[#FAF5F2] focus-visible:outline-[#F07380]'
                      : active
                        ? 'text-[#D94F5E] focus-visible:outline-[#D94F5E]'
                        : 'text-[#5C5357] hover:text-[#221E20] focus-visible:outline-[#D94F5E]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-[17px] h-[2px] ${
                        isDarkTab ? 'bg-[#F07380]' : 'bg-[#D94F5E]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setShowContract(true)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDarkTab
                  ? 'bg-[#F5EFEA] text-[#141012] hover:bg-[#F07380] hover:text-white focus-visible:outline-[#F07380]'
                  : 'bg-[#221E20] text-white hover:bg-[#D94F5E] focus-visible:outline-[#D94F5E]'
              }`}
            >
              계약서
              <span className="hidden sm:inline"> 보기</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8 transition-all duration-300 ${
          showContract ? 'blur-[2px] pointer-events-none select-none' : ''
        }`}
        aria-hidden={showContract}
      >
        {activeTab === 'intro' && (
          <IntroTab
            contract={contract}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLightbox={setLightbox}
            onOpenContract={() => setShowContract(true)}
          />
        )}

        {activeTab === 'characters' && (
          <CharactersTab
            characters={CHARACTERS}
            highlightedId={highlightedCharId}
            onClearHighlight={() => setHighlightedCharId(null)}
            onOpenLightbox={setLightbox}
            onJumpToRoom={handleJumpToRoom}
          />
        )}

        {activeTab === 'floorplan' && (
          <FloorPlanTab
            key={`${floorTarget.floor}-${floorTarget.roomId}`}
            rooms={VILLA_ROOMS}
            characters={CHARACTERS}
            initialFloor={floorTarget.floor}
            initialRoomId={floorTarget.roomId}
            onSelectCharacter={handleJumpToCharacter}
            onOpenLightbox={setLightbox}
          />
        )}

        {activeTab === 'cuckoo' && (
          <CuckooTab
            characters={CHARACTERS}
            rooms={VILLA_ROOMS}
            secrets={RESIDENT_SECRETS}
            onSelectCharacter={handleJumpToCharacter}
            onJumpToRoom={handleJumpToRoom}
            onOpenLightbox={setLightbox}
          />
        )}
      </main>

      {/* Subtle Editorial Footer */}
      <footer
        className={`border-t transition-colors duration-300 ${
          isDarkTab
            ? 'border-[#262023] bg-[#0F0C0E]'
            : 'border-[#EAE2DC] bg-white/70'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs sm:flex-row sm:px-6 lg:px-8 ${
            isDarkTab ? 'text-[#9A8E93]' : 'text-[#7F7377]'
          }`}
        >
          <p>서울특별시 은평구 다정 빌라 안내서 · 입주자 {contract.residentName}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowContract(true)}
              className={`transition-colors ${
                isDarkTab ? 'hover:text-[#F07380]' : 'hover:text-[#D94F5E]'
              }`}
            >
              입실 계약서 다시 열기
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                setActiveTab('floorplan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`transition-colors ${
                isDarkTab ? 'hover:text-[#F07380]' : 'hover:text-[#D94F5E]'
              }`}
            >
              평면 도면도
            </button>
          </div>
        </div>
      </footer>

      {/* Entrance Lease Contract Modal */}
      {showContract && (
        <ContractModal
          contract={contract}
          allowClose={contract.signed}
          onComplete={handleContractComplete}
          onClose={() => setShowContract(false)}
        />
      )}

      {/* Fullscreen Image Lightbox */}
      <ImageLightbox
        item={lightbox}
        characters={CHARACTERS}
        onClose={() => setLightbox(null)}
        onChangeCharacter={handleLightboxCharacterChange}
        onChangeExpression={handleLightboxExpressionChange}
      />
    </div>
  );
}
