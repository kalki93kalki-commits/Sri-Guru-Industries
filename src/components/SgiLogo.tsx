import React from "react";

interface SgiLogoProps {
  className?: string;
  size?: number;
}

export default function SgiLogo({ className = "w-11 h-11", size = 200 }: SgiLogoProps) {
  // Generate dial ticks (every 5 and 10 degrees)
  const ticks = [];
  for (let deg = 0; deg < 360; deg += 5) {
    const isMajor = deg % 10 === 0;
    const tickLen = isMajor ? 10 : 6;
    const strokeWidth = isMajor ? 0.9 : 0.5;
    const strokeColor = isMajor ? "#334155" : "#64748b";

    ticks.push(
      <line
        key={deg}
        x1="100"
        y1={12 + (isMajor ? 0 : 2)}
        x2="100"
        y2={12 + tickLen}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        transform={`rotate(${deg}, 100, 100)`}
      />
    );

    // Render major labels (every 20 degrees to avoid clutter)
    if (deg % 20 === 0) {
      // In the original, labels are radially oriented inside the ring
      ticks.push(
        <text
          key={`txt-${deg}`}
          x="100"
          y="28"
          fontSize="7"
          fontWeight="700"
          fontFamily="monospace, ui-monospace"
          fill="#1e293b"
          textAnchor="middle"
          // Rotate around center, then make sure label orientation looks aligned along the circle radius
          transform={`rotate(${deg}, 100, 100)`}
        >
          {deg}
        </text>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Soft 3D drop shadow for depth */}
        <filter id="mesh-shadow" x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.45" />
        </filter>
        <filter id="glass-depth" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.6" />
        </filter>

        {/* 3D Gold gradient for S-G-I mechanical components */}
        <linearGradient id="goldMachined" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" /> {/* bright yellow gold highlight */}
          <stop offset="25%" stopColor="#eab308" /> {/* gold */}
          <stop offset="50%" stopColor="#ca8a04" /> {/* burnished brass */}
          <stop offset="75%" stopColor="#854d0e" /> {/* deep warm bronze */}
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        {/* Silver steel gradient for outer protractor ring */}
        <linearGradient id="silverSteel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" /> {/* slate-50 */}
          <stop offset="30%" stopColor="#cbd5e1" /> {/* slate-300 */}
          <stop offset="50%" stopColor="#e2e8f0" /> {/* slate-200 */}
          <stop offset="75%" stopColor="#94a3b8" /> {/* slate-400 */}
          <stop offset="90%" stopColor="#475569" /> {/* slate-600 */}
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>

        {/* Dark core backplate gradient */}
        <radialGradient id="darkCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="70%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
      </defs>

      {/* Outer steel frame */}
      <circle cx="100" cy="100" r="96" stroke="#94a3b8" strokeWidth="1" fill="url(#silverSteel)" filter="url(#mesh-shadow)" />

      {/* Internal dark slate dial background */}
      <circle cx="100" cy="100" r="77" fill="url(#darkCore)" stroke="#475569" strokeWidth="1.2" />

      {/* Inner dial frame highlight list */}
      <circle cx="100" cy="100" r="76" stroke="#f1f5f9" strokeWidth="0.5" strokeOpacity="0.2" fill="none" />

      {/* Scale dial ticks and markings */}
      <g opacity="0.95">
        {ticks}
      </g>

      {/* Reflections on the dark background (Subtle specular shine arcs) */}
      <path
        d="M 32,100 A 68,68 0 0,1 168,100"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="40 120"
        opacity="0.08"
      />
      <path
        d="M 40,100 A 60,60 0 0,0 160,100"
        stroke="#ffffff"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="10 80"
        opacity="0.05"
      />

      {/* S-G-I Brand letter forms styled as mechanical devices */}
      <g filter="url(#glass-depth)" transform="translate(0, 2)">
        {/* ================= LETTER 'S' (Heavy Caliper Arm) ================= */}
        {/* Base thick spline for S */}
        <path
          d="M 76,82 C 55,83 52,102 70,107 C 88,111 82,126 66,126 C 53,126 53,115 54,113"
          stroke="url(#goldMachined)"
          strokeWidth="9.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Machined rib inlay details for S */}
        <path
          d="M 74,82 C 58,83 55,102 70,107 C 85,111 80,126 68,126"
          stroke="#ca8a04"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.8"
        />
        {/* Specular highlights on top of S */}
        <path
          d="M 75,80 C 58,81 56,100 70,105"
          stroke="#fef08a"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
        {/* Little hinge pin on S to make it look mechanical */}
        <circle cx="58" cy="120" r="1.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.5" />
        <circle cx="70" cy="88" r="1.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.5" />


        {/* ================= LETTER 'G' (Mechanical G-Clamp) ================= */}
        {/* Outer C-Frame of the clamp */}
        <path
          d="M 118,84 C 98,81 88,96 88,107 C 88,119 100,128 116,126 C 122,125 125,120 125,117 C 125,113 118,113 115,113"
          stroke="url(#goldMachined)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Machined inner detail of C-Frame */}
        <path
          d="M 116,84 C 100,81 92,96 92,107 C 92,119 101,124 114,123"
          stroke="#854d0e"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        {/* Inner golden adjusting bolt (screw thread running horizontally) */}
        <line x1="113" y1="105" x2="128" y2="105" stroke="url(#goldMachined)" strokeWidth="4.5" />
        {/* Horizontal threat ridges */}
        <line x1="117" y1="103" x2="117" y2="107" stroke="#1e293b" strokeWidth="0.8" />
        <line x1="120" y1="103" x2="120" y2="107" stroke="#1e293b" strokeWidth="0.8" />
        <line x1="123" y1="103" x2="123" y2="107" stroke="#1e293b" strokeWidth="0.8" />
        <line x1="126" y1="103" x2="126" y2="107" stroke="#1e293b" strokeWidth="0.8" />

        {/* Silver Hex Nut on the bolt */}
        <rect x="127" y="101" width="5" height="8" rx="0.8" fill="url(#silverSteel)" stroke="#475569" strokeWidth="0.6" />
        <line x1="129.5" y1="101" x2="129.5" y2="109" stroke="#94a3b8" strokeWidth="0.5" />


        {/* ================= LETTER 'I' (Micrometer Spindle) ================= */}
        {/* Heavy T-bar vertical stem on the right */}
        <line x1="151" y1="80" x2="151" y2="124" stroke="url(#goldMachined)" strokeWidth="8" strokeLinecap="round" />
        {/* T-bar cross handle at the top */}
        <line x1="145" y1="78" x2="157" y2="78" stroke="url(#goldMachined)" strokeWidth="6" strokeLinecap="round" />
        {/* Bottom flat anvil plate */}
        <path d="M 143,124 L 159,124" stroke="url(#goldMachined)" strokeWidth="3.5" strokeLinecap="round" />
        {/* Thread neck details */}
        <line x1="151" y1="94" x2="151" y2="108" stroke="#ca8a04" strokeWidth="9" />
        {/* Thread groovelines */}
        <line x1="147.5" y1="97" x2="154.5" y2="97" stroke="#854d0e" strokeWidth="0.8" />
        <line x1="147.5" y1="101" x2="154.5" y2="101" stroke="#854d0e" strokeWidth="0.8" />
        <line x1="147.5" y1="105" x2="154.5" y2="105" stroke="#854d0e" strokeWidth="0.8" />
        {/* Center shining highlight on I column */}
        <line x1="151" y1="82" x2="151" y2="122" stroke="#fef08a" strokeWidth="1" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}
