import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
  RotateCcw,
} from 'lucide-react';
import type { CharacterProfile, ExpressionKey, LightboxItem } from '../types';
import { EXPRESSION_ORDER, getExpressionUrl } from '../utils/villaLogic';

interface ImageLightboxProps {
  item: LightboxItem | null;
  characters: CharacterProfile[];
  onClose: () => void;
  onChangeCharacter?: (characterId: string, expressionKey: ExpressionKey) => void;
  onChangeExpression?: (expressionKey: ExpressionKey) => void;
}

export default function ImageLightbox({
  item,
  characters,
  onClose,
  onChangeCharacter,
  onChangeExpression,
}: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setZoom(1);
    setImgError(false);
  }, [item?.imageUrl]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (item.kind === 'character' && item.characterId && onChangeCharacter) {
        const idx = characters.findIndex((c) => c.id === item.characterId);
        if (idx === -1) return;
        if (e.key === 'ArrowRight') {
          const next = characters[(idx + 1) % characters.length];
          onChangeCharacter(next.id, item.expressionKey || 'default');
        } else if (e.key === 'ArrowLeft') {
          const prev =
            characters[(idx - 1 + characters.length) % characters.length];
          onChangeCharacter(prev.id, item.expressionKey || 'default');
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, characters, onClose, onChangeCharacter]);

  if (!item) return null;

  const activeChar =
    item.kind === 'character'
      ? characters.find((c) => c.id === item.characterId) ?? null
      : null;

  const currentIdx = activeChar
    ? characters.findIndex((c) => c.id === activeChar.id)
    : -1;

  const currentExpr: ExpressionKey = item.expressionKey || 'default';
  const displayedUrl = activeChar
    ? getExpressionUrl(activeChar, currentExpr)
    : item.imageUrl;

  const handleZoomToggle = () => {
    setZoom((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#1A1517]/90 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} 이미지 확대 보기`}
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <h2 className="truncate font-serif-kr text-lg font-bold text-white">
            {item.title}
          </h2>
          <p className="truncate text-xs text-white/70">{item.subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            disabled={zoom <= 1}
            aria-label="축소"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomToggle}
            aria-label="확대 배율 전환"
            className="min-w-[52px] rounded-lg px-2.5 py-2 text-xs font-medium tabular-nums text-white/90 transition-colors hover:bg-white/10"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.5).toFixed(1))))}
            disabled={zoom >= 2}
            aria-label="확대"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10 disabled:opacity-35"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="원본 크기"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-white/85 transition-colors hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <div className="mx-1 h-5 w-px bg-white/15" />
          <button
            type="button"
            onClick={onClose}
            aria-label="확대 보기 닫기"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Center Image Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
        {activeChar && onChangeCharacter && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const prev =
                characters[(currentIdx - 1 + characters.length) % characters.length];
              onChangeCharacter(prev.id, currentExpr);
            }}
            aria-label="이전 입주민 보기"
            className="fixed left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          className="relative flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {!imgError ? (
            <img
              src={displayedUrl}
              alt={`${item.title} ${activeChar ? activeChar.expressions[currentExpr].label : ''}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              onClick={handleZoomToggle}
              className="max-h-[72vh] max-w-[90vw] cursor-zoom-in rounded-xl object-contain shadow-2xl transition-transform duration-200 ease-out"
              style={{
                transform: `scale(${zoom})`,
                cursor: zoom > 1 ? 'zoom-out' : 'zoom-in',
              }}
            />
          ) : (
            <div className="flex h-80 w-72 flex-col items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-center text-white/80">
              <p className="font-serif-kr text-lg font-bold">{item.title}</p>
              <p className="mt-2 text-xs text-white/60">
                이미지를 불러오는 중 문제가 발생했습니다.
              </p>
            </div>
          )}
        </div>

        {activeChar && onChangeCharacter && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const next = characters[(currentIdx + 1) % characters.length];
              onChangeCharacter(next.id, currentExpr);
            }}
            aria-label="다음 입주민 보기"
            className="fixed right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/70 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Expression Controls / Caption */}
      <div
        className="flex flex-col items-center gap-2 border-t border-white/10 px-4 py-3.5 text-center sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        {activeChar && onChangeExpression && (
          <div className="inline-flex items-center gap-1 rounded-xl bg-white/10 p-1">
            {EXPRESSION_ORDER.map((exprKey) => {
              const meta = activeChar.expressions[exprKey];
              const isSelected = currentExpr === exprKey;
              return (
                <button
                  key={exprKey}
                  type="button"
                  onClick={() => onChangeExpression(exprKey)}
                  className={`whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#D94F5E] text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        )}
        <p className="max-w-xl text-xs text-white/75">
          {activeChar
            ? activeChar.expressions[currentExpr].caption
            : item.caption || '클릭하거나 상단 버튼으로 확대·축소할 수 있습니다.'}
        </p>
      </div>
    </div>
  );
}
