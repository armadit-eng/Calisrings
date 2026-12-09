import React from 'react';
import { DiagramId } from '../data/ringsCurriculum';

interface RingDiagramProps {
  id: DiagramId;
  mode: 'correct' | 'wrong';
}

const GOOD = '#0F766E';
const GOOD_LIGHT = '#CCFBF1';
const BAD = '#B91C1C';
const BAD_LIGHT = '#FEE2E2';
const INK = '#141413';
const STRAP = '#575753';
const RING_WOOD = '#C78A47';
const LIME = '#C4F500';

export const RingDiagram: React.FC<RingDiagramProps> = ({ id, mode }) => {
  const isCorrect = mode === 'correct';
  const accent = isCorrect ? GOOD : BAD;
  const accentSoft = isCorrect ? GOOD_LIGHT : BAD_LIGHT;

  return (
    <div className="relative w-full aspect-[4/3] bg-white border border-[#E2E2DC] overflow-hidden select-none">
      {/* Subtle architectural blueprint grid */}
      <svg
        viewBox="0 0 480 360"
        className="w-full h-full"
        role="img"
        aria-label={`Diagram teknik ${id} - ${isCorrect ? 'Postur Benar' : 'Kesalahan Umum'}`}
      >
        <defs>
          <pattern id="techGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#EFEFEA" strokeWidth="1" />
          </pattern>
          <marker
            id="arrowGood"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill={GOOD} />
          </marker>
          <marker
            id="arrowBad"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill={BAD} />
          </marker>
        </defs>

        <rect width="480" height="360" fill="url(#techGrid)" />

        {/* Overhead mounting bar */}
        <line x1="60" y1="22" x2="420" y2="22" stroke={INK} strokeWidth="5" strokeLinecap="round" />

        {id === 'support-rto' && (
          <g>
            {/* Front view: Two straps & rings */}
            <line x1="168" y1="22" x2={isCorrect ? 162 : 178} y2="175" stroke={STRAP} strokeWidth="4" />
            <line x1="312" y1="22" x2={isCorrect ? 318 : 302} y2="175" stroke={STRAP} strokeWidth="4" />

            {/* Rings (RTO rotated outward vs inward/neutral) */}
            <ellipse
              cx={isCorrect ? 162 : 178}
              cy="188"
              rx={isCorrect ? 16 : 9}
              ry="18"
              fill="none"
              stroke={RING_WOOD}
              strokeWidth="6"
            />
            <ellipse
              cx={isCorrect ? 318 : 302}
              cy="188"
              rx={isCorrect ? 16 : 9}
              ry="18"
              fill="none"
              stroke={RING_WOOD}
              strokeWidth="6"
            />

            {/* Athlete Front View */}
            {/* Head */}
            <circle
              cx="240"
              cy={isCorrect ? 74 : 92}
              r="18"
              fill="#E5E5DF"
              stroke={INK}
              strokeWidth="2.5"
            />
            {/* Neck & Shoulders */}
            <path
              d={
                isCorrect
                  ? 'M 200 108 L 280 108 L 266 190 L 214 190 Z'
                  : 'M 198 92 L 282 92 L 266 186 L 214 186 Z'
              }
              fill="#D4D4CD"
              stroke={INK}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Legs */}
            <path
              d={
                isCorrect
                  ? 'M 218 190 L 222 315 M 262 190 L 258 315'
                  : 'M 218 186 L 204 300 M 262 186 L 274 300'
              }
              stroke={INK}
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Arms */}
            <path
              d={
                isCorrect
                  ? 'M 200 108 L 166 186 M 280 108 L 314 186'
                  : 'M 198 92 L 182 140 L 178 186 M 282 92 L 298 140 L 302 186'
              }
              fill="none"
              stroke={INK}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Joint & Alignment Annotations */}
            {isCorrect ? (
              <g>
                {/* Shoulder depression arrows */}
                <line x1="202" y1="86" x2="202" y2="104" stroke={GOOD} strokeWidth="2.5" markerEnd="url(#arrowGood)" />
                <line x1="278" y1="86" x2="278" y2="104" stroke={GOOD} strokeWidth="2.5" markerEnd="url(#arrowGood)" />
                {/* RTO outward arrows */}
                <path d="M 142 215 Q 158 228 176 218" fill="none" stroke={GOOD} strokeWidth="2.5" markerStart="url(#arrowGood)" />
                <path d="M 338 215 Q 322 228 304 218" fill="none" stroke={GOOD} strokeWidth="2.5" markerStart="url(#arrowGood)" />
                {/* Clear gap callout */}
                <rect x="78" y="132" width="68" height="22" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1" />
                <text x="112" y="147" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  CELAH 3CM
                </text>
                <rect x="175" y="232" width="130" height="24" rx="3" fill={LIME} stroke={INK} strokeWidth="1.5" />
                <text x="240" y="248" textAnchor="middle" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700" fill={INK}>
                  RTO 30°–45° · 180°
                </text>
              </g>
            ) : (
              <g>
                {/* Shrugged shoulders */}
                <line x1="200" y1="112" x2="200" y2="94" stroke={BAD} strokeWidth="2.5" markerEnd="url(#arrowBad)" />
                <line x1="280" y1="112" x2="280" y2="94" stroke={BAD} strokeWidth="2.5" markerEnd="url(#arrowBad)" />
                {/* Bent elbow & strap touching circles */}
                <circle cx="182" cy="140" r="14" fill={BAD_LIGHT} fillOpacity="0.6" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <circle cx="298" cy="140" r="14" fill={BAD_LIGHT} fillOpacity="0.6" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <rect x="64" y="128" width="98" height="22" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1" />
                <text x="113" y="143" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  NEMPEL STRAP
                </text>
                <rect x="155" y="42" width="170" height="22" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1" />
                <text x="240" y="57" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  BAHU TERANGKAT &amp; SIKU TEKUK
                </text>
              </g>
            )}
          </g>
        )}

        {id === 'false-grip' && (
          <g>
            {/* Close-up side view of wrist & ring */}
            <line x1="240" y1="22" x2="240" y2="120" stroke={STRAP} strokeWidth="6" />
            {/* Ring cross-section */}
            <circle cx="240" cy="168" r="52" fill="none" stroke={RING_WOOD} strokeWidth="16" />
            <circle cx="240" cy="168" r="44" fill="none" stroke="#9C6830" strokeWidth="1.5" />

            {isCorrect ? (
              <g>
                {/* Forearm vertical & wrist folded OVER top of bottom ring arc */}
                <path
                  d="M 218 320 L 218 228 Q 218 196 242 192 Q 268 192 272 214 Q 272 232 252 232"
                  fill="none"
                  stroke={INK}
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Highlight wrist contact patch on ring */}
                <circle cx="236" cy="208" r="14" fill={LIME} fillOpacity="0.85" stroke={GOOD} strokeWidth="2.5" />
                <line x1="236" y1="208" x2="325" y2="208" stroke={GOOD} strokeWidth="2" strokeDasharray="4 3" />
                <rect x="305" y="176" width="144" height="40" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1.2" />
                <text x="377" y="193" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  PANGKAL TELAPAK
                </text>
                <text x="377" y="208" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={GOOD}>
                  MENUMPU DI ATAS RING
                </text>
                <rect x="44" y="255" width="144" height="36" rx="3" fill={LIME} stroke={INK} strokeWidth="1.5" />
                <text x="116" y="271" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={INK}>
                  SIAP TRANSISI
                </text>
                <text x="116" y="284" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={INK}>
                  MUSCLE-UP MULUS
                </text>
              </g>
            ) : (
              <g>
                {/* Regular finger hang below ring */}
                <path
                  d="M 240 325 L 240 232 Q 240 212 256 212"
                  fill="none"
                  stroke={INK}
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle cx="244" cy="218" r="14" fill={BAD_LIGHT} fillOpacity="0.8" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <rect x="285" y="196" width="160" height="40" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1.2" />
                <text x="365" y="213" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  HANYA JARI MENGGANTUNG
                </text>
                <text x="365" y="228" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={BAD}>
                  MENTOK SAAT TRANSISI
                </text>
              </g>
            )}
          </g>
        )}

        {id === 'ring-dip' && (
          <g>
            {/* Side view at bottom of dip */}
            <line x1="210" y1="22" x2="210" y2="178" stroke={STRAP} strokeWidth="5" />
            <ellipse cx="210" cy="194" rx="14" ry="18" fill="none" stroke={RING_WOOD} strokeWidth="6" />

            {isCorrect ? (
              <g>
                {/* Torso slight forward lean, shoulder at ring level, elbow straight back */}
                {/* Legs */}
                <line x1="186" y1="228" x2="196" y2="328" stroke={INK} strokeWidth="14" strokeLinecap="round" />
                {/* Torso */}
                <line x1="186" y1="228" x2="224" y2="165" stroke={INK} strokeWidth="18" strokeLinecap="round" />
                {/* Head */}
                <circle cx="236" cy="140" r="16" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                {/* Arm: shoulder (224,165) -> elbow back (162,170) -> hand at ring (210,190) */}
                <path
                  d="M 224 165 L 166 172 L 210 190"
                  fill="none"
                  stroke={INK}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Depth alignment line */}
                <line x1="120" y1="188" x2="340" y2="188" stroke={GOOD} strokeWidth="1.5" strokeDasharray="5 4" />
                <rect x="260" y="150" width="166" height="36" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1.2" />
                <text x="343" y="165" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  BAHU TURUN PENUH
                </text>
                <text x="343" y="179" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={GOOD}>
                  CONDONG 10°–15° · SIKU RAPAT
                </text>
              </g>
            ) : (
              <g>
                {/* Shallow half rep, elbow flared, shoulder rolled forward */}
                <line x1="196" y1="210" x2="206" y2="320" stroke={INK} strokeWidth="14" strokeLinecap="round" />
                <line x1="196" y1="210" x2="220" y2="132" stroke={INK} strokeWidth="18" strokeLinecap="round" />
                <circle cx="228" cy="108" r="16" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                <path
                  d="M 220 132 L 156 146 L 210 190"
                  fill="none"
                  stroke={INK}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="220" cy="132" r="16" fill={BAD_LIGHT} fillOpacity="0.65" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <line x1="120" y1="188" x2="310" y2="188" stroke={BAD} strokeWidth="1.5" strokeDasharray="5 4" />
                <rect x="255" y="114" width="174" height="38" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1.2" />
                <text x="342" y="130" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  HALF-REP (KURANG DALAM)
                </text>
                <text x="342" y="144" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={BAD}>
                  BAHU JATUH KE DEPAN
                </text>
              </g>
            )}
          </g>
        )}

        {id === 'ring-row' && (
          <g>
            {/* Side view: Strap from top left to ring */}
            <line x1="170" y1="22" x2="170" y2="165" stroke={STRAP} strokeWidth="5" />
            <ellipse cx="170" cy="180" rx="14" ry="18" fill="none" stroke={RING_WOOD} strokeWidth="6" />
            {/* Floor line */}
            <line x1="40" y1="316" x2="440" y2="316" stroke={INK} strokeWidth="2" />

            {isCorrect ? (
              <g>
                {/* Straight rigid hollow plank from heel (380,312) -> hip (276,256) -> shoulder (172,200) */}
                <line x1="380" y1="312" x2="172" y2="200" stroke={INK} strokeWidth="16" strokeLinecap="round" />
                <circle cx="144" cy="186" r="15" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                {/* Arm pulling ring to chest */}
                <path d="M 172 200 L 142 232 L 170 185" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                {/* Alignment guide line */}
                <line x1="158" y1="186" x2="395" y2="314" stroke={GOOD} strokeWidth="2" strokeDasharray="6 4" />
                <rect x="242" y="148" width="186" height="38" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1.2" />
                <text x="335" y="164" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  GARIS TUBUH LURUS 180°
                </text>
                <text x="335" y="178" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={GOOD}>
                  RING MENYENTUH DADA
                </text>
              </g>
            ) : (
              <g>
                {/* Sagging hips! */}
                <path d="M 380 312 L 265 296 L 172 214" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="148" cy="190" r="15" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                <path d="M 172 214 L 166 238 L 170 185" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
                <circle cx="265" cy="296" r="16" fill={BAD_LIGHT} fillOpacity="0.7" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <line x1="265" y1="264" x2="265" y2="290" stroke={BAD} strokeWidth="2.5" markerEnd="url(#arrowBad)" />
                <rect x="236" y="176" width="182" height="38" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1.2" />
                <text x="327" y="192" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  PINGGUL MELOROT JATUH
                </text>
                <text x="327" y="206" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={BAD}>
                  DAHU MENJULUR · ROM PENDEK
                </text>
              </g>
            )}
          </g>
        )}

        {id === 'muscle-up' && (
          <g>
            {/* Transition sequence: tight roll through vs wide chicken wing */}
            <line x1="220" y1="22" x2="220" y2="175" stroke={STRAP} strokeWidth="5" />
            <ellipse cx="220" cy="190" rx="15" ry="18" fill="none" stroke={RING_WOOD} strokeWidth="6" />

            {isCorrect ? (
              <g>
                {/* Athlete chest rolling fast forward over ring, tight elbows */}
                <line x1="184" y1="234" x2="178" y2="330" stroke={INK} strokeWidth="14" strokeLinecap="round" />
                <line x1="184" y1="234" x2="236" y2="168" stroke={INK} strokeWidth="18" strokeLinecap="round" />
                <circle cx="256" cy="148" r="16" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                {/* False grip elbow tight behind ring */}
                <path d="M 236 168 L 194 180 L 220 190" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                {/* Transition arc arrow */}
                <path d="M 218 148 Q 246 122 272 146" fill="none" stroke={GOOD} strokeWidth="3" markerEnd="url(#arrowGood)" />
                <rect x="278" y="128" width="164" height="40" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1.2" />
                <text x="360" y="145" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  GULUNG BAHU KE DEPAN
                </text>
                <text x="360" y="159" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={GOOD}>
                  FALSE GRIP + SIKU RAPAT
                </text>
              </g>
            ) : (
              <g>
                {/* Stuck below ring, legs kipping backward, wide arm */}
                <path d="M 192 252 L 156 318" stroke={INK} strokeWidth="14" strokeLinecap="round" />
                <line x1="192" y1="252" x2="200" y2="188" stroke={INK} strokeWidth="18" strokeLinecap="round" />
                <circle cx="196" cy="162" r="16" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                <path d="M 200 188 L 154 156 L 220 190" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="154" cy="156" r="14" fill={BAD_LIGHT} fillOpacity="0.7" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <rect x="262" y="150" width="180" height="40" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1.2" />
                <text x="352" y="167" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  CHICKEN WING &amp; KIPPING
                </text>
                <text x="352" y="181" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={BAD}>
                  SIKU MELEBAR · GRIP LEPAS
                </text>
              </g>
            )}
          </g>
        )}

        {id === 'front-lever' && (
          <g>
            {/* Side view: Straight-arm horizontal lever */}
            <line x1="146" y1="22" x2="146" y2="145" stroke={STRAP} strokeWidth="5" />
            <ellipse cx="146" cy="160" rx="14" ry="18" fill="none" stroke={RING_WOOD} strokeWidth="6" />

            {isCorrect ? (
              <g>
                {/* Straight locked arm from ring (146,162) to shoulder (196,246) */}
                <line x1="146" y1="162" x2="196" y2="246" stroke={INK} strokeWidth="10" strokeLinecap="round" />
                {/* Horizontal body from shoulder (196,246) to hip (288,246) to toes (398,246) */}
                <line x1="196" y1="246" x2="398" y2="246" stroke={INK} strokeWidth="16" strokeLinecap="round" />
                <circle cx="168" cy="246" r="15" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                {/* Horizontal alignment reference */}
                <line x1="140" y1="246" x2="425" y2="246" stroke={GOOD} strokeWidth="2" strokeDasharray="6 4" />
                <rect x="234" y="152" width="192" height="40" rx="3" fill={accentSoft} stroke={GOOD} strokeWidth="1.2" />
                <text x="330" y="169" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={GOOD}>
                  SIKU TERKUNCI 180°
                </text>
                <text x="330" y="183" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={GOOD}>
                  BAHU–PINGGUL–KAKI SEJAJAR
                </text>
              </g>
            ) : (
              <g>
                {/* Bent elbow & drooping hips */}
                <path d="M 146 162 L 166 205 L 204 232" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 204 232 L 292 276 L 388 292" fill="none" stroke={INK} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="182" cy="222" r="15" fill="#E5E5DF" stroke={INK} strokeWidth="2.5" />
                <circle cx="166" cy="205" r="14" fill={BAD_LIGHT} fillOpacity="0.7" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <circle cx="292" cy="276" r="15" fill={BAD_LIGHT} fillOpacity="0.7" stroke={BAD} strokeWidth="2" strokeDasharray="3 2" />
                <rect x="232" y="146" width="196" height="40" rx="3" fill={BAD_LIGHT} stroke={BAD} strokeWidth="1.2" />
                <text x="330" y="163" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700" fill={BAD}>
                  SIKU MENEKUK &amp; PINGGUL JATUH
                </text>
                <text x="330" y="177" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono" fill={BAD}>
                  KEHILANGAN TEGANGAN LATS
                </text>
              </g>
            )}
          </g>
        )}

        {/* Corner technical badge (clean unboxed text) */}
        <text
          x="20"
          y="344"
          fontSize="10"
          fontFamily="JetBrains Mono"
          fontWeight="600"
          fill={accent}
        >
          {isCorrect ? 'POSTUR IDEAL · TARGET BIOMEKANIK' : 'KESALAHAN UMUM · HINDARI POLA INI'}
        </text>
        <text
          x="460"
          y="344"
          textAnchor="end"
          fontSize="10"
          fontFamily="JetBrains Mono"
          fill="#787872"
        >
          CALIS RINGS LAB
        </text>
      </svg>
    </div>
  );
};
