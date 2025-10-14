"use client"

import TrueFocus from "@/components/true-focus"
import { Briefcase, HeartHandshake, PartyPopper } from "lucide-react"

const services = [
  {
    icon: Briefcase,
    title: "Corporate Events",
    desc: "Conferences, Product Launches, Team Building",
  },
  {
    icon: HeartHandshake,
    title: "Weddings",
    desc: "Traditional, Destination, Reception Planning",
  },
  {
    icon: PartyPopper,
    title: "Social Events",
    desc: "Birthdays, Anniversaries, Private Parties",
  },
]

export function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-background text-foreground">
      <div className="container mx-auto px-4">
        <h2 className="text-balance text-3xl md:text-4xl font-extrabold tracking-tight mb-8">Our Expertise</h2>

        <div className="mb-10">
          <TrueFocus
            sentence="Corporate Weddings Social"
            blurAmount={6}
            borderColor="var(--primary)"
            glowColor="color-mix(in oklab, var(--primary) 70%, transparent)"
            animationDuration={0.45}
            pauseBetweenAnimations={0.8}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="rounded-xl p-6 bg-card text-card-foreground border border-border hover:border-primary/60 transition-colors"
            >
              <Icon className="w-8 h-8 mb-4 text-[color:var(--primary)]" aria-hidden="true" />
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-sm opacity-90">{desc}</p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--primary)] hover:opacity-80"
                aria-label={`Learn more about ${title}`}
              >
                Learn More
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
