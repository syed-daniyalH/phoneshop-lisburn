import { PhoneShopLandingPage } from "@/components/phone-shop/landing-page";
import { hours, mapsLink, shopPhoneDisplay, whatsappLink } from "@/components/phone-shop/content";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Phoneshop Lisburn",
  description:
    "Family-run mobile phone repair shop in Lisburn offering same-day repairs, accessories, and refurbished phones.",
  telephone: shopPhoneDisplay,
  image: "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=1200&q=80&auto=format&fit=crop",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Antrim Street",
    addressLocality: "Lisburn",
    postalCode: "BT28",
    addressCountry: "GB",
  },
  areaServed: ["Lisburn", "Hillsborough", "Moira"],
  hasMap: mapsLink,
  sameAs: [whatsappLink],
  openingHoursSpecification: hours.map((entry) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: entry.day,
    opens: entry.opens,
    closes: entry.closes,
  })),
};

export default function HomePage() {
  return (
    <>
      <PhoneShopLandingPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
}
