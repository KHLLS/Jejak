import React from 'react';

interface IconProps {
  className?: string;
}

/* 16-bit Pixel Compass Icon for Explorer */
export const PixelCompassIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="5" y="1" width="6" height="2" fill="#1F3B30" />
    <rect x="3" y="3" width="2" height="2" fill="#1F3B30" />
    <rect x="11" y="3" width="2" height="2" fill="#1F3B30" />
    <rect x="1" y="5" width="2" height="6" fill="#1F3B30" />
    <rect x="13" y="5" width="2" height="6" fill="#1F3B30" />
    <rect x="3" y="11" width="2" height="2" fill="#1F3B30" />
    <rect x="11" y="11" width="2" height="2" fill="#1F3B30" />
    <rect x="5" y="13" width="6" height="2" fill="#1F3B30" />
    <rect x="5" y="3" width="6" height="10" fill="#FFFFFF" />
    <rect x="3" y="5" width="10" height="6" fill="#FFFFFF" />
    {/* Compass Needle */}
    <rect x="9" y="4" width="2" height="2" fill="#22C58B" />
    <rect x="7" y="6" width="2" height="2" fill="#22C58B" />
    <rect x="7" y="8" width="2" height="2" fill="#1F3B30" />
    <rect x="5" y="10" width="2" height="2" fill="#1F3B30" />
  </svg>
);

/* 16-bit Pixel Flag / Path Map Icon for Preparer */
export const PixelMapIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="3" y="2" width="2" height="12" fill="#1F3B30" />
    <rect x="5" y="2" width="8" height="2" fill="#1F3B30" />
    <rect x="5" y="4" width="6" height="4" fill="#22C58B" />
    <rect x="11" y="4" width="2" height="4" fill="#1F3B30" />
    <rect x="5" y="8" width="8" height="2" fill="#1F3B30" />
    <rect x="2" y="13" width="12" height="2" fill="#1F3B30" />
    <rect x="7" y="5" width="2" height="2" fill="#FFFFFF" />
  </svg>
);

/* 16-bit Pixel Card / Note Icon for Contributor */
export const PixelCardIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="2" width="12" height="2" fill="#1F3B30" />
    <rect x="2" y="12" width="12" height="2" fill="#1F3B30" />
    <rect x="2" y="4" width="2" height="8" fill="#1F3B30" />
    <rect x="12" y="4" width="2" height="8" fill="#1F3B30" />
    <rect x="4" y="4" width="8" height="8" fill="#FFFFFF" />
    <rect x="5" y="5" width="3" height="2" fill="#22C58B" />
    <rect x="5" y="8" width="6" height="1" fill="#1F3B30" />
    <rect x="5" y="10" width="4" height="1" fill="#465B52" />
  </svg>
);

/* 16-bit Pixel Student Profile Icon */
export const PixelProfileIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="2" y="1" width="12" height="14" fill="#FFFFFF" />
    <rect x="2" y="1" width="12" height="2" fill="#1F3B30" />
    <rect x="2" y="13" width="12" height="2" fill="#1F3B30" />
    <rect x="1" y="2" width="2" height="12" fill="#1F3B30" />
    <rect x="13" y="2" width="2" height="12" fill="#1F3B30" />
    {/* Avatar head & shoulders */}
    <rect x="6" y="4" width="4" height="3" fill="#22C58B" />
    <rect x="5" y="8" width="6" height="2" fill="#1F3B30" />
    {/* Checklist bar */}
    <rect x="4" y="11" width="8" height="1" fill="#465B52" />
  </svg>
);

/* 16-bit Pixel Match / Magnifier Icon */
export const PixelMatchIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="4" y="2" width="6" height="2" fill="#1F3B30" />
    <rect x="2" y="4" width="2" height="6" fill="#1F3B30" />
    <rect x="10" y="4" width="2" height="6" fill="#1F3B30" />
    <rect x="4" y="10" width="6" height="2" fill="#1F3B30" />
    <rect x="4" y="4" width="6" height="6" fill="#B9F4DC" />
    {/* Target center dot */}
    <rect x="6" y="6" width="2" height="2" fill="#0A6B3B" />
    {/* Handle */}
    <rect x="10" y="10" width="2" height="2" fill="#1F3B30" />
    <rect x="12" y="12" width="2" height="2" fill="#1F3B30" />
  </svg>
);

/* 16-bit Pixel Campus Building Icon */
export const PixelCampusIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
    <rect x="7" y="1" width="2" height="2" fill="#22C58B" />
    <rect x="4" y="3" width="8" height="2" fill="#1F3B30" />
    <rect x="2" y="5" width="12" height="2" fill="#1F3B30" />
    <rect x="3" y="7" width="10" height="6" fill="#FFFFFF" />
    <rect x="2" y="7" width="2" height="6" fill="#1F3B30" />
    <rect x="12" y="7" width="2" height="6" fill="#1F3B30" />
    <rect x="5" y="8" width="2" height="2" fill="#22C58B" />
    <rect x="9" y="8" width="2" height="2" fill="#22C58B" />
    <rect x="7" y="11" width="2" height="2" fill="#1F3B30" />
    <rect x="1" y="13" width="14" height="2" fill="#1F3B30" />
  </svg>
);

