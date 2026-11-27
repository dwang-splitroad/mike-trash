"use client"

import { useEffect, useState } from "react"

// Pages are pre-rendered at build time, so the server can only know the build year.
// The first render uses that year (passed in from the server) so it matches the
// pre-rendered HTML; after the page loads, it switches to the visitor's current
// year. That keeps the footer right even if the site isn't redeployed after New Year's.
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <>{year}</>
}
