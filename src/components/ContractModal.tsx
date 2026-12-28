import { useEffect, useRef, useState } from 'react';
import { PenTool, CheckCircle2, X } from 'lucide-react';
import type { ContractState } from '../types';
import { CONTRACT_CLAUSES } from '../data/villaData';
import { formatKoreanDate, sanitizeResidentName } from '../utils/villaLogic';

interface ContractModalProps {
  contract: ContractState;
  allowClose: boolean;
  onComplete: (next: ContractState) => void;
  onClose?: () => void;
}

export default function ContractModal({
  contract,
  allowClose,
  onComplete,
  onClose,
}: ContractModalProps) {
  const [residentName, setResidentName] = useState(contract.residentName || '{user}');
  const [selectedUnit, setSelectedUnit] = useState<'201호' | '관리실'>(
    contract.selectedUnit
  );
  const [isSigning, setIsSigning] = useState(false);
  const [hasSignedNow, setHasSignedNow] = useState(false);
  const [signSource, setSignSource] = useState<'line' | 'seal' | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const displayName = sanitizeResidentName(residentName);
  const dateLabel = formatKoreanDate(contract.signedAt || '2026-12-27T12:00:00.000Z');

  const triggerNaturalSign = (source: 'line' | 'seal') => {
    if (isSigning) return;
    setSignSource(source);
    setIsSigning(true);
    setHasSignedNow(true);

    const signedContract: ContractState = {
      signed: true,
      residentName: displayName,
      signedAt: new Date().toISOString(),
      selectedUnit,
    };

    timerRef.current = window.setTimeout(() => {
      onComplete(signedContract);
    }, 1350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1F23]/45 p-4 backdrop-blur-[6px] sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contract-title"
    >
      <div className="contract-paper relative my-auto w-full max-w-2xl rounded-xl border border-[#DFD5CE] px-6 py-7 shadow-[0_28px_80px_-24px_rgba(34,22,28,0.4)] sm:px-10 sm:py-9 animate-fade-in">
        {/* Pre-warm handwriting font so signing animation starts instantly */}
        <span aria-hidden="true" className="font-pen pointer-events-none fixed opacity-0 select-none">
          {displayName} 입실서명
        </span>
        {allowClose && onClose && !isSigning && (
          <button
            type="button"
            onClick={onClose}
            aria-label="계약서 닫기"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-[#7C7175] transition-colors hover:bg-[#F5F0EC] hover:text-[#221E20] focus-visible:outline-2 focus-visible:outline-[#D94F5E]"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* Top Header */}
        <div className="border-b border-[#E5DCD5] pb-5 text-center">
          <p className="text-xs font-medium tracking-wider text-[#9A8B8E]">
            서울특별시 은평구 · 신축 3층 공동주택
          </p>
          <h1
            id="contract-title"
            className="font-serif-kr mt-2 text-2xl font-bold tracking-tight text-[#221E20] sm:text-3xl"
          >
            다정 빌라 입실 계약서
          </h1>
          <p className="mt-1.5 text-sm text-[#665D61]">
            설레는 일상이 시작되는 곳, 아래 서명란을 눌러 입실을 완료해 주세요.
          </p>
        </div>

        {/* Narrator tiny bubble */}
        <div className="mt-5 rounded-xl bg-[#FDF5F5] px-4 py-3 text-sm text-[#57494D] border border-[#F3DFE1]">
          <span className="font-semibold text-[#D94F5E]">안내인</span>
          <span className="mx-1.5 text-[#C9A8AC]">·</span>
          “반가워요! 입주자 이름은 예시로 <strong className="font-semibold text-[#221E20]">{'{user}'}</strong>를 넣어두었어요. 원하는 이름으로 바꾸셔도 좋고, 바로 아래 서명란을 누르시면 자연스럽게 사인이 들어가며 빌라 문이 열립니다.”
        </div>

        {/* Contract Form Info Grid */}
        <div className="mt-6 grid gap-4 border-b border-[#E5DCD5] pb-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contract-resident-name"
              className="block text-xs font-semibold text-[#665D61]"
            >
              입주자 (임차인) 성명
            </label>
            <input
              id="contract-resident-name"
              type="text"
              value={residentName}
              onChange={(e) => setResidentName(e.target.value)}
              disabled={isSigning}
              maxLength={20}
              placeholder="{user}"
              className="mt-1.5 w-full rounded-lg border border-[#DDD3CC] bg-white px-3.5 py-2.5 text-sm font-medium text-[#221E20] outline-none transition-colors focus:border-[#D94F5E] focus:ring-2 focus:ring-[#D94F5E]/15 disabled:opacity-70"
            />
            <p className="mt-1 text-xs text-[#8C7F84]">
              예시 표기: {'{user}'} (수정 가능)
            </p>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#665D61]">
              희망 거주 공간
            </span>
            <div className="mt-1.5 flex gap-2 rounded-lg bg-[#F5F0EC] p-1">
              {(['201호', '관리실'] as const).map((unit) => {
                const active = selectedUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    disabled={isSigning}
                    onClick={() => setSelectedUnit(unit)}
                    className={`flex-1 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                      active
                        ? 'bg-white text-[#221E20] shadow-xs'
                        : 'text-[#6D6367] hover:text-[#221E20]'
                    }`}
                  >
                    {unit === '201호' ? '201호 (공실 투룸)' : '1층 관리실'}
                  </button>
                );
              })}
            </div>
            <p className="mt-1 text-xs text-[#8C7F84] tabular-nums">
              {selectedUnit === '201호'
                ? '보증금 1,000만 원 · 월세 50만 원'
                : '근무지 겸 간이 숙소 사용'}
            </p>
          </div>
        </div>

        {/* Clauses */}
        <div className="mt-5 space-y-2.5">
          {CONTRACT_CLAUSES.map((clause) => (
            <div key={clause.title} className="text-[13px] leading-relaxed text-[#4C4347]">
              <span className="font-semibold text-[#2B2427]">{clause.title}</span>
              <span className="mx-1.5 text-[#C5B9B3]">—</span>
              <span>{clause.content}</span>
            </div>
          ))}
        </div>

        {/* Signature Section */}
        <div className="mt-7 rounded-xl border border-[#E6DCD6] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C7075]">
            <span>계약 일자: {dateLabel}</span>
            <span>소재지: 서울 은평구 다정 빌라 {selectedUnit}</span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-stretch">
            {/* Main Signature Pad Button */}
            <button
              type="button"
              data-testid="signature-area-line"
              onClick={() => triggerNaturalSign('line')}
              disabled={isSigning}
              aria-label="임차인 서명란 클릭하여 사인하기"
              className={`group relative flex min-h-[96px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed px-4 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                hasSignedNow
                  ? 'border-[#D94F5E]/50 bg-[#FFF9F9]'
                  : 'border-[#CBBDB6] bg-[#FCF9F6] hover:border-[#D94F5E] hover:bg-[#FFF5F6]'
              }`}
            >
              <span className="absolute left-3.5 top-2.5 text-[11px] font-medium text-[#8E8186]">
                입주자 서명란 (이곳을 클릭해 주세요)
              </span>

              {!hasSignedNow ? (
                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-[#9A8C91] transition-colors group-hover:text-[#D94F5E]">
                  <PenTool className="h-4 w-4" />
                  <span>{displayName} · 클릭하면 자연스럽게 서명됩니다</span>
                </div>
              ) : (
                <div className="mt-2 flex w-full flex-col items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    <span className="font-pen animate-signature-text text-4xl leading-none tracking-wide text-[#2A3348]">
                      {displayName}
                    </span>
                    <svg
                      viewBox="0 0 240 28"
                      className="mt-0.5 h-5 w-48 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M 8 18 C 52 10, 118 22, 165 13 C 190 8, 212 15, 232 10"
                        fill="none"
                        stroke="#2A3348"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className="animate-signature-draw"
                      />
                    </svg>
                  </div>
                </div>
              )}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-4 right-4 border-b border-[#E3D8D1]"
              />
            </button>

            {/* Stamp / Seal Click Area */}
            <button
              type="button"
              data-testid="signature-area-seal"
              onClick={() => triggerNaturalSign('seal')}
              disabled={isSigning}
              aria-label="서명 및 도장(인) 날인하기"
              className={`relative flex min-h-[96px] sm:w-[116px] flex-col items-center justify-center rounded-lg border border-dashed px-3 py-3 transition-all focus-visible:outline-2 focus-visible:outline-[#D94F5E] ${
                hasSignedNow
                  ? 'border-[#D94F5E]/60 bg-[#FFF8F8]'
                  : 'border-[#CBBDB6] bg-[#FCF9F6] hover:border-[#D94F5E] hover:bg-[#FFF5F6]'
              }`}
            >
              <span className="absolute top-2.5 text-[11px] font-medium text-[#8E8186]">
                서명 (인)
              </span>
              {!hasSignedNow ? (
                <div className="mt-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4C5BE] text-xs font-medium text-[#9A8C91]">
                  (인)
                </div>
              ) : (
                <div className="animate-stamp-press mt-3 flex h-14 w-14 flex-col items-center justify-center rounded-full border-[2.5px] border-[#C93B4B] bg-[#C93B4B]/5 text-[#C93B4B]">
                  <span className="font-serif-kr text-xs font-bold leading-none">
                    입실
                  </span>
                  <span className="font-serif-kr mt-0.5 text-[11px] font-bold leading-none">
                    확인
                  </span>
                </div>
              )}
            </button>
          </div>

          {/* Signing Status Line */}
          <div className="mt-3 flex min-h-[24px] items-center justify-center text-xs">
            {hasSignedNow ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#C93B4B]">
                <CheckCircle2 className="h-4 w-4" />
                {signSource === 'seal' ? '도장 날인과 서명이 완료되었습니다.' : '서명이 완료되었습니다.'} 잠시 후 다정 빌라로 안내해 드릴게요.
              </span>
            ) : (
              <span className="text-[#8E8186]">
                서명란이나 도장(인) 영역 어느 곳을 눌러도 자연스럽게 서명 후 입장합니다.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
