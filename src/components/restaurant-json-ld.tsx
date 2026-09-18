import { SITE_URL, SOCIAL_LINKS } from "@/lib/site";

const OPEN_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: "Presto Pizza Berkane",
  alternateName: "Presto",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.webp`,
  image: [
    `${SITE_URL}/opengraph-image.png`,
    `${SITE_URL}/images/hero-poster.webp`,
    `${SITE_URL}/images/presto-savoir-faire.webp`,
  ],
  description:
    "Pizzeria à Berkane proposant des pizzas artisanales au feu de bois, des tacos gratinés et des burgers gourmets, sur place, à emporter ou en livraison.",
  telephone: "+212611242103",
  priceRange: "25–75 MAD par personne",
  currenciesAccepted: "MAD",
  servesCuisine: [
    "Pizza",
    "Cuisine italienne",
    "Cuisine marocaine",
    "Restauration rapide",
    "Cuisine méditerranéenne",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bd Mohammed V, Saha Lkobra",
    addressLocality: "Berkane",
    addressRegion: "Oriental",
    postalCode: "63300",
    addressCountry: "MA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 34.9228896,
    longitude: -2.3378495,
  },
  areaServed: {
    "@type": "City",
    name: "Berkane",
  },
  hasMap: SOCIAL_LINKS.maps,
  hasMenu: `${SITE_URL}/#menu`,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: OPEN_DAYS,
    opens: "12:00",
    closes: "02:00",
  },
  sameAs: [
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.facebook,
    SOCIAL_LINKS.tripadvisor,
  ],
};

export function RestaurantJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

