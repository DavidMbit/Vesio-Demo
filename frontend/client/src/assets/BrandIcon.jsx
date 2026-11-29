import React from "react";

export function BrandIcon({ className = "" }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" role="presentation">
        <path d="M4.7 5.5c1.8-1.1 4.2-.5 5.3 1.3l4.9 8.2-5.6 9.5a3.5 3.5 0 0 1-6-3.5l3.7-6.2-3.6-6a3.5 3.5 0 0 1 1.3-4.8Z" />
        <path d="M17.2 14.6 23.5 5a3.5 3.5 0 0 1 5.8 3.8l-8.8 13.4a3.5 3.5 0 0 1-6-3.8l2.7-3.8Z" />
      </svg>
    </span>
  );
}
