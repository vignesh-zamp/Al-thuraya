import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building2, Truck, GitMerge, Globe, Ship } from "lucide-react";

const services = [
  {
    icon: <Truck className="w-8 h-8 text-primary" />,
    title: "Wholesale Distribution",
    description: "Extensive inventory of electronic components from leading global manufacturers, ready for immediate dispatch.",
  },
  {
    icon: <Building2 className="w-8 h-8 text-primary" />,
    title: "Enterprise Procurement",
    description: "Tailored procurement solutions for large-scale enterprise needs, ensuring quality and cost-effectiveness.",
  },
  {
    icon: <GitMerge className="w-8 h-8 text-primary" />,
    title: "Supply Chain Management",
    description: "End-to-end supply chain optimization to streamline your operations and reduce lead times.",
  },
  {
    icon: <Globe className="w-8 h-8 text-primary" />,
    title: "Global Sourcing",
    description: "Leveraging our worldwide network to source hard-to-find components and specialized electronic parts.",
  },
  {
    icon: <Ship className="w-8 h-8 text-primary" />,
    title: "Import/Export Logistics",
    description: "Seamless import and export services, handling all customs and logistics for a hassle-free experience.",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center animate-in fade-in-0 slide-in-from-bottom-10 duration-1000">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Core Services</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a comprehensive suite of services to meet the diverse needs of the modern electronics industry.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-200">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="gap-4">
                {service.icon}
                <div className="grid gap-1">
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
