import type { Metadata } from "next"
import { SiloPageTemplate, type ContentSection } from "@/components/silo-page-template"
import { SILO_PAGES, getAlternates } from "@/lib/seo"

const page = SILO_PAGES.find((p) => p.slug === "comparateur-gaz-wallonie")!

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  keywords: page.keywords,
  alternates: getAlternates(`/${page.slug}`),
  openGraph: {
    title: page.title,
    description: page.description,
    url: `https://jeconomisemonenergie.eu/${page.slug}`,
    locale: "fr_BE",
    type: "article",
  },
}

const intro =
  "Vous cherchez un comparateur de gaz en Wallonie ? Jeconomisemonenergie.eu est un service privé de comparaison et d’accompagnement pour le changement de fournisseur d’électricité et de gaz. Ce guide présente les critères à examiner; toute estimation affichée est indicative, ne constitue pas une offre contractuelle et ne couvre pas nécessairement toutes les offres en temps réel. CompaCWaPE est l’outil officiel de comparaison de la CWaPE."

const highlights = [
  "Comprendre les contrats de gaz en Wallonie",
  "Tarifs fixes et variables",
  "Composantes du coût",
  "Estimation indicative, pas un comparateur exhaustif en temps réel",
]

const sections: ContentSection[] = [
  {
    id: "marche-gaz-wallonie",
    heading: "Que vérifie un comparateur de gaz en Wallonie ?",
    paragraphs: [
      "Pour comparer des contrats de gaz, partez de votre consommation annuelle et de la période étudiée. Vérifiez que les offres concernent votre point de fourniture et que les hypothèses (profil, durée, taxes et frais inclus) sont comparables. Les tarifs et conditions peuvent évoluer; notez la date des informations consultées.",
      "Un prix de fourniture n’est pas nécessairement le montant total de la facture. Examinez séparément la composante énergie, les frais fixes ou redevances, les coûts de distribution et de transport, ainsi que les taxes, prélèvements et autres postes applicables. Leur présence et leur calcul dépendent du tarif et des règles en vigueur.",
      "Le fournisseur vend l’énergie et le gestionnaire de réseau assure des missions liées au réseau local. Identifiez le gestionnaire correspondant à votre adresse sur vos documents ou auprès des sources officielles; ne choisissez pas une offre sur la seule base d’un prix au kWh.",
    ],
    links: [
      { href: "https://www.compacwape.be/", label: "Comparer les offres avec CompaCWaPE, l’outil officiel de la CWaPE", external: true },
      { href: "https://www.cwape.be/", label: "Consulter les informations de la CWaPE, régulateur wallon", external: true },
    ],
  },
  {
    id: "tarifs-fixes-variables-gaz",
    heading: "Tarif fixe ou variable : quelles différences ?",
    paragraphs: [
      "Avec un contrat à prix fixe, le prix de l’énergie prévu au contrat reste fixe pendant la durée et selon les conditions définies par le produit. Cela ne signifie pas que chaque composante de la facture totale est immuable : les frais de réseau et prélèvements peuvent répondre à d’autres règles.",
      "Avec un tarif variable, le prix de l’énergie évolue selon une formule d’indexation et une périodicité précisées dans la fiche tarifaire. Le niveau futur n’est donc pas connu à l’avance. Consultez l’indice de référence, les dates d’indexation et les autres conditions contractuelles, sans extrapoler un tarif actuel sur toute l’année.",
      "Les appellations et modalités exactes varient selon les contrats. Lisez la fiche tarifaire et les conditions du fournisseur pour confirmer la durée, les postes concernés et les éventuelles promotions.",
    ],
  },
  {
    id: "criteres-comparaison-gaz",
    heading: "Critères pour comparer un contrat de gaz",
    paragraphs: [
      "Une comparaison utile confronte le coût estimé sur la même période et pour une consommation comparable. Vérifiez les dates de validité, les conditions d’éligibilité, la formule tarifaire et les postes inclus dans chaque estimation. Le coût calculé reste une estimation si la consommation ou les tarifs évoluent.",
    ],
    bullets: [
      "Prix de l’énergie par kWh et formule d’indexation pour un tarif variable",
      "Redevance ou frais fixes, durée du contrat et modalités de renouvellement",
      "Coûts de réseau, taxes et prélèvements inclus ou exclus de la comparaison",
      "Consommation annuelle de gaz et période de référence utilisées",
      "Promotions : conditions d’accès, durée et tarif applicable ensuite",
      "Disponibilité de l’offre pour votre adresse et votre situation contractuelle",
    ],
  },
  {
    id: "limites-parcours-gaz",
    heading: "Notre parcours n’est pas une comparaison tarifaire exhaustive en temps réel",
    paragraphs: [
      "Le parcours de Jeconomisemonenergie.eu recueille des informations pour préparer une demande d’accompagnement. Le simulateur peut fournir une estimation indicative à partir des renseignements saisis, mais il ne consulte pas en temps réel l’ensemble des fiches tarifaires de tous les fournisseurs et ne classe pas toutes les offres disponibles.",
      "Il ne s’agit ni d’un devis, ni d’un classement indépendant, ni d’une économie garantie. Pour une comparaison actuelle, utilisez CompaCWaPE et consultez les documents tarifaires officiels des fournisseurs; contrôlez les hypothèses et la date du résultat avant de décider.",
    ],
    links: [
      { href: "https://www.compacwape.be/", label: "Accéder à CompaCWaPE", external: true },
      { href: "/cwape-simulateur", label: "Lire notre guide sur CompaCWaPE" },
      { href: "/changement-fournisseur-energie", label: "Préparer un changement de fournisseur en Wallonie" },
      { href: "/guides/facture-electricite-gaz-wallonie", label: "Comprendre sa facture et les composantes du prix" },
    ],
  },
]

const faqs = [
  {
    question: "Que compare un comparateur de gaz en Wallonie ?",
    answer:
      "Une comparaison devrait prendre en compte le prix de l’énergie, les frais fixes, le profil de consommation, les coûts de réseau et prélèvements, ainsi que les conditions et dates des tarifs. CompaCWaPE est l’outil officiel wallon de comparaison.",
  },
  {
    question: "Un tarif fixe garantit-il une facture totale fixe ?",
    answer:
      "Non. Le prix de l’énergie peut être fixe selon le contrat, mais d’autres composantes de la facture peuvent suivre des règles distinctes. Vérifiez les postes concernés dans la fiche tarifaire.",
  },
  {
    question: "Votre parcours compare-t-il les tarifs de gaz en temps réel ?",
    answer:
      "Non. Il prépare une demande d’accompagnement et peut fournir une estimation indicative; il ne compare pas de manière exhaustive les tarifs de tous les fournisseurs en temps réel.",
  },
]

export default function ComparateurGazWalloniePage() {
  return (
    <SiloPageTemplate
      slug={page.slug}
      h1={page.h1}
      intro={intro}
      region={page.region}
      highlights={highlights}
      sections={sections}
      faqs={faqs}
    />
  )
}
