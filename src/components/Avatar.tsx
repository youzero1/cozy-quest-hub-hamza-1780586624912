import type { Avatar as AvatarType, Mood } from '@/types';
import { cn } from '@/lib/utils';

type Props = {
  avatar: AvatarType;
  mood?: Mood;
  size?: number;
  animated?: boolean;
};

export default function AvatarView({ avatar, mood = 'calm', size = 140, animated = true }: Props) {
  const bodyW = avatar.bodyType === 'tall' ? 70 : avatar.bodyType === 'small' ? 55 : 70;
  const bodyH = avatar.bodyType === 'tall' ? 90 : avatar.bodyType === 'small' ? 60 : 75;

  // mood affects eyes & mouth
  const eyeShape: 'open' | 'happy' | 'sleepy' = mood === 'sleepy' ? 'sleepy' : mood === 'happy' || mood === 'excited' || mood === 'proud' ? 'happy' : 'open';
  const mouthCurve = mood === 'sleepy' ? 0 : mood === 'excited' ? 6 : mood === 'happy' || mood === 'proud' ? 4 : 2;

  return (
    <div
      className={cn('relative inline-block', animated && 'animate-float-slow')}
      style={{ width: size, height: size }}
      aria-label={`${avatar.name} the character`}
    >
      <svg viewBox="0 0 160 180" width={size} height={size}>
        {/* Shadow */}
        <ellipse cx="80" cy="170" rx="36" ry="5" fill="#000" opacity="0.08" />

        {/* Body */}
        <rect
          x={(160 - bodyW) / 2}
          y={180 - bodyH - 30}
          width={bodyW}
          height={bodyH}
          rx="22"
          fill={avatar.outfitColor}
        />
        {/* Collar */}
        <ellipse cx="80" cy={180 - bodyH - 30 + 6} rx={bodyW / 2 - 6} ry="6" fill="#fff" opacity="0.25" />

        {/* Head */}
        <circle cx="80" cy="70" r="38" fill={avatar.skinTone} />

        {/* Hair */}
        {avatar.hairStyle === 'short' && (
          <path d="M44 60 Q80 20 116 60 Q116 50 80 38 Q44 50 44 60 Z" fill={avatar.hairColor} />
        )}
        {avatar.hairStyle === 'long' && (
          <>
            <path d="M42 70 Q80 18 118 70 Q118 50 80 36 Q42 50 42 70 Z" fill={avatar.hairColor} />
            <path d="M44 70 Q44 110 56 118 L56 70 Z" fill={avatar.hairColor} />
            <path d="M116 70 Q116 110 104 118 L104 70 Z" fill={avatar.hairColor} />
          </>
        )}
        {avatar.hairStyle === 'curly' && (
          <g fill={avatar.hairColor}>
            <circle cx="54" cy="50" r="12" />
            <circle cx="70" cy="40" r="14" />
            <circle cx="88" cy="38" r="14" />
            <circle cx="104" cy="46" r="12" />
            <circle cx="112" cy="58" r="10" />
          </g>
        )}
        {avatar.hairStyle === 'bun' && (
          <>
            <path d="M44 60 Q80 28 116 60 Q116 50 80 38 Q44 50 44 60 Z" fill={avatar.hairColor} />
            <circle cx="80" cy="30" r="12" fill={avatar.hairColor} />
          </>
        )}
        {avatar.hairStyle === 'hat' && (
          <>
            <ellipse cx="80" cy="52" rx="42" ry="8" fill="#a76a25" />
            <path d="M52 52 Q80 18 108 52 Z" fill="#c98a3a" />
          </>
        )}

        {/* Cheeks */}
        <circle cx="62" cy="78" r="4" fill="#f5a3a3" opacity="0.6" />
        <circle cx="98" cy="78" r="4" fill="#f5a3a3" opacity="0.6" />

        {/* Eyes */}
        {eyeShape === 'open' && (
          <>
            <circle cx="68" cy="70" r="3.5" fill="#2b1f15" />
            <circle cx="92" cy="70" r="3.5" fill="#2b1f15" />
          </>
        )}
        {eyeShape === 'happy' && (
          <>
            <path d="M62 70 Q68 64 74 70" stroke="#2b1f15" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M86 70 Q92 64 98 70" stroke="#2b1f15" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        )}
        {eyeShape === 'sleepy' && (
          <>
            <path d="M62 72 L74 72" stroke="#2b1f15" strokeWidth="3" strokeLinecap="round" />
            <path d="M86 72 L98 72" stroke="#2b1f15" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Mouth */}
        <path
          d={`M72 ${84 + 2} Q80 ${84 + 2 + mouthCurve} 88 ${84 + 2}`}
          stroke="#2b1f15"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Accessory */}
        {avatar.accessory === 'glasses' && (
          <g stroke="#2b1f15" strokeWidth="2" fill="none">
            <circle cx="68" cy="70" r="6" />
            <circle cx="92" cy="70" r="6" />
            <line x1="74" y1="70" x2="86" y2="70" />
          </g>
        )}
        {avatar.accessory === 'flower' && (
          <g>
            <circle cx="50" cy="50" r="5" fill="#d96a7a" />
            <circle cx="50" cy="50" r="2" fill="#f4c75c" />
          </g>
        )}
        {avatar.accessory === 'scarf' && (
          <path d="M48 108 Q80 124 112 108 L112 118 Q80 132 48 118 Z" fill="#d96a7a" />
        )}

        {/* Sparkle for excited/proud */}
        {(mood === 'excited' || mood === 'proud') && (
          <g className="animate-sparkle">
            <text x="126" y="40" fontSize="18">✨</text>
            <text x="24" y="60" fontSize="14">✨</text>
          </g>
        )}
        {mood === 'sleepy' && (
          <text x="118" y="50" fontSize="18" className="animate-float-slow">💤</text>
        )}
      </svg>
    </div>
  );
}
