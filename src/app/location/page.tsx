import { LocationCalendar } from "@/modules/location/location-calendar";

export default function Page() {
  return (
    <div className="flex h-screen flex-col">
      {/* Real page content: an iframe alone never counts as a paint, so the page could not be measured. */}
      <h1 className="px-4 py-2 text-sm font-medium">Location</h1>
      <LocationCalendar />
    </div>
  );
}
