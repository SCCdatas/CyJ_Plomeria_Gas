'use client'

import React from 'react'

export default function SwooshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Top Blue Wave (Emulates the top right blue swoosh of the card) */}
      <svg
        className="absolute top-0 right-0 w-full max-w-[600px] h-[300px] text-brand-blue/15 dark:text-brand-blue/10 transform translate-x-20 -translate-y-10"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 Q50,60 100,20 L100,0 Z"
          fill="currentColor"
        />
      </svg>

      {/* Another layering wave for blue to make it premium */}
      <svg
        className="absolute top-0 right-0 w-full max-w-[500px] h-[250px] text-brand-blue/20 dark:text-brand-blue/15 transform translate-x-10 -translate-y-20 animate-pulse duration-[6000ms]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 Q60,40 100,10 L100,0 Z"
          fill="currentColor"
        />
      </svg>

      {/* Bottom Yellow/Lime Swoosh (Emulates the bottom-left to right diagonal yellow band of the card) */}
      <svg
        className="absolute bottom-0 left-0 w-full max-w-[800px] h-[400px] text-brand-yellow/15 dark:text-brand-yellow/5 transform -translate-x-20 translate-y-20"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,100 Q40,30 100,80 L100,100 Z"
          fill="currentColor"
        />
      </svg>

      {/* A second yellow accent line to enhance depth */}
      <svg
        className="absolute bottom-0 left-0 w-full max-w-[600px] h-[300px] text-brand-yellow/10 dark:text-brand-yellow/5 transform -translate-x-10 translate-y-10 animate-pulse duration-[8000ms]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,100 Q30,50 100,90 L100,100 Z"
          fill="currentColor"
        />
      </svg>

      {/* Ambient background lime glow */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-brand-lime/10 dark:bg-brand-lime/5 blur-3xl" />
      <div className="absolute bottom-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-brand-blue/10 dark:bg-brand-blue/5 blur-3xl" />
    </div>
  )
}
