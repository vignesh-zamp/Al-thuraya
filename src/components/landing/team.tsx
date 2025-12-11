import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

const teamMembers = [
  {
    id: "team-member-1",
    name: "Ahmed Mohammed Al Rashid",
    role: "Chairman & Co-Founder",
    nationality: "Emirati",
    bio: "With over 20 years in international trade, Ahmed provides strategic direction and oversees major investment decisions.",
  },
  {
    id: "team-member-2",
    name: "Fatima Hassan Al Maktoum",
    role: "CEO & Co-Founder",
    nationality: "Emirati",
    bio: "An expert in supply chain logistics, Fatima manages the company's day-to-day operations and drives its expansion strategy.",
  },
  {
    id: "team-member-3",
    name: "Zeeshan Yasin Muhammad Yasin",
    role: "Chief Technology Officer",
    nationality: "Pakistani",
    bio: "Zeeshan leads the technology division, focusing on sourcing cutting-edge components and developing enterprise solutions.",
  },
  {
    id: "team-member-4",
    name: "Omar Khalid Al Suwaidi",
    role: "Head of Global Sourcing",
    nationality: "Emirati",
    bio: "Omar leverages a vast global network to procure high-demand and specialized electronic components for our clients.",
  },
];

export function Team() {
  return (
    <section id="team" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center animate-in fade-in-0 slide-in-from-bottom-10 duration-1000">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Meet Our Leadership</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our diverse and experienced team is the driving force behind our success.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 animate-in fade-in-0 slide-in-from-bottom-10 duration-1000 delay-200">
          {teamMembers.map((member) => {
            const memberImage = getImage(member.id);
            return (
              <Card key={member.name} className="text-center">
                <CardHeader className="items-center">
                  <Avatar className="w-24 h-24 mb-4">
                    {memberImage && (
                      <AvatarImage 
                        src={memberImage.imageUrl} 
                        alt={`Portrait of ${member.name}`}
                        data-ai-hint={memberImage.imageHint}
                      />
                    )}
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription>{member.role} | {member.nationality}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
