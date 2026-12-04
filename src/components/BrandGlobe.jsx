import { useId } from 'react';
import Earth from './Earth.jsx';

// Slanted slices preserve the original metallic lettering as it assembles.
const letterEdges = [179, 338, 514, 711, 869, 1035, 1245, 1390];
const letters = [...'FORGEKG'];

export default function BrandGlobe({ paused = false, destination = false, assemble = true, bare = false }) {
  const clipId = `forge-lettering-${useId().replace(/:/g, '')}`;
  const orbitMaskId = `${clipId}-orbit`;
  return <div className={`globe-art${destination ? ` logo-assembly ${assemble ? 'is-assembling' : 'is-waiting'}` : ''}${bare ? ' is-bare' : ''}`} data-logo-destination={destination || undefined}>
    <Earth paused={paused} />
    <svg className="globe-orbit" viewBox="0 0 1456 1088" aria-hidden="true">
      <defs><mask id={orbitMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1456" height="1088">
        <rect width="1456" height="1088" fill="white" />
        <circle cx="728" cy="535" r="371" fill="black" />
        <path d="M-500 1187 L1956 -119 L2600 1400 L0 1800 Z" fill="white" />
      </mask></defs>
      <g mask={`url(#${orbitMaskId})`}><g className="orbit-embrace"><ellipse pathLength="1" cx="728" cy="534" rx="640" ry="145" transform="rotate(-28 728 534)" /></g></g>
    </svg>
    <svg className="globe-wordmark" viewBox="0 0 1456 1088" role="img" aria-label="FORGE KG — Global Tech Community">
      <defs><clipPath id={clipId}>
        <rect x="58" y="72" width="1340" height="43" />
        <rect x="64" y="604" width="1330" height="42" />
      </clipPath></defs>
      <g className="globe-signature"><image href="assets/forge-logo-hd.png" width="1456" height="1088" clipPath={`url(#${clipId})`} /></g>
      {letters.map((letter, index) => {
        const left = letterEdges[index], right = letterEdges[index + 1];
        const id = `${clipId}-${index}`;
        return <g key={id}>
          <defs><clipPath id={id}><polygon points={`${left},424 ${right},424 ${right - 75},577 ${left - 76},577`} /></clipPath></defs>
          <g className="globe-letter" style={{ '--letter-index': index, '--letter-x': `${(index - 3) * 85}px`, '--letter-y': `${index % 2 ? -155 : 155}px`, '--letter-turn': `${(index - 3) * 5}deg` }}>
            <image href="assets/forge-logo-hd.png" width="1456" height="1088" clipPath={`url(#${id})`} />
          </g>
        </g>;
      })}
    </svg>
  </div>;
}
