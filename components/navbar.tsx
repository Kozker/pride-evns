"use client"

import CardNav from "@/components/card-nav"

const items = [
  {
    label: "Services",
    bgColor: "var(--card)",
    textColor: "var(--foreground)",
    links: [
      { label: "Our Expertise", href: "#services", ariaLabel: "Go to services" },
      { label: "Corporate", href: "#services", ariaLabel: "Corporate services" },
    ],
  },
  {
    label: "Portfolio",
    bgColor: "var(--card)",
    textColor: "var(--foreground)",
    links: [
      { label: "All Work", href: "#portfolio", ariaLabel: "Go to portfolio" },
      { label: "Weddings", href: "#portfolio", ariaLabel: "Wedding portfolio" },
    ],
  },
  {
    label: "Contact",
    bgColor: "var(--card)",
    textColor: "var(--foreground)",
    links: [
      { label: "Get Quote", href: "#contact", ariaLabel: "Go to contact" },
      { label: "About", href: "#about", ariaLabel: "Go to about" },
    ],
  },
]

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <CardNav
        logo="/pride-eventz-logo.jpg"
        logoAlt="Pride Eventz logo"
        items={items}
        className="backdrop-blur supports-[backdrop-filter]:backdrop-blur"
        baseColor="color-mix(in oklab, var(--background) 65%, transparent)"
        menuColor="var(--foreground)"
        buttonBgColor="var(--primary)"
        buttonTextColor="var(--background)"
      />
    </header>
  )
}
