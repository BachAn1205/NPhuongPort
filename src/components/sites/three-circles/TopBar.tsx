import React from "react";

export function TopBar() {
  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between py-5 px-1 text-sm text-[#21151A] gap-2 border-b border-[#21151A]/10">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#44A047] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#44A047]"></span>
        </span>
        <span className="font-sans font-medium text-xs md:text-sm text-[#21151A]">
          Hanoi - Amsterdam High School for the Gifted (Class of 2027)
        </span>
      </div>
      <div className="font-mono text-xs md:text-sm font-semibold tracking-wider flex items-center gap-1.5 text-[#756369]">
        <span>History</span>
        <span>•</span>
        <span>Arts</span>
        <span>•</span>
        <span className="text-[#D93863]">Social Impact</span>
      </div>
    </div>
  );
}
