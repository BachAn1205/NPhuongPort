import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function BrandLogo({ className = "", width = 109, height = 28 }: BrandLogoProps) {
  return (
    <div className={`relative inline-flex items-center select-none ${className}`}>
      <Image
        src="/sites/three-circles/0-FINFuWlDrvdTGrMGIQHG2CfiNQ.svg"
        alt="three circles brand logo"
        width={width}
        height={height}
        priority
        className="w-auto h-7 object-contain"
      />
    </div>
  );
}
