"use client"

import { Facebook, Mail, Phone } from "lucide-react"
import { NavLinks } from "./nav-links"
import Image from "next/image"

export function Hero() {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <div className="mb-6 flex items-center gap-6">
          <div className="relative h-28 w-28 overflow-hidden rounded-lg border-4 border-primary shadow-lg">
            <Image
              src="/profile-picture.png"
              alt="Clarence Luis"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          <span className="text-pretty">Clarence Luis</span>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-primary sm:text-xl">
          Virtual Assistant & Legal Assistant
        </h2>
        <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
          Detail-oriented professional bringing administrative precision and legal-grade organization to every project.
        </p>

        <NavLinks />
      </div>

      <ul className="mt-8 flex items-center gap-5" aria-label="Contact info">
        <li>
          <a
            href="tel:+639064901708"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Phone"
          >
            <Phone className="h-6 w-6" />
          </a>
        </li>
        <li>
          <a
            href="mailto:clarenceluisdandan04@gmail.com"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </li>
        <li>
          <a
            href="https://facebook.com/ClarenceLuis"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Facebook (opens in new tab)"
          >
            <Facebook className="h-6 w-6" />
          </a>
        </li>
      </ul>
    </header>
  ) 
}
