import type { Metadata } from "next"
import { GuidePageTemplate, type GuideSection } from "@/components/guide-page-template"
import { GUIDE_PAGES, getAlternates, SITE_URL } from "@/lib/seo"

const page = GUIDE_PAGES.find((item) => item.slug === "facture-electricite-gaz-wallonie")!

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: getAlternates(`/guides/${page.slug}`),
  openGraph: {
    title: page.title,
    description: page.description,
    url: `${SITE_URL}/guides/${page.slug}`,
    locale: "fr_BE",
    type: "article",
  },
}

const intro =
  "Une facture d’électricité ou de gaz rassemble plusieurs postes qui ne dépendent pas tous du fournisseur. Ce guide vous aide à repérer votre consommation, à distinguer le prix de l’énergie des autres composantes et à préparer une comparaison adaptée à votre situation en Wallonie."

const highlights = [
  "Facture d’électricité et de gaz",
  "Prix du kWh et frais distincts",
  "Repères pour comparer en Wallonie",
  "Sources officielles vérifiées le 29 novembre 2026",
]

const sections: GuideSection[] = [
  {
    id: "reperer-informations",
    heading: "Les informations à repérer sur votre facture",
    blocks: [
      {
        type: "paragraph",
        text: "Commencez par la période facturée, le type d’énergie, votre consommation en kWh et les index mentionnés. Une facture de régularisation peut rapprocher les montants déjà payés de la consommation mesurée ou estimée sur la période; vérifiez les relevés et les dates avant de tirer une conclusion sur l’évolution de votre consommation.",
      },
      {
        type: "bullets",
        items: [
          "La période de consommation et le type de relevé (réel, communiqué ou estimé, selon le document)",
          "La consommation exprimée en kWh et le tarif appliqué à l’énergie",
          "Les frais fixes ou redevances liés au contrat, s’ils sont indiqués séparément",
          "Les frais de réseau, taxes, prélèvements et autres postes repris sur le document",
          "Les acomptes déjà versés, le solde et les éventuelles corrections de périodes précédentes",
        ],
      },
      {
        type: "note",
        text: "La présentation varie selon le fournisseur, le type de facture et le contrat. En cas de poste peu clair, demandez au fournisseur une explication écrite portant sur la période et le calcul concernés.",
      },
    ],
  },
  {
    id: "prix-kwh",
    heading: "Prix du kWh : une composante, pas le total de la facture",
    blocks: [
      {
        type: "paragraph",
        text: "Le prix du kWh correspond au coût unitaire de l’énergie prévu par votre contrat pour la consommation facturée. Il ne représente pas à lui seul le total à payer : des frais fixes, des coûts de réseau, des taxes et d’autres postes peuvent également intervenir. Pour comparer deux offres, vérifiez quelles composantes sont incluses dans chaque montant.",
      },
      {
        type: "paragraph",
        text: "Un tarif fixe porte sur les éléments définis comme fixes dans le contrat et selon ses conditions; il ne signifie pas nécessairement que toutes les composantes de la facture totale resteront identiques. Un tarif variable suit une formule et des moments d’indexation précisés dans la fiche tarifaire. Consultez le document contractuel plutôt que de déduire le coût annuel d’un seul prix affiché au kWh.",
      },
    ],
  },
  {
    id: "comparer-facture",
    heading: "Comment préparer une comparaison pertinente en Wallonie ?",
    blocks: [
      {
        type: "ordered",
        items: [
          "Relevez votre consommation annuelle d’électricité et, le cas échéant, de gaz; vérifiez le type de compteur et la période de référence.",
          "Comparez des offres pour la même énergie, une période comparable et un profil proche du vôtre.",
          "Contrôlez le prix de l’énergie, les frais fixes, la formule d’indexation, les promotions, les coûts de réseau et les prélèvements inclus ou exclus.",
          "Notez la date de consultation et lisez la fiche tarifaire et les conditions spécifiques du fournisseur avant toute décision.",
        ],
      },
      {
        type: "paragraph",
        text: "CompaCWaPE est le comparateur officiel de la CWaPE pour les offres d’électricité et de gaz en Wallonie. Lors de notre vérification du 29 novembre 2026, sa page indiquait que les prix d’octobre avaient été mis à jour le 5 novembre 2026 et signalait que les estimations de certains contrats variables ou dynamiques ne tenaient pas compte d’une hausse récente des marchés. La CWaPE invite aussi à vérifier les fiches de prix et conditions spécifiques des contrats fixes. Les tarifs évoluent : consultez l’outil et les documents fournisseurs au moment de votre démarche.",
      },
      {
        type: "links",
        links: [
          { href: "https://www.compacwape.be/", label: "CompaCWaPE — comparateur officiel des offres en Wallonie (vérifié le 29 novembre 2026)", external: true },
          { href: "https://www.cwape.be/", label: "CWaPE — régulateur wallon de l’énergie (vérifié le 29 novembre 2026)", external: true },
          { href: "/comparateur-gaz-wallonie", label: "Repères pour examiner un contrat de gaz en Wallonie" },
        ],
      },
    ],
  },
  {
    id: "service-prive",
    heading: "Un accompagnement privé, distinct de l’outil officiel",
    blocks: [
      {
        type: "paragraph",
        text: "Jeconomisemonenergie.eu propose un parcours privé d’accompagnement destiné au public wallon. Il recueille des renseignements pour préparer une demande et peut afficher une estimation indicative; il ne compare pas de manière exhaustive et en temps réel les tarifs de tous les fournisseurs et ne constitue pas une offre contractuelle. Pour comparer les tarifs disponibles, utilisez CompaCWaPE et vérifiez les conditions du fournisseur.",
      },
      {
        type: "links",
        links: [
          { href: "/changement-fournisseur-energie", label: "Préparer un changement de fournisseur en Wallonie" },
          { href: "/cwape-simulateur", label: "Comprendre le rôle de CompaCWaPE" },
        ],
      },
    ],
  },
]

const faqs = [
  {
    question: "Le prix du kWh correspond-il au montant total de ma facture ?",
    answer:
      "Non. Le prix du kWh est une composante du coût de l’énergie. Des frais fixes, coûts de réseau, taxes et autres postes peuvent s’ajouter selon la facture et le contrat.",
  },
  {
    question: "Un tarif fixe rend-il ma facture totale fixe ?",
    answer:
      "Pas nécessairement. Le contrat précise quels éléments sont fixes; les autres composantes de la facture peuvent suivre des règles distinctes. Vérifiez la fiche tarifaire et les conditions spécifiques.",
  },
  {
    question: "Quel outil utiliser pour comparer des offres en Wallonie ?",
    answer:
      "CompaCWaPE est le comparateur officiel de la CWaPE pour les offres wallonnes. Vérifiez la date des prix affichés et les documents du fournisseur avant de choisir.",
  },
  {
    question: "L’estimation du site est-elle une comparaison exhaustive en temps réel ?",
    answer:
      "Non. Le parcours privé de Jeconomisemonenergie.eu prépare une demande d’accompagnement et peut fournir une estimation indicative; il ne compare pas en temps réel toutes les offres disponibles.",
  },
]

export default function FactureElectriciteGazWalloniePage() {
  return (
    <GuidePageTemplate
      slug={page.slug}
      region={page.region}
      h1={page.h1}
      intro={intro}
      highlights={highlights}
      ctaLabel="Préparer ma demande énergie en Wallonie"
      sections={sections}
      faqs={faqs}
    />
  )
}
