import React from "react";
import logoBde from "../../images/logo-bde.png"; // Import de l'image


interface BdeLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function BdeLogo({ className = "", width = 80, height = 40 }: BdeLogoProps) {
  return (
    <img
      src={logoBde}
      alt="Logo BDE"
      className={className}
      width={width}
      height={height}
    />
  );
  
}