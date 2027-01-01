"use client";

import { useEffect, useState } from "react";

/** Pages are prerendered, so the build year goes stale each January until the next deploy. */
export default function CopyrightYear({ buildYear }: { buildYear: number }) {
  const [year, setYear] = useState(buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
