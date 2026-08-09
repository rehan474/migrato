import { Destination } from "@/data/destinations";
import { MapPin } from "lucide-react";

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-navy-50 bg-white p-4 shadow-card">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
        <MapPin className="h-5 w-5" />
      </div>
      <div>
        <p className="font-semibold text-migdark">{destination.country}</p>
        <p className="text-xs text-migdark/55">{destination.category}</p>
      </div>
    </div>
  );
}
