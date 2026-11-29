import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { NavbarWithAuth } from "@/components/navbar-with-auth"
import { GUIDE_PAGES, SILO_PAGES, getAlternates, SITE_URL } from "@/lib/seo"

export const metadata: Metadata = {
  title: { absolute: "Guides énergie en Wallonie | Factures, contrats et démarches" },
  description:
    "Guides pratiques pour comprendre une facture d’énergie, examiner un contrat et préparer une démarche en Wallonie. Informations distinctes de l’outil officiel CompaCWaPE.",
  alternates: getAlternates("/guides"),
  openGraph: {
    title: "Guides énergie en Wallonie | Jeconomisemonenergie.eu",
    description:
      "Repères pratiques sur les factures, les contrats et les démarches énergie en Wallonie.",
    url: `${SITE_URL}/guides`,
    locale: "fr_BE",
    type: "website",
  },
}

const guideLinks = [
  ...GUIDE_PAGES.map((page) => ({
    href: `/guides/${page.slug}`,
    title: page.h1,
    description: page.description,
  })),
  ...SILO_PAGES.filter((page) => page.region.includes("Wallonie")).map((page) => ({
    href: `/${page.slug}`,
    title: page.h1,
    description: page.description,
  })),
]

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavbarWithAuth />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-primary">Ressources énergie · Wallonie</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Guides pour comprendre l’énergie en Wallonie
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Des repères pour lire une facture, examiner les conditions d’un contrat et préparer vos démarches. Jeconomisemonenergie.eu est un service privé d’accompagnement avec estimation indicative; pour comparer les offres disponibles en Wallonie, utilisez CompaCWaPE.
          </p>
          <a
            href="https://www.compacwape.be/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm font-medium text-primary underline underline-offset-4"
          >
            Accéder à CompaCWaPE, le comparateur officiel de la CWaPE
          </a>
        </header>

        <section aria-labelledby="liste-guides" className="mt-10">
          <h2 id="liste-guides" className="text-xl font-semibold text-foreground md:text-2xl">
            Guides et ressources
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guideLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:bg-primary/5"
                >
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
