import type { ReactNode } from 'react';

/** Pictogrammes au trait (24 × 24), couleur = currentColor */
const P: Record<string, ReactNode> = {
  visage: <><circle cx="12" cy="12" r="8.5" /><path d="M9 10h.01M15 10h.01M8.8 14.2c1.8 1.8 4.6 1.8 6.4 0" /></>,
  rire: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 9.5l1.5 1-1.5 1M15.5 9.5l-1.5 1 1.5 1M8 14h8a4 4 0 0 1-8 0Z" /></>,
  coeur: <path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z" />,
  main: <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4.3 15.6a1.6 1.6 0 0 1 2.4-2.1L8 15" />,
  mains: <><path d="M4 14l4-6a1.4 1.4 0 0 1 2.3 1.6L8.5 12.5M8.5 12.5l4-5a1.4 1.4 0 0 1 2.2 1.7l-4 5.3" /><path d="M20 14l-4-6M10.7 14.5 14 19a3 3 0 0 1-4.8 1.2L5 15.5" /></>,
  oeil: <><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  oreille: <path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6M10 9.5a2 2 0 0 1 4 0c0 1.2-1.2 1.7-1.6 2.6" />,
  bulle: <><path d="M4 5.5h16v10H10l-4.5 4v-4H4z" /><path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" strokeWidth="2.6" /></>,
  son: <><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  bras: <><circle cx="12" cy="6" r="2.2" /><path d="M5 4l4 6h6l4-6M9 10v4l-1.5 6M15 10v4l1.5 6" /></>,
  loupe: <><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></>,
  cubes: <><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /><rect x="8.5" y="4.5" width="7" height="7" rx="1" /></>,
  boite: <><path d="M4 11h16v9H4z" /><path d="M12 2.5v6M9.5 6l2.5 2.5L14.5 6" /><circle cx="12" cy="15.5" r="1.6" /></>,
  tissu: <><path d="M3.5 17c2-6 4-9 8.5-9s6.5 3 8.5 9z" /><path d="M8 17c.5-3 1.8-5 4-5" /><circle cx="12" cy="5" r="1.6" /></>,
  pas: <><path d="M7 4c1.7 0 2.5 2 2.5 4.5S8.4 13 7 13s-2.5-2-2.5-4.5S5.3 4 7 4ZM5 15.5h4M17 9c1.7 0 2.5 2 2.5 4.5S18.4 18 17 18s-2.5-2-2.5-4.5S15.3 9 17 9ZM15 20.5h4" /></>,
  ballon: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4zM12 3.5v4M15.5 10l4.3-1.4M14.2 14l2.6 3.7M9.8 14l-2.6 3.7M8.5 10 4.2 8.6" /></>,
  crayon: <><path d="M15.5 4.5l4 4L9 19l-5 1 1-5z" /><path d="M13.5 6.5l4 4" /></>,
  livre: <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Zm0 0v13" />,
  doigt: <path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V11l5 .8a2 2 0 0 1 1.7 2.2l-.6 4A3.5 3.5 0 0 1 14.6 21H11a4 4 0 0 1-3.2-1.6L5 15.6a1.5 1.5 0 0 1 2.3-1.9L9 15.5" />,
  stop: <><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" /><path d="M8.5 12h7" /></>,
  chaise: <path d="M7 3v18M7 12h10v9M7 12V3h9v9M17 21v-4" />,
  groupe: <><circle cx="8" cy="7" r="2.5" /><circle cx="16.5" cy="8" r="2" /><path d="M3.5 20v-2a4.5 4.5 0 0 1 9 0v2M13.5 20v-1.5a3.5 3.5 0 0 1 7 0V20" /></>,
  etoile: <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z" />,
  palette: <><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.5 0 2-1 1.5-2.2-.6-1.4.2-2.8 1.7-2.8H18a2.5 2.5 0 0 0 2.5-2.5A8.5 8.5 0 0 0 12 3.5Z" /><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01" strokeWidth="2.8" /></>,
  maison: <><path d="M4 11 12 4l8 7M6 9.5V20h12V9.5" /><path d="M10 20v-5h4v5" /></>,
  des: <><rect x="4" y="4" width="16" height="16" rx="3.5" /><path d="M8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01" strokeWidth="2.8" /></>,
  soleil: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
  note: <><path d="M9 18V5.5l10-2V16" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>,
  bonhomme: <><circle cx="12" cy="5.5" r="2.5" /><path d="M12 8v7M6 11h12M12 15l-4 6M12 15l4 6" /></>,
  nombres: <path d="M4 8l2-1.5V17M10 8.5a2 2 0 0 1 4 0c0 2-4 4.5-4 8.5h4M17 7h3l-2 3.5a2.5 2.5 0 1 1-2 4" />,
  lettre: <path d="M5 20 11 4h2l6 16M7.5 14h9" />,
  sablier: <path d="M6.5 3h11M6.5 21h11M7.5 3v2.5a4.5 4.5 0 0 0 2 3.7L12 11l2.5-1.8a4.5 4.5 0 0 0 2-3.7V3M7.5 21v-2.5a4.5 4.5 0 0 1 2-3.7L12 13l2.5 1.8a4.5 4.5 0 0 1 2 3.7V21" />,
  flamme: <path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6Z" />,
  perles: <><path d="M3 9c4 6 14 6 18 0" /><circle cx="6" cy="12" r="2" /><circle cx="12" cy="14" r="2" /><circle cx="18" cy="12" r="2" /></>,
  tshirt: <><path d="M8 3.5 3.5 6.5l2 3.5L7.5 9v11.5h9V9l2 1 2-3.5L16 3.5a4 4 0 0 1-8 0Z" /><path d="M12 12h.01M12 15.5h.01" strokeWidth="2.6" /></>,
  couverts: <path d="M7 3v6a2 2 0 0 0 4 0V3M9 11v10M17 21V3c-2 1-3 4-3 8h3" />,
  masque: <><path d="M3.5 6c3 1.5 14 1.5 17 0v5a8.5 8.5 0 0 1-17 0z" /><path d="M7.5 11c.8-.8 2.2-.8 3 0M13.5 11c.8-.8 2.2-.8 3 0M9.5 15.5c1.5 1 3.5 1 5 0" /></>,
  vis: <><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v4h-4" /></>,
  saut: <><circle cx="12" cy="4.5" r="2" /><path d="M8 9l4 1.5L16 9M12 10.5V15l-3 3M12 15l3 3M5 21h14" /></>,
  question: <><circle cx="12" cy="12" r="8.5" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 16.5h.01" /></>,
  pince: <><path d="M6 19c2-1 4-4 5-8l1.5-5a1.5 1.5 0 0 1 2.9.8L14 12M14 12l4-3.5a1.4 1.4 0 0 1 2 2L15 16a7 7 0 0 1-9 3" /><circle cx="15.5" cy="10" r="1.2" /></>,
  assis: <><circle cx="10" cy="5" r="2.2" /><path d="M10 7.5V14h6v5M10 10l4 1M4 20h16" /></>,
  balai: <path d="M15 3 10 13M7 13h6l2 8H5z M8 17v4M11 17v4" />,
};

export default function Picto({ nom, taille = 22 }: { nom: string; taille?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {P[nom] ?? P.etoile}
    </svg>
  );
}
