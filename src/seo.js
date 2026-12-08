import { servicesData } from "./data/servicesData";
import articles from "./data/articlesData";
export const office = {
  name: "Doğan Hukuk Bürosu",
  url: "https://www.doganhukukburosu.com",
  phone: "0543 605 35 17",
  telHref: "tel:+905436053517",
  email: "avmehmetdogan1@gmail.com",
  emailHref: "mailto:avmehmetdogan1@gmail.com",
  street: "Kocasinan Mah. Okullar Cad. Osmançeralp Apt. No:23 Kat:2 Daire:3",
  maps: "https://www.google.com/maps/search/?api=1&query=41.4038239%2C27.3553619",
};
export const paths = [
  "/",
  "/about",
  "/services",
  "/contact",
  "/makaleler",
  "/gizlilik",
  ...servicesData.map((s) => "/services/" + s.slug),
  ...articles.map((a) => "/makaleler/" + a.slug),
];
export function getPage(path) {
  const service = servicesData.find((s) => path === "/services/" + s.slug),
    article = articles.find((a) => path === "/makaleler/" + a.slug);
  const pages = {
    "/": [
      "Doğan Hukuk Bürosu | Avukat Mehmet Doğan",
      "Doğan Hukuk Bürosu, Avukat Mehmet Doğan. Lüleburgaz, Kırklareli. Büro adresi, iletişim bilgileri ve çalışma alanları.",
      "Anasayfa",
    ],
    "/about": [
      "Hakkımızda | Doğan Hukuk Bürosu",
      "Lüleburgaz, Kırklareli’de faaliyet gösteren Doğan Hukuk Bürosu ve Avukat Mehmet Doğan hakkında bilgi.",
      "Hakkımızda",
    ],
    "/services": [
      "Çalışma Alanları | Doğan Hukuk Bürosu",
      "Doğan Hukuk Bürosu çalışma alanları: ceza, aile ve boşanma, iş, tazminat, gayrimenkul, kira, miras, icra ve idare hukuku. Lüleburgaz, Kırklareli.",
      "Çalışma Alanları",
    ],
    "/contact": [
      "İletişim | Doğan Hukuk Bürosu",
      `Avukat Mehmet Doğan, ${office.street}, Lüleburgaz / Kırklareli. Telefon: ${office.phone}.`,
      "İletişim",
    ],
    "/makaleler": [
      "Hukuki Makaleler | Avukat Mehmet Doğan | Doğan Hukuk Bürosu",
      "Ceza, aile, iş, kira, miras ve diğer hukuk alanları hakkında Avukat Mehmet Doğan’ın genel bilgilendirme yazıları.",
      "Makaleler",
    ],
    "/gizlilik": [
      "Gizlilik | Doğan Hukuk Bürosu",
      "Doğan Hukuk Bürosu web sitesi iletişim kanalları, dış bağlantılar ve gizlilik hakkında bilgilendirme.",
      "Gizlilik",
    ],
  };
  let p = pages[path];
  if (service)
    p = [
      `${service.title} | Doğan Hukuk Bürosu`,
      service.shortDescription,
      service.title,
    ];
  if (article)
    p = [
      `${article.title} | Doğan Hukuk Bürosu`,
      article.summary,
      article.title,
    ];
  return {
    title: p?.[0] || "Sayfa Bulunamadı | Doğan Hukuk Bürosu",
    description: p?.[1] || "Aradığınız sayfa bulunamadı.",
    label: p?.[2] || "Sayfa bulunamadı",
    service,
    article,
    notFound: !p,
  };
}
export function schemaFor(path) {
  const page = getPage(path),
    url = office.url + (path === "/" ? "/" : path);
  const business = {
    "@type": "LegalService",
    "@id": office.url + "/#office",
    name: office.name,
    url: office.url,
    telephone: "+905436053517",
    email: office.email,
    image: office.url + "/social-preview.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: office.street,
      addressLocality: "Lüleburgaz",
      addressRegion: "Kırklareli",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.4038239,
      longitude: 27.3553619,
    },
    hasMap: office.maps,
    areaServed: [
      { "@type": "City", name: "Lüleburgaz" },
      { "@type": "AdministrativeArea", name: "Kırklareli" },
    ],
    founder: { "@id": office.url + "/#mehmet-dogan" },
  };
  const person = {
    "@type": "Person",
    "@id": office.url + "/#mehmet-dogan",
    name: "Mehmet Doğan",
    jobTitle: "Avukat",
    url: office.url + "/about",
    worksFor: { "@id": business["@id"] },
  };
  const graph = [
    business,
    person,
    {
      "@type": "WebSite",
      "@id": office.url + "/#website",
      url: office.url,
      name: office.name,
      inLanguage: "tr-TR",
    },
    {
      "@type": "WebPage",
      "@id": url + "#page",
      url,
      name: page.title,
      description: page.description,
      inLanguage: "tr-TR",
      isPartOf: { "@id": office.url + "/#website" },
    },
  ];
  if (path !== "/")
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Anasayfa",
          item: office.url + "/",
        },
        ...(page.service
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: "Çalışma Alanları",
                item: office.url + "/services",
              },
            ]
          : page.article
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Makaleler",
                  item: office.url + "/makaleler",
                },
              ]
            : []),
        {
          "@type": "ListItem",
          position: page.service || page.article ? 3 : 2,
          name: page.label,
          item: url,
        },
      ],
    });
  if (page.service)
    graph.push({
      "@type": "Service",
      name: page.service.title,
      description: page.service.shortDescription,
      provider: { "@id": business["@id"] },
      url,
      areaServed: { "@type": "City", name: "Lüleburgaz" },
    });
  if (page.article)
    graph.push({
      "@type": "Article",
      headline: page.article.title,
      description: page.article.summary,
      author: { "@id": person["@id"] },
      datePublished: `2026-04-${String(page.article.id + 9).padStart(2, "0")}`,
      mainEntityOfPage: url,
      publisher: { "@id": business["@id"] },
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
