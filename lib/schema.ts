export const salonSchema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  "name": "Elite Hair Kyiv",
  "image": "https://example.com/salon-interior.jpg",
  "@id": "",
  "url": "https://elitehair.kyiv.ua",
  "telephone": "+380441234567",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "вул. Хрещатик, 1",
    "addressLocality": "Київ",
    "postalCode": "01001",
    "addressCountry": "UA"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 50.4501,
    "longitude": 30.5234
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "10:00",
    "closes": "21:00"
  },
  "priceRange": "$$$"
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Скільки часу займає складне фарбування?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Складне фарбування (Airtouch, Balayage) зазвичай займає від 3 до 5 годин залежно від довжини та густоти волосся."
      }
    },
    {
      "@type": "Question",
      "name": "Чи працюєте ви під час відключень світла?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Так, наш салон обладнаний потужним генератором та Starlink, тому ми працюємо за графіком незалежно від обставин."
      }
    }
  ]
};