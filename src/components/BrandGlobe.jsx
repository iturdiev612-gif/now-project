import { useId } from 'react';
import Earth from './Earth.jsx';

// Keep the original lettering, but exclude its baked-in globe and double-edged ring.
export default function BrandGlobe({ paused = false, destination = false }) {
  const clipId = `forge-lettering-${useId().replace(/:/g, '')}`;
  const orbitMaskId = `${clipId}-orbit`;
  return <div className="globe-art" data-logo-destination={destination || undefined}>
    <Earth paused={paused} />
    <svg className="globe-orbit" viewBox="0 0 1456 1088" aria-hidden="true">
      <defs><mask id={orbitMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1456" height="1088">
        <rect width="1456" height="1088" fill="white" />
        <circle cx="728" cy="535" r="371" fill="black" />
        <path d="M-500 1187 L1956 -119 L2600 1400 L0 1800 Z" fill="white" />
      </mask></defs>
      <g mask={`url(#${orbitMaskId})`}><ellipse cx="728" cy="534" rx="640" ry="145" transform="rotate(-28 728 534)" /></g>
    </svg>
    <svg className="globe-wordmark" viewBox="0 0 1456 1088" role="img" aria-label="FORGE KG — Global Tech Community">
      <defs><clipPath id={clipId}>
        <rect x="58" y="72" width="1340" height="43" />
        <polygon points="179,424 1390,424 1315,577 103,577" />
        <rect x="64" y="604" width="1330" height="42" />
      </clipPath></defs>
      <image href="assets/forge-logo-hd.png" width="1456" height="1088" clipPath={`url(#${clipId})`} />
    </svg>
  </div>;
}
