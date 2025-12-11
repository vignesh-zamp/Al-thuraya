"use client";

import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const getImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);


export function MapSection() {
  const [apiKey, setApiKey] = useState<string | undefined>(undefined);
  const mapPlaceholderImage = getImage("map-placeholder");
  
  useEffect(() => {
    // Client-side only check for env variable
    setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  }, []);

  const position = { lat: 25.1852, lng: 55.273 };

  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Visit Us</h2>
      <p className="text-muted-foreground">
        Our office is located in the heart of Dubai's business district. We welcome you to visit us.
      </p>
      <div className="space-y-1">
        <h3 className="font-semibold">Al Thuraya Advanced Electronics Trading LLC</h3>
        <p className="text-sm text-muted-foreground">Business Bay, Dubai, United Arab Emirates</p>
      </div>
      <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border">
        {apiKey ? (
          <APIProvider apiKey={apiKey}>
            <Map
              defaultCenter={position}
              defaultZoom={14}
              gestureHandling={"greedy"}
              disableDefaultUI={true}
              mapId="al-thuraya-map"
            >
              <Marker position={position} />
            </Map>
          </APIProvider>
        ) : (
            mapPlaceholderImage && (
                <Image
                    src={mapPlaceholderImage.imageUrl}
                    alt={mapPlaceholderImage.description}
                    data-ai-hint={mapPlaceholderImage.imageHint}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                />
            )
        )}
      </div>
    </div>
  );
}
