import { Hero } from "@/components/landing/hero";
import { Services } from "@/components/landing/services";
import { Team } from "@/components/landing/team";
import { Contact } from "@/components/landing/contact";
import { MapSection } from "@/components/landing/map-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <Hero />
        <Services />
        <Team />
        <section
          id="contact"
          className="w-full py-12 md:py-24 lg:py-32 bg-card"
        >
          <div className="container px-4 md:px-6 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                  <MapSection />
              </div>
              <Contact />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
