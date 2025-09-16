import SiteLayout from "@/components/layout/SiteLayout";

export default function Contact() {
  return (
    <SiteLayout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Reach us at hello@wanderpeak.example or +91 98765 43210. Follow us on Instagram @wanderpeak for inspiration.
        </p>
      </section>
    </SiteLayout>
  );
}
