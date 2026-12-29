import type { ReactNode } from "react";

/** One small line drawing per period, in the order of `periods`. */
const marks: ReactNode[] = [
  // The earth, half water
  <g key="0">
    <circle cx="60" cy="60" r="44" />
    <path d="M17 66q11-9 21.500 0t21.500 0 21.500 0 21.500 0M22 82q9.500-8 19 0t19 0 19 0 19 0" />
    <path d="M36 44q8-14 22-12M70 30q14 4 18 16" />
  </g>,
  // A tent under counted stars
  <g key="1">
    <path d="M14 100h92M24 100l36-46 36 46M60 54v46M52 100l8-24 8 24" />
    <path d="M22 26v8M18 30h8M50 14v8M46 18h8M84 22v8M80 26h8M102 44v6M99 47h6M36 44v6M33 47h6" />
  </g>,
  // The sea standing up on both sides
  <g key="2">
    <path d="M8 104C12 60 18 34 44 18c-6 14 2 20 6 30-8 12-8 34-4 56z" />
    <path d="M112 104c-4-44-10-70-36-86 6 14-2 20-6 30 8 12 8 34 4 56z" />
    <path d="M54 104l4-28M66 104l-4-28" />
  </g>,
  // Dunes and a pillar of cloud
  <g key="3">
    <path d="M6 92q28-26 54-6t54-10M6 108q36-20 70-6t38-4" />
    <path d="M78 74c-10-6-6-14 0-16-8-6-4-16 4-16-6-8 0-18 8-16 8-2 14 8 8 16 8 0 12 10 4 16 6 2 10 10 0 16z" />
    <circle cx="28" cy="32" r="10" />
  </g>,
  // Walls coming down in the hills
  <g key="4">
    <path d="M6 104q26-40 50-14 24-34 58 4M10 104h100" />
    <path d="M30 62V34h8v8h8v-8h8v8h8v-8h8v22M78 50l10-6 5 8-10 6zM92 66l8-8 7 7-8 8zM76 72l9 2-2 9-9-2z" />
  </g>,
  // A crown
  <g key="5">
    <path d="M18 88V40l22 20 20-32 20 32 22-20v48zM18 100h84" />
    <circle cx="60" cy="24" r="4" />
    <circle cx="18" cy="35" r="4" />
    <circle cx="102" cy="35" r="4" />
  </g>,
  // The same crown, split
  <g key="6">
    <path d="M10 92l-2-48 22 18 18-34 4 24-8 14 8 12-6 16zM114 84l-6-48-19 22-17-28-6 26 8 14-8 12 8 14z" />
  </g>,
  // A harp hung up (Psalm 137)
  <g key="7">
    <path d="M34 100C20 60 26 26 54 18c10 16 26 18 42 14-4 34-24 58-62 68z" />
    <path d="M44 92V32M54 86V28M64 80V34M74 72V35M84 60V35" />
  </g>,
  // A wall going back up at sunrise
  <g key="8">
    <path d="M12 64h96M12 80h96M12 96h96M12 64v32M108 64v32M36 64v16M66 64v16M92 64v16M24 80v16M52 80v16M80 80v16" />
    <path d="M36 54a24 24 0 0 1 48 0M60 12v10M28 24l7 8M92 24l-7 8M14 46l10 3M106 46l-10 3" />
  </g>,
  // Nine lamps
  <g key="9">
    <path d="M60 34v70M42 104h36M12 40a48 40 0 0 0 96 0M24 40a36 30 0 0 0 72 0M36 40a24 20 0 0 0 48 0M48 40a12 10 0 0 0 24 0" />
    <path d="M12 34v-8M24 34v-8M36 34v-8M48 34v-8M60 28V16M72 34v-8M84 34v-8M96 34v-8M108 34v-8" />
  </g>,
  // The cross, with the star behind it
  <g key="10">
    <path d="M54 108V52H32V40h22V18h12v22h22v12H66v56z" />
    <path d="M22 16l14 14M98 16L84 30M14 46h10M96 46h10M26 78l12-12M94 78L82 66" />
  </g>,
  // Pentecost fire over a church
  <g key="11">
    <path d="M24 106V74l36-22 36 22v32zM50 106V90a10 10 0 0 1 20 0v16" />
    <path d="M60 44c-12-6-10-18 0-32 10 14 12 26 0 32zM30 56c-6-4-5-10 0-18 5 8 6 14 0 18zM90 56c-6-4-5-10 0-18 5 8 6 14 0 18z" />
  </g>,
];

export function PeriodMark({ index, className }: { index: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {marks[index]}
    </svg>
  );
}
