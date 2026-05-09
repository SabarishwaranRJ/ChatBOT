import React from 'react';

export function SabAILogo({ className = "", size = 40 }: { className?: string, size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Broken Circular Outline */}
      <path
        d="M 50 5 A 45 45 0 0 1 95 50 A 45 45 0 0 1 80 83"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 20 17 A 45 45 0 0 0 5 50 A 45 45 0 0 0 50 95 A 45 45 0 0 0 65 91"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      
      {/* Stylized S - using a thick curving path */}
      <path
        d="M 70 25 C 40 25, 30 45, 45 55 C 60 65, 50 85, 25 80"
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 70 25 C 40 25, 30 45, 45 55 C 60 65, 50 85, 25 80"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        transform="translate(2, -2)"
      />

      {/* 4-pointed star / sparkle */}
      <path
        d="M 85 15 Q 85 25 95 25 Q 85 25 85 35 Q 85 25 75 25 Q 85 25 85 15 Z"
        fill="white"
      />
    </svg>
  );
}
