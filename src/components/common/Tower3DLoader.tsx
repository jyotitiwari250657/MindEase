import React from 'react';

interface Tower3DLoaderProps {
  label?: string;
  sublabel?: string;
  variant?: 'emerald' | 'blue';
}

export const Tower3DLoader: React.FC<Tower3DLoaderProps> = ({
  label,
  sublabel,
  variant = 'emerald',
}) => {
  return (
    <div className="tower-loader-wrapper animate-fade-rise text-center">
      {/* 3D Isometric Stacking Tower Animation */}
      <div className={`tower-loader ${variant === 'blue' ? 'tower-blue' : ''}`}>
        <div className="tower-box tower-box-1">
          <div className="side-left" />
          <div className="side-right" />
          <div className="side-top" />
        </div>
        <div className="tower-box tower-box-2">
          <div className="side-left" />
          <div className="side-right" />
          <div className="side-top" />
        </div>
        <div className="tower-box tower-box-3">
          <div className="side-left" />
          <div className="side-right" />
          <div className="side-top" />
        </div>
        <div className="tower-box tower-box-4">
          <div className="side-left" />
          <div className="side-right" />
          <div className="side-top" />
        </div>
      </div>

      {label && (
        <h3 className="font-serif text-2xl sm:text-3xl text-black mt-3 tracking-tight font-medium">
          {label}
        </h3>
      )}

      {sublabel && (
        <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto mt-1 leading-relaxed">
          {sublabel}
        </p>
      )}
    </div>
  );
};
