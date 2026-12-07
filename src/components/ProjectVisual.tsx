import React from 'react';

interface ProjectVisualProps {
  projectId: string;
  className?: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ projectId, className = '' }) => {
  if (projectId === 'ouest-dynamics') {
    return (
      <svg
        viewBox="0 0 800 500"
        className={`w-full h-full block select-none ${className}`}
        role="img"
        aria-label="Aperçu de la plateforme Ouest Dynamics"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="800" height="500" fill="#111214" />
        {/* Outer Application Shell */}
        <rect x="20" y="20" width="760" height="460" fill="#151619" stroke="#26282D" strokeWidth="1" />

        {/* Left Navigation Rail */}
        <rect x="20" y="20" width="142" height="460" fill="#121316" />
        <line x1="162" y1="20" x2="162" y2="480" stroke="#24262B" strokeWidth="1" />
        <text x="38" y="54" fill="#F2F2F0" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500" letterSpacing="1.2">
          OUEST DYNAMICS
        </text>
        <rect x="34" y="76" width="114" height="28" fill="#1D1F24" stroke="#2E3138" strokeWidth="1" />
        <text x="46" y="94" fill="#F2F2F0" fontFamily="Inter, sans-serif" fontSize="11">
          Dashboard
        </text>
        <text x="46" y="128" fill="#7D7F85" fontFamily="Inter, sans-serif" fontSize="11">
          AI Pipelines
        </text>
        <text x="46" y="156" fill="#7D7F85" fontFamily="Inter, sans-serif" fontSize="11">
          Design Tokens
        </text>
        <text x="46" y="184" fill="#7D7F85" fontFamily="Inter, sans-serif" fontSize="11">
          Web &amp; Mobile
        </text>
        <text x="46" y="212" fill="#7D7F85" fontFamily="Inter, sans-serif" fontSize="11">
          Clients
        </text>
        <line x1="36" y1="242" x2="146" y2="242" stroke="#222429" strokeWidth="1" />
        <text x="46" y="268" fill="#5E6066" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1">
          POLES (04)
        </text>
        <text x="46" y="294" fill="#8C8E94" fontFamily="Inter, sans-serif" fontSize="10">
          01 Brand Systems
        </text>
        <text x="46" y="316" fill="#8C8E94" fontFamily="Inter, sans-serif" fontSize="10">
          02 Full-Stack Web
        </text>
        <text x="46" y="338" fill="#8C8E94" fontFamily="Inter, sans-serif" fontSize="10">
          03 AI Automation
        </text>
        <text x="46" y="360" fill="#8C8E94" fontFamily="Inter, sans-serif" fontSize="10">
          04 Growth Data
        </text>

        {/* Top Bar inside App */}
        <line x1="162" y1="64" x2="780" y2="64" stroke="#24262B" strokeWidth="1" />
        <text x="186" y="47" fill="#E6E6E2" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="400">
          Orchestration Studio
        </text>
        <text x="652" y="47" fill="#7D7F85" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1">
          GEMINI · N8N · W3C
        </text>

        {/* Top-Left Card: Pipeline Definition */}
        <rect x="184" y="84" width="286" height="174" fill="#181A1E" stroke="#27292F" strokeWidth="1" />
        <text x="202" y="108" fill="#C4C4BE" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
          Agent Pipeline
        </text>
        <text x="400" y="108" fill="#6E7076" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          ACTIVE
        </text>
        <line x1="202" y1="120" x2="452" y2="120" stroke="#25272D" strokeWidth="1" />
        <text x="202" y="142" fill="#6D7078" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          01  const flow = createOrchestrator({'{'}
        </text>
        <text x="202" y="160" fill="#A3A39E" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          02    model: &quot;gemini-pro&quot;,
        </text>
        <text x="202" y="178" fill="#A3A39E" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          03    tokens: &quot;w3c-design-json&quot;,
        </text>
        <text x="202" y="196" fill="#A3A39E" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          04    privacy: &quot;zero-retention&quot;
        </text>
        <text x="202" y="214" fill="#6D7078" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          05  {'}'});
        </text>
        <text x="202" y="238" fill="#D4D4CE" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          06  await flow.dispatch(deliverables);
        </text>

        {/* Top-Right Card: Smooth Velocity Curve */}
        <rect x="488" y="84" width="272" height="174" fill="#181A1E" stroke="#27292F" strokeWidth="1" />
        <text x="506" y="108" fill="#C4C4BE" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
          Delivery Throughput
        </text>
        <text x="698" y="108" fill="#6E7076" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          30 DAYS
        </text>
        <line x1="506" y1="120" x2="742" y2="120" stroke="#25272D" strokeWidth="1" />
        <line x1="506" y1="158" x2="742" y2="158" stroke="#202227" strokeWidth="1" />
        <line x1="506" y1="196" x2="742" y2="196" stroke="#202227" strokeWidth="1" />
        <line x1="506" y1="234" x2="742" y2="234" stroke="#25272D" strokeWidth="1" />
        <path
          d="M 506 220 C 542 214, 566 172, 602 184 C 638 196, 668 156, 700 162 C 718 165, 730 144, 742 138 L 742 234 L 506 234 Z"
          fill="#262930"
          opacity="0.55"
        />
        <path
          d="M 506 220 C 542 214, 566 172, 602 184 C 638 196, 668 156, 700 162 C 718 165, 730 144, 742 138"
          fill="none"
          stroke="#B6B8BE"
          strokeWidth="1.5"
        />

        {/* Bottom-Left Card: 4 Studio Modules */}
        <rect x="184" y="276" width="286" height="184" fill="#181A1E" stroke="#27292F" strokeWidth="1" />
        <text x="202" y="300" fill="#C4C4BE" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
          Production Modules
        </text>
        <line x1="202" y1="312" x2="452" y2="312" stroke="#25272D" strokeWidth="1" />

        {[
          { y: 334, code: '01', name: 'Brand & UI Systems', state: 'READY' },
          { y: 368, code: '02', name: 'Web & Mobile Apps', state: 'ACTIVE' },
          { y: 402, code: '03', name: 'AI Workflow Agents', state: 'SYNCED' },
          { y: 436, code: '04', name: 'Growth & Attribution', state: 'LIVE' },
        ].map((row) => (
          <g key={row.code}>
            <text x="202" y={row.y} fill="#6E7076" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
              {row.code}
            </text>
            <text x="228" y={row.y} fill="#E4E4E0" fontFamily="Inter, sans-serif" fontSize="11">
              {row.name}
            </text>
            <text x="410" y={row.y} fill="#8C8E94" fontFamily="IBM Plex Mono, monospace" fontSize="9">
              {row.state}
            </text>
            <line x1="202" y1={row.y + 11} x2="452" y2={row.y + 11} stroke="#202227" strokeWidth="1" />
          </g>
        ))}

        {/* Bottom-Right Card: Secondary Graph */}
        <rect x="488" y="276" width="272" height="184" fill="#181A1E" stroke="#27292F" strokeWidth="1" />
        <text x="506" y="300" fill="#C4C4BE" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
          Automation Ratio
        </text>
        <text x="698" y="300" fill="#6E7076" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          Q1 2026
        </text>
        <line x1="506" y1="312" x2="742" y2="312" stroke="#25272D" strokeWidth="1" />
        <line x1="506" y1="354" x2="742" y2="354" stroke="#202227" strokeWidth="1" />
        <line x1="506" y1="396" x2="742" y2="396" stroke="#202227" strokeWidth="1" />
        <line x1="506" y1="436" x2="742" y2="436" stroke="#25272D" strokeWidth="1" />
        <path
          d="M 506 422 C 538 398, 566 410, 598 378 C 632 344, 658 386, 694 352 C 714 334, 728 342, 742 326 L 742 436 L 506 436 Z"
          fill="#262930"
          opacity="0.45"
        />
        <path
          d="M 506 422 C 538 398, 566 410, 598 378 C 632 344, 658 386, 694 352 C 714 334, 728 342, 742 326"
          fill="none"
          stroke="#9EA1AA"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (projectId === 'lign') {
    return (
      <svg
        viewBox="0 0 800 500"
        className={`w-full h-full block select-none ${className}`}
        role="img"
        aria-label="Aperçu de la boutique LIGN"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="800" height="500" fill="#F2F1EC" />

        {/* Subtle Swiss Architectural Grid matching Mockup 01 & 02 */}
        <line x1="0" y1="54" x2="800" y2="54" stroke="#E2E0D8" strokeWidth="1" />
        <line x1="200" y1="54" x2="200" y2="500" stroke="#E6E4DC" strokeWidth="1" />
        <line x1="400" y1="54" x2="400" y2="500" stroke="#E6E4DC" strokeWidth="1" />
        <line x1="600" y1="54" x2="600" y2="500" stroke="#E6E4DC" strokeWidth="1" />
        <line x1="0" y1="205" x2="800" y2="205" stroke="#E6E4DC" strokeWidth="1" />
        <line x1="0" y1="356" x2="800" y2="356" stroke="#E6E4DC" strokeWidth="1" />

        {/* Top Editorial Navigation */}
        <text x="32" y="33" fill="#6E6D68" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="0.8">
          Collections
        </text>
        <text x="108" y="33" fill="#6E6D68" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="0.8">
          Vestiaire
        </text>
        <text x="174" y="33" fill="#6E6D68" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="0.8">
          Abidjan
        </text>

        <text
          x="400"
          y="36"
          textAnchor="middle"
          fill="#181816"
          fontFamily="Georgia, serif"
          fontSize="16"
          letterSpacing="3"
        >
          LIGN
        </text>

        <text x="652" y="33" fill="#6E6D68" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
          30 / 70 OTP
        </text>
        <text x="738" y="33" fill="#181816" fontFamily="Inter, sans-serif" fontSize="10">
          Panier (0)
        </text>

        {/* Editorial Centerpiece Wordmark */}
        <rect x="290" y="218" width="220" height="118" fill="#F2F1EC" />
        <text
          x="400"
          y="292"
          textAnchor="middle"
          fill="#1A1A18"
          fontFamily="Georgia, serif"
          fontSize="44"
          letterSpacing="5"
        >
          LIGN
        </text>

        {/* Grid Editorial Metadata */}
        <text x="32" y="242" fill="#2A2A27" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">
          Édition Abidjan
        </text>
        <text x="32" y="258" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          Veste Structurée Noir
        </text>
        <text x="32" y="274" fill="#787772" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          35 000 FCFA
        </text>

        <text x="224" y="242" fill="#2A2A27" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">
          Paiement Hybride
        </text>
        <text x="224" y="258" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          30 % acompte mobile
        </text>
        <text x="224" y="274" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          70 % à la remise
        </text>

        <text x="624" y="242" fill="#2A2A27" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">
          Confirmation OTP
        </text>
        <text x="624" y="258" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          Webhook temps réel
        </text>
        <text x="624" y="274" fill="#787772" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          CODE #4829
        </text>

        {/* Bottom Editorial Strip */}
        <text x="224" y="424" fill="#2A2A27" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">
          Silhouettes 2026
        </text>
        <text x="224" y="440" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          Pièces en série limitée
        </text>
        <text x="224" y="456" fill="#787772" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          CATALOGUE B2C
        </text>

        <text x="624" y="424" fill="#2A2A27" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">
          Livraison Express
        </text>
        <text x="624" y="440" fill="#787772" fontFamily="Inter, sans-serif" fontSize="9.5">
          Cocody · Marcory · Plateau
        </text>
        <text x="624" y="456" fill="#787772" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          EN PRODUCTION
        </text>
      </svg>
    );
  }

  if (projectId === 'kloset') {
    return (
      <svg
        viewBox="0 0 800 500"
        className={`w-full h-full block select-none ${className}`}
        role="img"
        aria-label="Aperçu de la marketplace mobile Kloset"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="800" height="500" fill="#131B2E" />
        {/* Subtle vertical architectural hairline */}
        <line x1="400" y1="0" x2="400" y2="500" stroke="#1E2942" strokeWidth="1" />

        {/* Centered Mobile Frame (sharp matte bezel matching Mockup 01 dark slate aesthetic) */}
        <rect x="286" y="34" width="228" height="432" rx="22" fill="#0B101D" stroke="#2D3A54" strokeWidth="2" />
        <rect x="296" y="44" width="208" height="412" rx="14" fill="#101829" />

        {/* Dynamic Island Notch */}
        <rect x="372" y="54" width="56" height="10" rx="5" fill="#060911" />

        {/* App Header */}
        <text x="314" y="92" fill="#F2F2F0" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="500">
          My Kloset
        </text>
        <text x="432" y="92" fill="#10B981" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
          ABIDJAN
        </text>

        {/* Highlighted COD / Escrow Status Card */}
        <rect x="312" y="108" width="176" height="92" rx="4" fill="#14332A" stroke="#1E5242" strokeWidth="1" />
        <text x="326" y="130" fill="#86EFAC" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.8">
          SOLDE COD · SANS COMPTE
        </text>
        <text x="326" y="160" fill="#F8FAFC" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="500">
          62 500 F
        </text>
        <text x="326" y="182" fill="#A7F3D0" fontFamily="Inter, sans-serif" fontSize="9.5">
          3 articles prêts à livrer
        </text>
        <rect x="430" y="172" width="46" height="16" rx="2" fill="#059669" />
        <text x="453" y="183" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          COD
        </text>

        {/* Active Listings List */}
        <text x="314" y="226" fill="#7D8CA3" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="0.8">
          SÉLECTION GRAND ABIDJAN
        </text>

        {[
          { y: 242, title: 'Sneakers Archive', meta: 'Seconde main · Cocody', price: '18 000 F' },
          { y: 292, title: 'Montre Acier 40mm', meta: 'Neuf · Plateau', price: '24 500 F' },
          { y: 342, title: 'Sac Technique Noir', meta: 'Vérifié · Marcory', price: '15 000 F' },
        ].map((item) => (
          <g key={item.title}>
            <rect x="312" y={item.y} width="176" height="40" rx="2" fill="#162136" stroke="#22304C" strokeWidth="1" />
            <text x="324" y={item.y + 17} fill="#F2F2F0" fontFamily="Inter, sans-serif" fontSize="10.5" fontWeight="500">
              {item.title}
            </text>
            <text x="324" y={item.y + 31} fill="#8998B0" fontFamily="Inter, sans-serif" fontSize="8.5">
              {item.meta}
            </text>
            <text
              x="478"
              y={item.y + 23}
              textAnchor="end"
              fill="#34D399"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9"
            >
              {item.price}
            </text>
          </g>
        ))}

        {/* Bottom CTA inside Phone */}
        <rect x="312" y="400" width="176" height="32" rx="2" fill="#059669" />
        <text
          x="400"
          y="420"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          letterSpacing="1"
        >
          COMMANDER SANS COMPTE
        </text>
      </svg>
    );
  }

  // Default: OD-01 Brutalist 3D Streetwear Orthogonal Catalog Grid
  const catalogItems = [
    { code: 'TS-01', label: 'Heavy Tee', col: 0, row: 0, tone: '#DEDED9' },
    { code: 'HD-01', label: 'Box Hoodie', col: 1, row: 0, tone: '#B8B8B2' },
    { code: 'JK-01', label: 'Shell Jacket', col: 2, row: 0, tone: '#7C7C78' },
    { code: 'BG-01', label: 'Cross Bag', col: 3, row: 0, tone: '#383835' },
    { code: 'PT-01', label: 'Cargo Pant', col: 0, row: 1, tone: '#C9C9C4' },
    { code: 'SL-01', label: 'Long Sleeve', col: 1, row: 1, tone: '#94948E' },
    { code: 'CP-01', label: 'Panel Cap', col: 2, row: 1, tone: '#585854' },
    { code: 'OD-01', label: '3D Archive', col: 3, row: 1, tone: '#181816' },
  ];

  return (
    <svg
      viewBox="0 0 800 500"
      className={`w-full h-full block select-none ${className}`}
      role="img"
      aria-label="Aperçu du catalogue brutaliste OD-01"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="800" height="500" fill="#F5F5F2" />

      {/* Top Brutalist Bar */}
      <text x="36" y="38" fill="#141414" fontFamily="IBM Plex Mono, monospace" fontSize="13" fontWeight="500" letterSpacing="2">
        OD-01
      </text>
      <text x="400" y="38" textAnchor="middle" fill="#70706C" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="1.5">
        CATALOGUE ORTHOGONAL — 3D VIEW
      </text>
      <text x="764" y="38" textAnchor="end" fill="#70706C" fontFamily="IBM Plex Mono, monospace" fontSize="10">
        08 PIÈCES
      </text>
      <line x1="36" y1="54" x2="764" y2="54" stroke="#DCDCD6" strokeWidth="1" />

      {/* 4x2 Precision Grid */}
      {catalogItems.map((item) => {
        const x = 36 + item.col * 186;
        const y = 76 + item.row * 204;
        return (
          <g key={item.code}>
            <rect x={x} y={y} width="170" height="148" fill="#ECECE7" stroke="#DCDCD6" strokeWidth="1" />
            {/* Orthogonal Blueprint Micro-Grid */}
            <line x1={x + 42} y1={y} x2={x + 42} y2={y + 148} stroke="#E2E2DC" strokeWidth="0.75" />
            <line x1={x + 85} y1={y} x2={x + 85} y2={y + 148} stroke="#E2E2DC" strokeWidth="0.75" />
            <line x1={x + 128} y1={y} x2={x + 128} y2={y + 148} stroke="#E2E2DC" strokeWidth="0.75" />
            <line x1={x} y1={y + 49} x2={x + 170} y2={y + 49} stroke="#E2E2DC" strokeWidth="0.75" />
            <line x1={x} y1={y + 98} x2={x + 170} y2={y + 98} stroke="#E2E2DC" strokeWidth="0.75" />

            {/* Minimalist Architectural Garment Volume */}
            <rect x={x + 54} y={y + 34} width="62" height="80" fill={item.tone} />
            <rect x={x + 62} y={y + 42} width="46" height="64" fill="none" stroke="#F5F5F2" strokeOpacity="0.24" strokeWidth="1" />

            {/* Crisp Monospace Index Caption */}
            <text x={x} y={y + 168} fill="#141414" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500" letterSpacing="1">
              {item.code}
            </text>
            <text x={x + 170} y={y + 168} textAnchor="end" fill="#70706C" fontFamily="Inter, sans-serif" fontSize="9.5">
              {item.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
