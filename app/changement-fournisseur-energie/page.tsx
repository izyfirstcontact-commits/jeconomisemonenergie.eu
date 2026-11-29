import type { Metadata } from "next"
import { SiloPageTemplate, type ContentSection } from "@/components/silo-page-template"
import { SILO_PAGES, getAlternates } from "@/lib/seo"

const page = SILO_PAGES.find((p) => p.slug === "changement-fournisseur-energie")!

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
  "Ce guide pratique s’adresse aux ménages de Wallonie qui envisagent de changer de fournisseur d’électricité ou de gaz. Préparez les renseignements de votre point de fourniture, puis vérifiez les conditions de votre contrat et les démarches adaptées à votre situation avant de souscrire."

const highlights = [
  "Guide pratique pour la Wallonie",
  "Électricité et gaz",
  "Conditions à vérifier selon le contrat",
  "Particuliers",
]

const sections: ContentSection[] = [
  {
    id: "preparer-changement",
    heading: "Avant de changer : réunir les informations utiles",
    paragraphs: [
      "Une facture récente constitue un bon point de départ : elle aide à retrouver votre fournisseur, le type d’énergie, la consommation et les références du point de fourniture. Ne transmettez que les données demandées par le fournisseur choisi et utilisez ses canaux officiels.",
      "Vérifiez que l’offre envisagée est accessible à votre adresse en Wallonie et qu’elle correspond à votre situation (électricité, gaz ou les deux; profil de consommation; tarif fixe ou variable). Un prix d’appel ne suffit pas à établir le coût total : examinez aussi les frais fixes, les conditions de remise et les règles d’évolution du tarif.",
    ],
    bullets: [
      "Une facture récente et le nom du fournisseur actuel",
      "Le ou les codes EAN du point de fourniture concerné, si demandés (électricité et gaz ont des identifiants distincts)",
      "La consommation annuelle ou les relevés utiles disponibles sur vos factures",
      "Votre contrat actuel et ses conditions, notamment la durée, les modalités de fin et toute promotion en cours",
      "L’adresse exacte du logement et la date souhaitée, particulièrement en cas de déménagement",
      "Les coordonnées et informations complémentaires uniquement si le nouveau fournisseur les demande",
    ],
  },
  {
    id: "etapes-changement",
    heading: "Étapes pratiques pour comparer et souscrire",
    paragraphs: [
      "Comparez les offres sur une même période et pour un profil de consommation comparable. En Wallonie, CompaCWaPE permet de consulter les offres selon les données saisies; vérifiez la date, les hypothèses et les conditions dans les documents du fournisseur avant votre choix.",
      "Avant de confirmer, demandez au fournisseur choisi de détailler le parcours applicable : informations requises, démarches prises en charge, date prévue de début et éventuelles actions qui vous incombent. Les modalités peuvent différer selon le contrat, un déménagement ou une autre situation particulière.",
    ],
    bullets: [
      "Comparer les tarifs et conditions pour votre adresse et votre consommation",
      "Relire le contrat actuel et identifier les clauses pertinentes pour votre situation",
      "Vérifier l’offre, la durée, les tarifs, les frais et les conditions promotionnelles",
      "Demander au nouveau fournisseur de confirmer les formalités et la date de prise d’effet",
      "Conserver l’offre, le contrat signé et les confirmations reçues",
      "Relever ou transmettre un index si le gestionnaire ou le fournisseur le demande pour votre situation",
    ],
    links: [
      { href: "https://www.compacwape.be/", label: "Utiliser CompaCWaPE, le comparateur officiel wallon", external: true },
      { href: "/comparateur-gaz-wallonie", label: "Comprendre les contrats et critères de comparaison du gaz en Wallonie" },
      { href: "/guides/facture-electricite-gaz-wallonie", label: "Lire et comprendre une facture d’électricité ou de gaz" },
    ],
  },
  {
    id: "conditions-contrat-situation",
    heading: "Les vérifications dépendent du contrat et de votre situation",
    paragraphs: [
      "Ne présumez pas qu’un délai, des frais ou une démarche s’appliquent de la même manière à tous les consommateurs. Vérifiez les conditions générales et particulières de votre contrat, la façon dont il a été conclu et les circonstances de votre demande (changement de fournisseur, déménagement ou modification du contrat). En cas de doute, demandez une confirmation écrite au fournisseur.",
      "Les informations réglementaires peuvent évoluer. Consultez les ressources officielles et les conditions contractuelles à la date de votre démarche; les liens ci-dessous ont été consultés le 29 novembre 2026 et ne remplacent pas la vérification des textes en vigueur.",
      "Ce guide est consacré aux étapes pratiques en Wallonie. Pour les explications générales applicables à l’échelle belge, consultez notre guide national distinct.",
    ],
    links: [
      { href: "https://www.cwape.be/", label: "CWaPE — régulateur wallon de l’énergie (consulté le 29 novembre 2026)", external: true },
      { href: "https://economie.fgov.be/fr/themes/energie", label: "SPF Économie — informations officielles sur l’énergie (consultées le 29 novembre 2026)", external: true },
      { href: "/changer-fournisseur-electricite-gaz-belgique", label: "Lire le guide national sur les conditions générales et les droits" },
    ],
  },
]

const faqs = [
  {
    question: "Quels documents préparer avant une demande en Wallonie ?",
    answer:
      "Une facture récente permet de retrouver des informations utiles sur votre contrat et votre consommation. Le fournisseur choisi vous indiquera les données nécessaires à votre situation.",
  },
  {
    question: "Quels délais ou frais peuvent s’appliquer ?",
    answer:
      "Ils dépendent du contrat et des règles en vigueur. Vérifiez les conditions de résiliation et demandez au fournisseur de confirmer par écrit les modalités applicables à votre demande.",
  },
  {
    question: "Qui effectue les démarches auprès de l’ancien fournisseur ?",
    answer:
      "Cela dépend du parcours et des conditions applicables. Demandez au fournisseur choisi de confirmer quelles démarches il prend en charge et lesquelles restent à votre charge.",
  },
]

export default function ChangementFournisseurEnergiePage() {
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
