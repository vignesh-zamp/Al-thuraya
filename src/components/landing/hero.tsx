import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CheckCircle } from "lucide-react";

const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

export function Hero() {
  const heroImage = getImage("hero-image");

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_550px] lg:gap-12 xl:grid-cols-[1fr_650px]">
          <div className="flex flex-col justify-center space-y-4 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Your Trusted Partner in Advanced Electronics
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Al Thuraya Advanced Electronics Trading LLC is a leading wholesale distributor, delivering cutting-edge electronic components and enterprise solutions across the Middle East and Africa.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#contact" prefetch={false}>
                  Get in Touch
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#services" prefetch={false}>
                  Our Services
                </Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              width={1280}
              height={720}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last animate-in fade-in-0 zoom-in-95 duration-1000"
              priority
            />
          )}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-200">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">To empower businesses by providing reliable and innovative electronic solutions, fostering growth and technological advancement in our operating markets.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">To be the region's most valued electronics distribution partner, recognized for our comprehensive portfolio, supply chain excellence, and unwavering commitment to customer success.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> Core Values</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center gap-2">Integrity</li>
                        <li className="flex items-center gap-2">Innovation</li>
                        <li className="flex items-center gap-2">Customer-Centricity</li>
                        <li className="flex items-center gap-2">Reliability</li>
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
