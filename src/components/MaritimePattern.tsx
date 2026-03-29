'use client'

// Grandes illustrations SVG outline maritimes positionnées en coins
// Reprend exactement la DA du menu hebdomadaire print
export default function MaritimePattern() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">

      {/* Coin haut gauche — Grand poisson */}
      <svg
        className="absolute -top-10 -left-10 w-[42vw] max-w-[520px] opacity-[0.09]"
        viewBox="0 0 320 200" fill="none"
      >
        <path d="M60,100 C65,45 150,15 240,50 C270,62 285,80 288,100 C285,120 270,138 240,150 C150,185 65,155 60,100 Z" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M60,100 L10,60 M60,100 L10,140" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M10,60 Q18,100 10,140" stroke="white" strokeWidth="2.5" fill="none"/>
        <path d="M140,22 C160,5 200,8 230,30" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        <path d="M140,22 L145,50" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M230,30 L228,50" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M155,178 C175,198 205,192 225,170" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M200,80 C215,65 235,72 230,90" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="252" cy="95" r="8" stroke="white" strokeWidth="2.5" fill="none"/>
        <circle cx="254" cy="93" r="2.5" fill="white"/>
        <path d="M288,100 Q295,104 288,108" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M170,70 Q178,80 170,90" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M190,65 Q198,75 190,85" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M150,75 Q158,85 150,95" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M175,105 Q183,115 175,125" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
      </svg>

      {/* Coin haut droit — Crabe */}
      <svg
        className="absolute -top-5 -right-10 w-[38vw] max-w-[460px] opacity-[0.09]"
        viewBox="0 0 280 220" fill="none"
      >
        <ellipse cx="140" cy="110" rx="55" ry="40" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M100,95 Q140,80 180,95" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
        <path d="M95,110 Q140,98 185,110" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7"/>
        <path d="M95,100 C70,85 45,80 35,65" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M35,65 C25,55 20,48 28,42 C36,36 44,44 38,52" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M35,65 C28,72 22,75 20,68 C18,61 28,55 35,60" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M185,100 C210,85 235,80 245,65" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M245,65 C255,55 260,48 252,42 C244,36 236,44 242,52" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M245,65 C252,72 258,75 260,68 C262,61 252,55 245,60" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M108,130 L80,160" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M118,140 L95,175" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M130,145 L115,182" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M172,130 L200,160" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M162,140 L185,175" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M150,145 L165,182" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <line x1="125" y1="75" x2="118" y2="60" stroke="white" strokeWidth="2"/>
        <circle cx="116" cy="57" r="5" stroke="white" strokeWidth="2" fill="none"/>
        <line x1="155" y1="75" x2="162" y2="60" stroke="white" strokeWidth="2"/>
        <circle cx="164" cy="57" r="5" stroke="white" strokeWidth="2" fill="none"/>
      </svg>

      {/* Coin bas gauche — Coquille Saint-Jacques */}
      <svg
        className="absolute -bottom-10 -left-5 w-[36vw] max-w-[420px] opacity-[0.09]"
        viewBox="0 0 260 240" fill="none"
      >
        <path d="M130,220 C60,220 15,165 15,110 C15,55 70,20 130,20 C190,20 245,55 245,110 C245,165 200,220 130,220 Z" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M105,220 Q130,230 155,220" stroke="white" strokeWidth="2.5" fill="none"/>
        <path d="M130,220 L130,20" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L45,55" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L18,130" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L215,55" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L242,130" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L75,30" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M130,220 L185,30" stroke="white" strokeWidth="1.5" opacity="0.7"/>
        <path d="M42,145 Q130,105 218,145" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5"/>
        <path d="M28,120 Q130,72 232,120" stroke="white" strokeWidth="1.2" fill="none" opacity="0.4"/>
        <path d="M15,95 Q10,108 15,120" stroke="white" strokeWidth="2" fill="none"/>
        <path d="M245,95 Q250,108 245,120" stroke="white" strokeWidth="2" fill="none"/>
      </svg>

      {/* Coin bas droit — Poisson inversé */}
      <svg
        className="absolute -bottom-8 -right-8 w-[40vw] max-w-[480px] opacity-[0.09]"
        viewBox="0 0 300 180" fill="none"
      >
        <path d="M240,90 C235,45 155,18 75,48 C48,58 32,72 30,90 C32,108 48,122 75,132 C155,162 235,135 240,90 Z" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M240,90 L285,55 M240,90 L285,125" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        <path d="M285,55 Q278,90 285,125" stroke="white" strokeWidth="2.5" fill="none"/>
        <path d="M155,24 C138,8 105,10 82,28" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M155,24 L153,48" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M82,28 L84,48" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M105,78 C92,62 72,68 76,85" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="55" cy="87" r="7" stroke="white" strokeWidth="2.5" fill="none"/>
        <circle cx="53" cy="85" r="2.5" fill="white"/>
        <path d="M130,65 Q122,74 130,83" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M112,68 Q104,77 112,86" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
        <path d="M148,60 Q140,69 148,78" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6"/>
      </svg>

    </div>
  )
}
