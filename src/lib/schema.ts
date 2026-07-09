import { SITE } from "./constants";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    description: SITE.tagline,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    areaServed: {
      "@type": "AdministrativeArea",
      name: SITE.areaServed,
    },
    serviceType: [
      "Home acquisition consultation",
      "As-is home sale options",
      "Inherited property sale options",
    ],
    knowsAbout: [
      "Florida home selling options",
      "Direct home acquisition",
      "Inherited real estate",
    ],
    disclaimer:
      "Not a real estate brokerage, Realtor, or law firm. Submissions are not binding. Any offer depends on property review, title review, and signed agreements.",
  };
}
