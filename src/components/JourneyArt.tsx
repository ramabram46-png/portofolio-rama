// Journey card illustrations — hand-drawn inline SVG only (Fusion 1 mockup).
// One small line-art scene per chapter, drawn in currentColor so the card
// variant controls the ink. No AI images, no hotlinks.
export function JourneyArt({ no }: { no: string }) {
  switch (no) {
    case '01':
      return <GradArt />;
    case '02':
      return <BankArt />;
    case '03':
      return <CartArt />;
    case '04':
      return <PeopleChartArt />;
    default:
      return null;
  }
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

/** 2026 — two people + rising bars (apps used by tens of thousands). */
function PeopleChartArt() {
  return (
    <Frame>
      <circle cx="28" cy="28" r="9" />
      <path d="M14 64 C14 51 20 46 28 46 C36 46 42 51 42 64" />
      <circle cx="61" cy="32" r="7" />
      <path d="M51 64 C51 54 55 51 61 51 C67 51 71 54 71 64" />
      <path d="M76 64 V48 M84 64 V40 M90 64 V52" />
      <path d="M72 34 L82 26 L90 31" />
      <path d="M86 26 L90 31 L84 33" />
    </Frame>
  );
}

/** 2023 — shopping cart with a check badge (online store kept running). */
function CartArt() {
  return (
    <Frame>
      <path d="M14 20 H24 L29 58 H72 L79 30 H34" />
      <circle cx="38" cy="70" r="4.5" />
      <circle cx="64" cy="70" r="4.5" />
      <circle cx="76" cy="22" r="11" />
      <path d="M71 22 L75 26 L81 17" />
    </Frame>
  );
}

/** 2021 — bank building (enterprise banking systems). */
function BankArt() {
  return (
    <Frame>
      <path d="M48 14 L84 32 H12 Z" />
      <path d="M20 40 V62 M36 40 V62 M60 40 V62 M76 40 V62" />
      <path d="M12 62 H84 M16 70 H80" />
      <circle cx="48" cy="26" r="2.5" fill="currentColor" stroke="none" />
    </Frame>
  );
}

/** 2016 — graduation cap + books (Informatics Engineering, Salatiga). */
function GradArt() {
  return (
    <Frame>
      <path d="M48 20 L88 34 L48 48 L8 34 Z" />
      <path d="M28 42 V56 C28 64 68 64 68 56 V42" />
      <path d="M88 34 V52" />
      <circle cx="88" cy="57" r="3" />
      <path d="M22 74 H74 M28 82 H68" />
    </Frame>
  );
}
