// Schema.org structured data (JSON-LD) for search engines.
// Rendered with the <JsonLd> component from components/json-ld.tsx.

const SITE_URL = "https://www.mikestrash.com"
const BUSINESS_ID = `${SITE_URL}/#business`

const AREA_SERVED = [
  { "@type": "City", name: "Rochester, Indiana" },
  { "@type": "AdministrativeArea", name: "Fulton County, Indiana" },
]

// Site-wide: the business and the website. Rendered on every page from app/layout.tsx.
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      additionalType: "http://www.productontology.org/id/Waste_collection",
      "@id": BUSINESS_ID,
      name: "Mike's Trash Service",
      legalName: "Mike's Trash LLC",
      alternateName: "Mike's Trash",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/mikes-trash-logo-no-number.png`,
      image: `${SITE_URL}/mikes-trash-logo-no-number.png`,
      description:
        "Family-owned trash service serving Rochester and Fulton County, Indiana for over 30 years. Weekly residential curbside pickup, dumpster rentals, bulk item pickup, and roll-off containers.",
      telephone: "+1-574-223-6429",
      email: "mikestrash@rtcol.com",
      sameAs: ["https://www.facebook.com/Mikes-Trash-LLC-102106594774291/"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "405 Madison Street",
        addressLocality: "Rochester",
        addressRegion: "IN",
        postalCode: "46975",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "08:00",
          closes: "16:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "08:00",
          closes: "12:00",
        },
      ],
      areaServed: AREA_SERVED,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Trash & Waste Services",
        itemListElement: ["residential", "dumpsters", "bulk-pickup", "roll-offs"].map((path) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${SITE_URL}/${path}#service` },
        })),
      },
      potentialAction: {
        "@type": "OrderAction",
        name: "Sign Up for Service",
        target: "https://go.mikestrashllc.com/mikes-trash/app/select-services",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Mike's Trash Service",
      publisher: { "@id": BUSINESS_ID },
    },
  ],
}

function serviceSchema(path: string, name: string, serviceType: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}/${path}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
  }
}

export const residentialSchema = serviceSchema(
  "residential",
  "Residential Trash Pickup",
  "Weekly curbside trash collection",
  "Weekly curbside trash pickup for homes and small businesses in Rochester and Fulton County, Indiana.",
)

export const dumpstersSchema = serviceSchema(
  "dumpsters",
  "Dumpster Rentals",
  "Dumpster rental",
  "Dumpster rentals for home renovations, cleanouts, and construction projects in Rochester and Fulton County, Indiana.",
)

export const bulkPickupSchema = serviceSchema(
  "bulk-pickup",
  "Bulk Item Pickup",
  "Bulk waste removal",
  "Pickup and removal of large items such as furniture and appliances in Rochester and Fulton County, Indiana.",
)

export const rollOffsSchema = serviceSchema(
  "roll-offs",
  "Roll-Off Containers",
  "Roll-off container rental",
  "Roll-off containers for commercial and industrial waste in Rochester and Fulton County, Indiana.",
)

// Built from the same question list the FAQ page displays, so the two can't drift apart.
export function faqSchema(questions: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faq#faqpage`,
    url: `${SITE_URL}/faq`,
    about: { "@id": BUSINESS_ID },
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }
}
