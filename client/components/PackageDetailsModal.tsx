import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, BadgeIndianRupee } from "lucide-react";
import { useState } from "react";

export interface PackageDetails {
  title: string;
  duration: string;
  price: string;
  location: string;
  bestTime: string;
  description: string;
  images: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: string; title: string; description: string }[];
  googleFormUrl?: string;
}

export default function PackageDetailsModal({ trigger, details }: { trigger: React.ReactNode; details: PackageDetails }) {
  const [showForm, setShowForm] = useState(false);
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl sm:max-w-4xl p-0 overflow-hidden">
        <div className="max-h-[90vh] overflow-y-auto">
          <DialogHeader className="p-6 pb-3">
            <DialogTitle className="text-2xl">{details.title}</DialogTitle>
          </DialogHeader>
          <div className="px-6">
            <Carousel className="relative">
              <CarouselContent>
                {details.images.map((src, i) => (
                  <CarouselItem key={i} className="md:basis-1/2 lg:basis-full">
                    <img src={src} alt={`${details.title} image ${i + 1}`} className="h-64 w-full rounded-md object-cover md:h-80 lg:h-96" />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4" />Duration: <span className="font-medium text-foreground">{details.duration}</span></div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><BadgeIndianRupee className="h-4 w-4" />Price: <span className="font-medium text-foreground">{details.price}</span></div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" />Location: <span className="font-medium text-foreground">{details.location}</span></div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4" />Best Time: <span className="font-medium text-foreground">{details.bestTime}</span></div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{details.description}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-lg font-semibold">Inclusions</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {details.inclusions.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">Exclusions</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {details.exclusions.map((e, idx) => (
                    <li key={idx}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="mb-2 text-lg font-semibold">Itinerary</h3>
              <Accordion type="single" collapsible className="w-full">
                {details.itinerary.map((d, idx) => (
                  <AccordionItem key={idx} value={`day-${idx}`}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-3"><span className="rounded bg-accent px-2 py-1 text-xs">{d.day}</span><span className="font-medium">{d.title}</span></div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-muted-foreground">{d.description}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="my-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Interested in this trip? Secure your spot now.</p>
              </div>
              {details.googleFormUrl ? (
                <Button onClick={() => setShowForm((s) => !s)} className="bg-accent text-accent-foreground hover:bg-accent/90">
                  {showForm ? "Hide Form" : "Book Your Spot Now"}
                </Button>
              ) : (
                <Button asChild>
                  <a href="/packages" rel="noreferrer">Book Your Spot Now</a>
                </Button>
              )}
            </div>

            {showForm && details.googleFormUrl && (
              <div className="mb-8 rounded-lg border bg-card p-2">
                <iframe
                  src={details.googleFormUrl}
                  width="100%"
                  height="800"
                  className="rounded-md"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
