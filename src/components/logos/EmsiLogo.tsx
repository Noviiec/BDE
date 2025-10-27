import { ImageWithFallback } from '../figma/ImageWithFallback';

interface EmsiLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function EmsiLogo({ className = "", width = 120, height = 40 }: EmsiLogoProps) {
  return (
    <div className={`inline-block ${className}`} style={{ width, height }}>
      <ImageWithFallback
        src="https://alpharepgroup.com/emsi/images/ajax-document-loader.png"
        alt="EMSI Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}