/*
 * Panoramic 16-bit Pixel-Art Campus-to-Internship Scene for Jejak
 * Left: Multi-campus university gate & clock hall
 * Center: Stepped emerald trail with milestone signpost
 * Right: Tech office building + pixel "ACCEPTED!" speech bubble
 * Zero animal mascots; 100% Emerald Trail palette.
 */
export const CampusToCareerScene: React.FC<{ className?: string }> = ({ className = 'w-full' }) => (
  <svg
    viewBox="0 0 640 132"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle White Pixel Clouds */}
    <g fill="#FFFFFF" opacity="0.85">
      <rect x="42" y="18" width="28" height="6" />
      <rect x="48" y="12" width="16" height="6" />
      <rect x="240" y="14" width="36" height="6" />
      <rect x="248" y="8" width="20" height="6" />
      <rect x="448" y="20" width="24" height="6" />
      <rect x="454" y="14" width="12" height="6" />
    </g>

    {/* Distant Stepped Sage Hills */}
    <g fill="#CCEBD9">
      <rect x="0" y="112" width="640" height="20" />
      <rect x="16" y="104" width="110" height="8" />
      <rect x="36" y="96" width="70" height="8" />
      <rect x="190" y="106" width="130" height="6" />
      <rect x="215" y="98" width="80" height="8" />
      <rect x="390" y="104" width="160" height="8" />
      <rect x="420" y="96" width="100" height="8" />
    </g>

    {/* LEFT: University Campus Hall */}
    <g>
      {/* Flagpole on roof */}
      <rect x="92" y="28" width="3" height="20" fill="#1F3B30" />
      <rect x="95" y="28" width="14" height="8" fill="#22C58B" />
      <rect x="95" y="28" width="14" height="2" fill="#1F3B30" />
      <rect x="107" y="28" width="2" height="8" fill="#1F3B30" />
      <rect x="95" y="36" width="14" height="2" fill="#1F3B30" />

      {/* Pediment Roof */}
      <rect x="64" y="46" width="58" height="6" fill="#1F3B30" />
      <rect x="50" y="52" width="86" height="8" fill="#1F3B30" />
      <rect x="56" y="54" width="74" height="4" fill="#22C58B" />

      {/* Main Hall Body */}
      <rect x="54" y="60" width="78" height="72" fill="#FFFFFF" />
      <rect x="54" y="60" width="4" height="72" fill="#1F3B30" />
      <rect x="128" y="60" width="4" height="72" fill="#1F3B30" />

      {/* Columns & Windows */}
      <rect x="66" y="70" width="10" height="14" fill="#1F3B30" />
      <rect x="68" y="72" width="6" height="10" fill="#B9F4DC" />
      <rect x="88" y="70" width="10" height="14" fill="#1F3B30" />
      <rect x="90" y="72" width="6" height="10" fill="#FFF0CF" />
      <rect x="110" y="70" width="10" height="14" fill="#1F3B30" />
      <rect x="112" y="72" width="6" height="10" fill="#B9F4DC" />

      {/* Campus Entrance Arch */}
      <rect x="82" y="96" width="22" height="36" fill="#1F3B30" />
      <rect x="86" y="100" width="14" height="32" fill="#EEF6F1" />
      <rect x="92" y="100" width="2" height="32" fill="#1F3B30" />

      {/* Side Pixel Tree */}
      <rect x="28" y="104" width="6" height="28" fill="#1F3B30" />
      <rect x="18" y="84" width="26" height="22" fill="#129A6A" />
      <rect x="22" y="76" width="18" height="8" fill="#22C58B" />
      <rect x="18" y="84" width="26" height="3" fill="#1F3B30" />
      <rect x="18" y="103" width="26" height="3" fill="#1F3B30" />
    </g>

    {/* CENTER: Stepping-Stone Internship Trail + Pixel Signpost */}
    <g>
      {/* Dotted Emerald Path connecting Campus to Office */}
      <rect x="150" y="118" width="14" height="6" fill="#22C58B" />
      <rect x="150" y="124" width="14" height="2" fill="#1F3B30" />
      <rect x="176" y="114" width="14" height="6" fill="#22C58B" />
      <rect x="176" y="120" width="14" height="2" fill="#1F3B30" />
      <rect x="204" y="118" width="14" height="6" fill="#22C58B" />
      <rect x="204" y="124" width="14" height="2" fill="#1F3B30" />
      <rect x="234" y="114" width="14" height="6" fill="#22C58B" />
      <rect x="234" y="120" width="14" height="2" fill="#1F3B30" />
      <rect x="336" y="116" width="14" height="6" fill="#22C58B" />
      <rect x="336" y="122" width="14" height="2" fill="#1F3B30" />
      <rect x="366" y="112" width="14" height="6" fill="#22C58B" />
      <rect x="366" y="118" width="14" height="2" fill="#1F3B30" />
      <rect x="396" y="116" width="14" height="6" fill="#22C58B" />
      <rect x="396" y="122" width="14" height="2" fill="#1F3B30" />

      {/* Pixel Trail Signpost */}
      <rect x="288" y="68" width="6" height="64" fill="#1F3B30" />
      {/* Upper arrow board pointing right */}
      <rect x="266" y="74" width="52" height="14" fill="#FFFFFF" />
      <rect x="266" y="72" width="52" height="2" fill="#1F3B30" />
      <rect x="266" y="88" width="52" height="2" fill="#1F3B30" />
      <rect x="264" y="74" width="2" height="14" fill="#1F3B30" />
      <rect x="318" y="76" width="4" height="10" fill="#1F3B30" />
      <rect x="322" y="79" width="4" height="4" fill="#1F3B30" />
      <rect x="272" y="79" width="26" height="4" fill="#22C58B" />
      <rect x="304" y="79" width="8" height="4" fill="#1F3B30" />

      {/* Lower board */}
      <rect x="272" y="96" width="42" height="12" fill="#EEF6F1" />
      <rect x="272" y="94" width="42" height="2" fill="#1F3B30" />
      <rect x="272" y="108" width="42" height="2" fill="#1F3B30" />
      <rect x="270" y="96" width="2" height="12" fill="#1F3B30" />
      <rect x="314" y="96" width="2" height="12" fill="#1F3B30" />
      <rect x="278" y="100" width="24" height="4" fill="#1F3B30" />
    </g>

    {/* RIGHT: Modern Tech Office Tower + "ACCEPTED!" Pixel Speech Bubble */}
    <g>
      {/* Speech Bubble ("ACCEPTED!") */}
      <rect x="404" y="20" width="92" height="24" fill="#FFFFFF" />
      <rect x="404" y="18" width="92" height="2" fill="#1F3B30" />
      <rect x="404" y="44" width="92" height="2" fill="#1F3B30" />
      <rect x="402" y="20" width="2" height="24" fill="#1F3B30" />
      <rect x="496" y="20" width="2" height="24" fill="#1F3B30" />
      {/* Tail pointing to office */}
      <rect x="498" y="30" width="6" height="4" fill="#FFFFFF" />
      <rect x="498" y="28" width="6" height="2" fill="#1F3B30" />
      <rect x="498" y="34" width="6" height="2" fill="#1F3B30" />
      <rect x="504" y="30" width="2" height="4" fill="#1F3B30" />
      {/* Crisp mono label inside bubble */}
      <text
        x="450"
        y="36"
        textAnchor="middle"
        fill="#0A6B3B"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="11"
        fontWeight="700"
      >
        ACCEPTED!
      </text>

      {/* Office Tower Main Structure */}
      <rect x="514" y="34" width="76" height="98" fill="#FFFFFF" />
      <rect x="514" y="34" width="76" height="4" fill="#1F3B30" />
      <rect x="514" y="34" width="4" height="98" fill="#1F3B30" />
      <rect x="586" y="34" width="4" height="98" fill="#1F3B30" />

      {/* Roof Accent */}
      <rect x="526" y="26" width="52" height="8" fill="#1F3B30" />
      <rect x="530" y="28" width="44" height="4" fill="#22C58B" />

      {/* Pixel Office Windows Grid */}
      <rect x="526" y="46" width="12" height="12" fill="#B9F4DC" />
      <rect x="546" y="46" width="12" height="12" fill="#22C58B" />
      <rect x="566" y="46" width="12" height="12" fill="#B9F4DC" />

      <rect x="526" y="66" width="12" height="12" fill="#FFF0CF" />
      <rect x="546" y="66" width="12" height="12" fill="#B9F4DC" />
      <rect x="566" y="66" width="12" height="12" fill="#22C58B" />

      <rect x="526" y="86" width="12" height="12" fill="#B9F4DC" />
      <rect x="546" y="86" width="12" height="12" fill="#FFF0CF" />
      <rect x="566" y="86" width="12" height="12" fill="#B9F4DC" />

      {/* Office Lobby Door */}
      <rect x="540" y="108" width="24" height="24" fill="#1F3B30" />
      <rect x="544" y="112" width="16" height="20" fill="#22C58B" />
      <rect x="551" y="112" width="2" height="20" fill="#1F3B30" />

      {/* Small Pixel Shrub */}
      <rect x="600" y="114" width="24" height="18" fill="#129A6A" />
      <rect x="604" y="108" width="16" height="6" fill="#22C58B" />
      <rect x="600" y="114" width="24" height="2" fill="#1F3B30" />
    </g>
  </svg>
);
