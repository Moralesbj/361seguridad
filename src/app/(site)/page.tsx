import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { Recruitment } from "@/components/sections/Recruitment";
import { Sectors } from "@/components/sections/Sectors";
import { Services } from "@/components/sections/Services";
import { Technology } from "@/components/sections/Technology";
import { WhyUs } from "@/components/sections/WhyUs";
import { company, siteUrl } from "@/config/company";
import { closedJobs, getHiddenCatalog } from "@/lib/store";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const hidden = await getHiddenCatalog();
  // Solo se publican los datos confirmados en la configuración.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    url: siteUrl,
    logo: `${siteUrl}${company.logo}`,
    ...(company.legalName && { legalName: company.legalName }),
    ...(company.phone && { telephone: company.phone }),
    ...(company.email && { email: company.email }),
    ...(company.address && { address: company.address }),
    sameAs: Object.values(company.social).filter(Boolean),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <Hero />
      <Services hidden={hidden} />
      <Sectors />
      <Technology />
      <WhyUs />
      <Recruitment closed={closedJobs(hidden)} />
      <QuoteSection />
      <About />
      <Contact />
    </>
  );
}
