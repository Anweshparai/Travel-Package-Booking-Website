import SiteLayout from "@/components/layout/SiteLayout";

export default function About() {
  return (
    <SiteLayout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">About Us</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We craft memorable travel experiences with handpicked stays, local experts, and immersive itineraries across India and beyond.
        </p>
      </section>
    </SiteLayout>
  );
}
