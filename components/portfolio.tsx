"use client"

import Masonry from "@/components/masonry"
import { useMemo, useState } from "react"

type Item = { id: string; img: string; height: number; url: string; category: "Weddings" | "Corporate" | "Social" }

const baseItems: Item[] = [
  { id: "1", img: "/wedding-decor.jpg", height: 600, url: "#", category: "Weddings" },
  { id: "2", img: "/corporate-stage.jpg", height: 500, url: "#", category: "Corporate" },
  { id: "3", img: "/social-party.jpg", height: 720, url: "#", category: "Social" },
  { id: "4", img: "/outdoor-wedding-ceremony.png", height: 580, url: "#", category: "Weddings" },
  { id: "5", img: "/corporate-expo.jpg", height: 520, url: "#", category: "Corporate" },
  { id: "6", img: "/social-gala.jpg", height: 660, url: "#", category: "Social" },
  { id: "7", img: "/elegant-wedding-reception.png", height: 540, url: "#", category: "Weddings" },
  { id: "8", img: "/corporate-banquet.jpg", height: 700, url: "#", category: "Corporate" },
  { id: "9", img: "/social-outdoor.jpg", height: 620, url: "#", category: "Social" },
]

const tabs = ["All", "Weddings", "Corporate", "Social"] as const
type Tab = (typeof tabs)[number]

export function Portfolio() {
  const [tab, setTab] = useState<Tab>("All")

  const items = useMemo(() => {
    if (tab === "All") return baseItems
    return baseItems.filter((i) => i.category === tab)
  }, [tab])

  return (
    <section id="portfolio" className="relative py-20 md:py-28 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Our Work</h2>
          <div className="flex items-center gap-2">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`h-9 rounded-full px-3 text-sm border transition-colors ${
                  tab === t
                    ? "bg-primary text-background border-primary"
                    : "bg-background text-foreground border-border hover:border-primary/70"
                }`}
                style={
                  tab === t
                    ? { backgroundColor: "var(--primary)", color: "var(--background)", borderColor: "var(--primary)" }
                    : undefined
                }
                aria-pressed={tab === t}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full" style={{ height: "1200px" }}>
          <Masonry
            items={items}
            ease="power3.out"
            duration={0.6}
            stagger={0.06}
            animateFrom="bottom"
            scaleOnHover
            blurToFocus
            colorShiftOnHover
          />
        </div>

        <div className="mt-8 text-center">
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-lg px-6 font-semibold border"
            style={{ borderColor: "var(--primary)", color: "var(--foreground)" }}
          >
            Load more
          </a>
        </div>
      </div>
    </section>
  )
}
