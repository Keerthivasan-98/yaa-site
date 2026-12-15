"use client";

import { useEffect, useState } from "react";

/** Footer year: baked in at build time, then kept current in the browser. */
export default function Year() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
