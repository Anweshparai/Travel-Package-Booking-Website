import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Clock } from "lucide-react";

export interface PackageCardProps {
  title: string;
  duration: string;
  price: string;
  location: string;
  image: string;
  onView: () => void;
}

export function PackageCard({ title, duration, price, location, image, onView }: PackageCardProps) {
  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded bg-white/90 px-2 py-1 text-xs font-medium text-foreground">{price}</div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="mt-2 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2"><Clock className="h-4 w-4" />{duration}</div>
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4" />{location}</div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button onClick={onView}>View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}
