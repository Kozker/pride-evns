"use client"

import TextType from "@/components/text-type"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-background text-foreground"
      aria-label="Hero"
    >
      {/* Background video placeholder */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="w-full h-full bg-center bg-cover"
          style={{
            backgroundImage: "url('/event-video-placeholder.jpg')",
            filter: "brightness(0.5)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center gap-6">
        <h1 className="text-balance text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">PRIDE EVENTZ</h1>

        <TextType
          as="p"
          className="text-pretty text-lg md:text-2xl font-medium"
          text={["Creating Unforgettable Experiences", "Turning Moments Into Memories", "Where Dreams Meet Reality"]}
          typingSpeed={38}
          deletingSpeed={22}
          pauseDuration={1800}
          textColors={["var(--primary)"]}
          startOnVisible
          cursorBlinkDuration={0.6}
        />

        <div className="mt-4 flex items-center gap-3">
          <Button
            className="h-11 px-6 text-base font-semibold transition-transform hover:scale-105"
            style={{ backgroundColor: "var(--primary)", color: "var(--background)" }}
            asChild
          >
            <a href="#services">Explore Services</a>
          </Button>
          <Button
            variant="outline"
            className="h-11 px-6 text-base font-semibold border-2 transition-transform hover:scale-105 bg-transparent"
            style={{ borderColor: "var(--primary)", color: "var(--foreground)" }}
            asChild
          >
            <a href="#contact">Get Quote</a>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border border-[color:var(--foreground)]/50 flex items-start justify-center">
          <span className="sr-only">Scroll</span>
          <span className="mt-1 block w-1 h-2 rounded-full bg-foreground animate-bounce" />
        </div>
      </div>
    </section>
  )
}
