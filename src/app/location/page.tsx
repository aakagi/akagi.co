export default function Page() {
  return (
    <div className="flex h-screen flex-col">
      {/* Real page content: an iframe alone never counts as a paint, so the page could not be measured. */}
      <h1 className="px-4 py-2 text-sm font-medium">Location</h1>
      <iframe
        title="Location calendar"
        src="https://calendar.google.com/calendar/embed?src=667rpkl8nc5ngfov6v5jm90uqh4iqcqf%40import.calendar.google.com&ctz=America%2FNew_York"
        className="w-full flex-1 border-0"
      />
    </div>
  );
}
