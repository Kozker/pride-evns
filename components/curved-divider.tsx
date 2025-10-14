"use client"

import CurvedLoop from "@/components/curved-loop"

export function CurvedDivider() {
  return (
    <section
      aria-label="Curved text divider"
      className="relative py-8 bg-gradient-to-b from-[color:var(--background)] to-[color:color-mix(in oklab,var(--background) 85%, black)]"
    >
      <CurvedLoop
        marqueeText="CREATING MEMORIES • CRAFTING EXPERIENCES • CELEBRATING LIFE"
        speed={1.6}
        curveAmount={360}
        direction="left"
        className="fill-[color:var(--primary)]"
        interactive
      />
    </section>
  )
}
