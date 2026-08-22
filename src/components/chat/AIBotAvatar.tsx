import React from 'react';

interface AIBotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  animate?: boolean;
}

export const AIBotAvatar: React.FC<AIBotAvatarProps> = ({
  size = 'md',
  className = '',
  animate = false,
}) => {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${sizeMap[size]} ${className}`}
    >
      {/* Ambient Pulsing Glow Aura */}
      {animate && (
        <div className="absolute inset-0 rounded-2xl bg-emerald-400/30 blur-md animate-pulse pointer-events-none" />
      )}

      {/* Modern Custom MindEase AI Bot Vector SVG */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md select-none transition-transform hover:scale-105"
      >
        <defs>
          <linearGradient id="botChassisGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1c1917" />
            <stop offset="0.6" stopColor="#0c0a09" />
            <stop offset="1" stopColor="#042f2e" />
          </linearGradient>

          <linearGradient id="botVisorGrad" x1="12" y1="18" x2="36" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#059669" />
            <stop offset="0.5" stopColor="#10b981" />
            <stop offset="1" stopColor="#34d399" />
          </linearGradient>

          <linearGradient id="botGlowGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34d399" stopOpacity="0.8" />
            <stop offset="1" stopColor="#059669" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer Hex/Squircle Chassis */}
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="14"
          fill="url(#botChassisGrad)"
          stroke="url(#botGlowGrad)"
          strokeWidth="1.5"
        />

        {/* Subtle Top Light Accent */}
        <path
          d="M14 6H34"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Antenna Orb & Stem */}
        <circle cx="24" cy="9.5" r="2.5" fill="#34d399" className={animate ? 'animate-pulse' : ''} />
        <line x1="24" y1="12" x2="24" y2="15" stroke="#34d399" strokeWidth="1.5" />

        {/* Head Visor Panel */}
        <rect
          x="10"
          y="16"
          width="28"
          height="17"
          rx="7"
          fill="#0c0a09"
          stroke="#292524"
          strokeWidth="1"
        />

        {/* Glowing Eyes */}
        <circle cx="18" cy="24.5" r="3.2" fill="url(#botVisorGrad)">
          {animate && (
            <animate
              attributeName="r"
              values="3.2;3.6;3.2"
              dur="2s"
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx="30" cy="24.5" r="3.2" fill="url(#botVisorGrad)">
          {animate && (
            <animate
              attributeName="r"
              values="3.2;3.6;3.2"
              dur="2s"
              repeatCount="indefinite"
            />
          )}
        </circle>

        {/* Eye Shine Sparkles */}
        <circle cx="19.2" cy="23.3" r="1" fill="#ffffff" />
        <circle cx="31.2" cy="23.3" r="1" fill="#ffffff" />

        {/* Gentle Smiling Arc */}
        <path
          d="M21 28.5C22 30 26 30 27 28.5"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Bottom Status Notch / Mic */}
        <rect x="20" y="38" width="8" height="2" rx="1" fill="#44403c" />
      </svg>
    </div>
  );
};
