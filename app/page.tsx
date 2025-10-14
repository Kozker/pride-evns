import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { CurvedDivider } from "@/components/curved-divider"
import { Portfolio } from "@/components/portfolio"

export default function Page() {
  return (
    <main
      className="scroll-smooth bg-background text-foreground"
      style={{
        // Tokens: keep to 3-5 colors max
        // Primary brand gold, dark background, white foreground, muted gray, card
        ["--primary" as any]: "#D4AF37",
        ["--background" as any]: "#111111",
        ["--foreground" as any]: "#FFFFFF",
        ["--muted" as any]: "#1a1a1a",
        ["--card" as any]: "#151515",
        ["--card-foreground" as any]: "#FFFFFF",
        ["--border" as any]: "color-mix(in oklab, var(--foreground) 10%, var(--background))",
      }}
    >
      <Navbar />
      <Hero />
      <Services />
      <CurvedDivider />
      <Portfolio />
      {/* TODO: Add About, Testimonials, Process, Contact, and Footer sections next */}
    </main>
  )
}
