import React from "react";

export function TopBar() {
  return (
    <div className="w-full flex items-center justify-between py-6 px-1 text-sm text-[#21151A]">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#44A047] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#44A047]"></span>
        </span>
        <span className="font-sans font-medium text-xs md:text-sm text-[#21151A]">
          available for the project
        </span>
      </div>
      <div className="font-mono text-xs md:text-sm font-semibold tracking-wider flex items-center gap-1.5 text-[#21151A]">
        <span>est.2015</span>
        <span className="text-[#756369]">→</span>
        <span className="text-base font-normal">∞</span>
      </div>
    </div>
  );
}
