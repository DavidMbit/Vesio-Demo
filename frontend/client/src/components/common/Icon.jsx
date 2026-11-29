import React from "react";

const PATHS = {
  home: <path d="M3.5 10.7 12 3.5l8.5 7.2v9.2a1.6 1.6 0 0 1-1.6 1.6h-4.3v-6.3H11.4v6.3H7.1a1.6 1.6 0 0 1-1.6-1.6z" />,
  box: <><path d="m4 8 8-4 8 4-8 4z" /><path d="M4 8v8l8 4 8-4V8" /><path d="M12 12v8" /></>,
  scale: <><path d="M12 4v16" /><path d="M5 7h14" /><path d="M6.5 7 3.8 12a3.1 3.1 0 0 0 5.4 0z" /><path d="m17.5 7-2.7 5a3.1 3.1 0 0 0 5.4 0z" /><path d="M8 20h8" /></>,
  bookmark: <path d="M6 4.8A2.8 2.8 0 0 1 8.8 2h6.4A2.8 2.8 0 0 1 18 4.8V21l-6-3.6L6 21z" />,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.2 4.2" /></>,
  moon: <path d="M20.1 15.6A8.1 8.1 0 0 1 8.4 3.9 8.2 8.2 0 1 0 20.1 15.6Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.9 4.9 1.4 1.4" /><path d="m17.7 17.7 1.4 1.4" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m4.9 19.1 1.4-1.4" /><path d="m17.7 6.3 1.4-1.4" /></>,
  logout: <><path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10" /><path d="M13 8l4 4-4 4" /><path d="M17 12H8" /></>,
  edit: <><path d="m4 20 4.1-.8L18.7 8.6a2.1 2.1 0 0 0-3-3L5.1 16.2z" /><path d="m14.8 7.2 3 3" /></>,
  trash: <><path d="M4.5 7h15" /><path d="M9 7V4.2h6V7" /><path d="m7 7 .8 12.5h8.4L17 7" /><path d="M10 10v6" /><path d="M14 10v6" /></>,
  external: <><path d="M14 5h5v5" /><path d="m13 11 6-6" /><path d="M19 13v4.5A1.5 1.5 0 0 1 17.5 19h-11A1.5 1.5 0 0 1 5 17.5v-11A1.5 1.5 0 0 1 6.5 5H11" /></>,
  arrowRight: <><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></>,
  chevronDown: <path d="m7 10 5 5 5-5" />,
  chevronRight: <path d="m10 7 5 5-5 5" />,
  check: <path d="m5 12 4 4 10-10" />,
  close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="1.5" /><path d="m5 17 4.5-4.5 3.5 3 2.5-2.5L20 17" /></>,
  link: <><path d="M9.5 14.5 14.5 9.5" /><path d="M7.2 17.2l-1.1 1.1a3.2 3.2 0 0 1-4.4-4.6l4.2-4.2a3.2 3.2 0 0 1 4.6 0" /><path d="m16.8 6.8 1.1-1.1a3.2 3.2 0 0 1 4.4 4.6l-4.2 4.2a3.2 3.2 0 0 1-4.6 0" /></>,
  sliders: <><path d="M4 7h7" /><path d="M16 7h4" /><path d="M4 17h3" /><path d="M12 17h8" /><circle cx="14" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
  spark: <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  car: <><path d="m5 12 1.6-4A2 2 0 0 1 8.5 6.7h7A2 2 0 0 1 17.4 8L19 12" /><path d="M4 12h16v5H4z" /><circle cx="7" cy="17" r="1.4" /><circle cx="17" cy="17" r="1.4" /></>,
  moto: <><circle cx="6.5" cy="16.5" r="2.5" /><circle cx="17.5" cy="16.5" r="2.5" /><path d="m8.5 16.5 3.2-6h3.5l2.3 6" /><path d="M11.8 10.5 10 8h3.4" /><path d="M13 16.5h4.5" /></>,
  phone: <><rect x="7" y="2.8" width="10" height="18.4" rx="2" /><path d="M10.5 5.5h3" /><circle cx="12" cy="18.3" r=".9" /></>,
  monitor: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M9 20h6" /><path d="M12 16v4" /></>,
};

export function Icon({ name, size = 20, strokeWidth = 1.8, className = "" }) {
  const content = PATHS[name];
  if (!content) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  );
}
