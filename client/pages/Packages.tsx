import SiteLayout from "@/components/layout/SiteLayout";
import { packages } from "@/data/packages";
import { PackageCard } from "@/components/PackageCard";
import PackageDetailsModal from "@/components/PackageDetailsModal";
import { useMemo } from "react";

export default function Packages() {
  const featured = useMemo(() => packages, []);
  return (
    <SiteLayout>
      <section className="relative border-b bg-gradient-to-br from-primary/5 via-background to-secondary/10">
        <div className="container py-10 md:py-16">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Upcoming Packages</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">Browse our curated trips designed for adventure seekers, families, and solo travelers. Click a package to view details and book your spot.</p>
        </div>
      </section>
      <section className="container py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PackageDetailsModal
              key={p.id}
              details={{
                title: p.title,
                duration: p.duration,
                price: p.price,
                location: p.location,
                bestTime: p.bestTime,
                description: p.description,
                images: p.images,
                inclusions: p.inclusions,
                exclusions: p.exclusions,
                itinerary: p.itinerary,
                googleFormUrl: p.googleFormUrl,
              }}
              trigger={
                <PackageCard
                  title={p.title}
                  duration={p.duration}
                  price={p.price}
                  location={p.location}
                  image={p.thumbnail}
                  onView={() => {}}
                />
              }
            />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
