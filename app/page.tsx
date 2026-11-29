import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { NavbarWithAuth } from "@/components/navbar-with-auth"
import { HeroSection } from "@/components/hero-section"
import { HeroCalculator } from "@/components/hero-calculator"
import { ClientTypeProvider } from "@/components/client-type-context"

const TarifsSection = dynamic(() => import("@/components/tarifs-section").then((mod) => mod.TarifsSection))
const TrustSection = dynamic(() => import("@/components/trust-section").then((mod) => mod.TrustSection))
const FeatureSection = dynamic(() => import("@/components/feature-section").then((mod) => mod.FeatureSection))
const SuppliersSection = dynamic(() => import("@/components/suppliers-section").then((mod) => mod.SuppliersSection))
const SavingsCards = dynamic(() => import("@/components/savings-cards").then((mod) => mod.SavingsCards))
const TestimonialsSection = dynamic(() => import("@/components/testimonials-section").then((mod) => mod.TestimonialsSection))
const TestimonialsGallery = dynamic(() => import("@/components/testimonials-gallery").then((mod) => mod.TestimonialsGallery))
const LifestyleSection = dynamic(() => import("@/components/lifestyle-section").then((mod) => mod.LifestyleSection))
const FAQSection = dynamic(() => import("@/components/faq-section").then((mod) => mod.FAQSection))
const FinalCTASection = dynamic(() => import("@/components/final-cta-section").then((mod) => mod.FinalCTASection))
const Footer = dynamic(() => import("@/components/footer").then((mod) => mod.Footer))
const MobileStickyCTA = dynamic(() => import("@/components/mobile-sticky-cta").then((mod) => mod.MobileStickyCTA))

export const metadata: Metadata = {
  title: { absolute: "Comparateur énergie en Wallonie | Électricité et gaz" },
  description: "En Wallonie, préparez votre démarche pour l’électricité ou le gaz. Estimation indicative, étapes expliquées et parcours adaptés aux particuliers et pros.",
  alternates: {
    canonical: "https://jeconomisemonenergie.eu/",
    languages: {
      "fr-BE": "https://jeconomisemonenergie.eu/",
      "x-default": "https://jeconomisemonenergie.eu/",
    },
  },
  openGraph: {
    title: "Comparateur énergie en Wallonie | Jeconomisemonenergie.eu",
    description: "Un parcours énergie destiné aux particuliers et professionnels de Wallonie.",
    url: "https://jeconomisemonenergie.eu/",
    locale: "fr_BE",
    type: "website",
  },
}

export default function HomePage() {
  return (
    <ClientTypeProvider>
      <main className="min-h-screen">
        <NavbarWithAuth />
        <HeroSection />
        <section id="calculateur" className="py-12 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mb-8 text-center md:mb-10">
              <h2 className="text-xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl text-balance">
                Faites le point sur votre situation énergétique.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                Indiquez votre facture mensuelle pour obtenir une estimation indicative. Elle ne remplace pas une comparaison de tarifs personnalisée.
              </p>
            </div>
            <HeroCalculator />
          </div>
        </section>
        <section aria-labelledby="parcours-accompagnement" className="border-y border-border bg-card py-12 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 md:px-6 lg:px-8">
            <div>
              <h2 id="parcours-accompagnement" className="text-xl font-bold tracking-tight text-foreground md:text-3xl">
                Un parcours d’accompagnement pour votre énergie en Wallonie
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                Choisissez le parcours qui correspond à votre situation, particulier ou professionnel, puis renseignez les éléments demandés sur votre contrat et votre consommation. Ces informations servent à préparer votre demande d’accompagnement; elles ne déclenchent pas automatiquement un changement de fournisseur.
              </p>
              <ol className="mt-5 list-inside list-decimal space-y-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                <li>Décrivez votre situation et le type d’énergie concerné.</li>
                <li>Ajoutez les renseignements utiles sur votre consommation et votre contrat.</li>
                <li>Relisez les informations avant de transmettre votre demande.</li>
                <li>Un conseiller peut ensuite reprendre contact pour examiner les prochaines étapes avec vous.</li>
              </ol>
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground md:text-3xl">
                Comprendre l’estimation et la comparaison tarifaire
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                Le simulateur fournit un repère indicatif à partir des informations saisies. Ce résultat n’est ni un devis ni une économie garantie : il ne repose pas sur une comparaison exhaustive et actualisée en temps réel de toutes les offres adaptées à votre profil.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Pour comparer des tarifs, vérifiez les fiches tarifaires en vigueur, les frais fixes, les composantes de réseau et prélèvements, ainsi que la durée et les conditions du contrat. Les offres et leur disponibilité peuvent varier selon la situation et le lieu de fourniture en Wallonie.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                Le parcours vous aide à structurer une demande; il ne remplace pas la lecture des conditions contractuelles ni les outils officiels de comparaison.
              </p>
            </div>
          </div>
        </section>
        <TarifsSection />
        <TrustSection />
        <FeatureSection />
        <SuppliersSection />
        <SavingsCards />
        <TestimonialsSection />
        <TestimonialsGallery />
        <LifestyleSection />
        <FAQSection />
        <FinalCTASection />
        <Footer />
        <MobileStickyCTA />
      </main>
    </ClientTypeProvider>
  )
}
