import React from 'react'

// Monochrome landmarks drawn on a shared 80 × 36 grid.
const skylines = {
  Los_Angeles: (
    <>
      <path d="M2 27Q9 21 15 25M57 26l5-4 4 2 5-5 7 5M2 25Q11 24 18 6Q34 40 51 6Q59 24 67 25M3 26h64M16 30V5h4v25M49 30V5h4v25M16 11h4m-4 6h4m-4 6h4m29-12h4m-4 6h4m-4 6h4M25 17v9m6-4v4m7-4v4m6-9v9" />
      <path d="M4 31h17m4 0h10m6 0h21m5 0h9M12 34h6m14 0h13m8 0h5" />
    </>
  ),
  New_York: (
    <>
      <path d="M2 30h76M5 30V20h6v5h3V14h4v-3h3v3h2v16m0-9h5v9m2 0V14h2v-4h2V7h3v3h2v4h2v16M35.5 7V2M41 23h5v-6h5v13m3 0V15l3-6 3 6v15M57 9V5m3 15h6v10m0-16h6v16M34 16v10m3-10v10M17 17v2m0 3v3m52-8v6M7 33h19m8 0h8m7 0h20" />
    </>
  ),
  Toronto: (
    <>
      <path d="M2 30h76M4 30v-7h5v7m2 0a9 7 0 0 1 18 0m-14 0q3-8 10-5M28 30q4-7 4-15h3q0 8 4 15M33.5 11V2M29 12h9l-2 3h-5zM32 9h3m6 21V19h6v11m1 0V12h6v18m-3-15v9m5 6V9h6v21m-3-18v12m3-3h6v9m1 0V16h5v14M6 33h12m6 0h15m10 0h22" />
    </>
  ),
}

export default function Skyline({ zone }) {
  return (
    <svg aria-hidden="true" width="72" height="33" viewBox="0 0 80 36"
      fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      {skylines[zone]}
    </svg>
  )
}
