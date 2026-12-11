import { addOns, events, faqs, groups, hours, serviceUrl, services, site, stay } from "./site";

const id = (hash: string) => `${site.url}/#${hash}`;
const time = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.zip,
  addressCountry: "US",
};

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "@id": id("spa"),
    name: site.name,
    slogan: "Breathe ~ Relax ~ Enjoy",
    url: site.url,
    logo: `${site.url}/icon.png`,
    image: `${site.url}/opengraph-image.jpg`,
    description: site.description,
    telephone: site.phone.e164,
    email: site.email,
    foundingDate: String(site.founded),
    priceRange: "$$",
    currenciesAccepted: "USD",
    address,
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.google,
    sameAs: Object.values(site.social),
    founder: { "@id": id("melissa") },
    areaServed: ["Felton", "Santa Cruz", "Scotts Valley", "Ben Lomond", "Boulder Creek", "Los Gatos"].map((name) => ({
      "@type": "City",
      name: `${name}, CA`,
    })),
    award: ["Best Day Spa, Santa Cruz Sentinel Readers' Choice 2022", "Best of San Lorenzo Valley 2022 and 2023"],
    openingHoursSpecification: hours
      .filter((h) => h.open !== undefined && h.close !== undefined)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: time(h.open!), closes: time(h.close!) })),
    amenityFeature: ["Infrared sauna", "HALO salt therapy", "Red light lounge", "Outdoor shower", "Fire pit", "Dog friendly"].map(
      (name) => ({ "@type": "LocationFeatureSpecification", name, value: true }),
    ),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Spa menu",
      itemListElement: [
        ...groups.map((g) => ({
          "@type": "OfferCatalog",
          name: g.title,
          itemListElement: services
            .filter((s) => s.group === g.id)
            .map((s) => ({
              "@type": "Offer",
              price: s.price,
              priceCurrency: "USD",
              url: serviceUrl(s),
              itemOffered: { "@type": "Service", name: s.name, description: s.blurb },
            })),
        })),
        {
          "@type": "OfferCatalog",
          name: "Add-ons",
          itemListElement: addOns.map((a) => ({
            "@type": "Offer",
            price: a.price,
            priceCurrency: "USD",
            itemOffered: { "@type": "Service", name: a.name },
          })),
        },
        {
          "@type": "Offer",
          price: stay.price,
          priceCurrency: "USD",
          url: stay.url,
          itemOffered: { "@type": "Accommodation", name: stay.name, occupancy: { "@type": "QuantitativeValue", maxValue: stay.guests } },
        },
      ],
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: `sms:${site.phone.e164}` },
    },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": id("melissa"),
    name: "Melissa Santangelo",
    alternateName: "The Groovy Goddess",
    jobTitle: "Founder and bodywork therapist",
    worksFor: { "@id": id("spa") },
    alumniOf: { "@type": "EducationalOrganization", name: "Cypress Health Institute" },
    sameAs: [site.social.instagram, site.social.youtube, site.social.tiktok],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": id("website"),
    url: site.url,
    name: site.name,
    publisher: { "@id": id("spa") },
    inLanguage: "en-US",
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Pacific time offset for a date: PST in winter, PDT in summer. */
const offset = (date: string) => {
  const m = Number(date.slice(5, 7));
  return m >= 4 && m <= 10 ? "-07:00" : "-08:00";
};

export function eventSchemas() {
  return events.map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    description: e.note,
    startDate: `${e.date}T${e.start}:00${offset(e.date)}`,
    endDate: `${e.date}T${e.end}:00${offset(e.date)}`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: site.name, address },
    organizer: { "@id": id("spa") },
    offers: { "@type": "Offer", price: e.price, priceCurrency: "USD", url: site.events, availability: "https://schema.org/InStock" },
  }));
}
