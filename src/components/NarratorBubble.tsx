import { MessageCircle } from 'lucide-react';

interface NarratorBubbleProps {
  speaker?: string;
  mood?: string;
  text: string;
  compact?: boolean;
  tailPosition?: 'left' | 'top';
  variant?: 'light' | 'dark';
  className?: string;
}

export default function NarratorBubble({
  speaker = '안내인의 말',
  mood,
  text,
  compact = false,
  tailPosition = 'left',
  variant = 'light',
  className = '',
}: NarratorBubbleProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`animate-bubble-enter relative flex items-start gap-3 ${className}`}
    >
      {tailPosition === 'left' && (
        <div
          aria-hidden="true"
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
            isDark
              ? 'border-[#4A2B31] bg-[#241519] text-[#F07380]'
              : 'border-[#F5D3D7] bg-[#FDF0F1] text-[#D94F5E]'
          }`}
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
        </div>
      )}

      <div
        className={`relative flex-1 rounded-2xl border ${
          isDark
            ? 'border-[#2E262A] bg-[#161214] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65)]'
            : 'border-[#EDE3DE] bg-white shadow-[0_6px_24px_-14px_rgba(65,38,44,0.16)]'
        } ${compact ? 'px-4 py-3' : 'px-5 py-4'}`}
      >
        {/* Directional speech bubble tail */}
        {tailPosition === 'left' ? (
          <span
            aria-hidden="true"
            className={`absolute -left-[7px] top-4 h-3 w-3 rotate-45 border-b border-l ${
              isDark
                ? 'border-[#2E262A] bg-[#161214]'
                : 'border-[#EDE3DE] bg-white'
            }`}
          />
        ) : (
          <span
            aria-hidden="true"
            className={`absolute left-6 -top-[7px] h-3 w-3 rotate-45 border-l border-t ${
              isDark
                ? 'border-[#2E262A] bg-[#161214]'
                : 'border-[#EDE3DE] bg-white'
            }`}
          />
        )}

        <div
          className={`mb-1 flex items-center gap-2 text-xs ${
            isDark ? 'text-[#9F9196]' : 'text-[#8C7B80]'
          }`}
        >
          <span
            className={`font-semibold ${
              isDark ? 'text-[#F07380]' : 'text-[#D94F5E]'
            }`}
          >
            {speaker}
          </span>
          {mood && (
            <>
              <span aria-hidden="true">·</span>
              <span>{mood}</span>
            </>
          )}
        </div>
        <p
          className={`leading-relaxed ${
            isDark ? 'text-[#EAE1DC]' : 'text-[#352E31]'
          } ${compact ? 'text-[13px]' : 'text-[15px]'}`}
        >
          {text}
        </p>
      </div>
    </div>
  );
}
