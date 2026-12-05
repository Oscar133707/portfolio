import React from 'react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
}

// Minimal phone shell around a mobile screenshot (pairs with BrowserFrame)
const PhoneFrame: React.FC<PhoneFrameProps> = ({ src, alt, className = '' }) => {
  return (
    <div className={`rounded-[1.75rem] border border-linje bg-bas-djup p-1.5 shadow-svavande ${className}`}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.35rem]">
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default PhoneFrame;
