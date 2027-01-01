import { Footer } from "@/components/layout/Footer";
import { LayersRail } from "@/components/layout/LayersRail";
import { Nav } from "@/components/layout/Nav";
import { Contact } from "@/components/sections/Contact";
import { Development } from "@/components/sections/Development";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { site } from "@/data/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  alumniOf: { "@type": "CollegeOrUniversity", name: "CUST" },
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <LayersRail />
      <div className="xl:pl-56">
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Development />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </>
  );
}
