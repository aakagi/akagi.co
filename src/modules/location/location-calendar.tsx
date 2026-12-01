"use client";

import { useEffect, useState } from "react";

const CALENDAR_URL =
  "https://calendar.google.com/calendar/embed?src=667rpkl8nc5ngfov6v5jm90uqh4iqcqf%40import.calendar.google.com&ctz=America%2FNew_York";

const INTERACTIONS = ["pointermove", "pointerdown", "touchstart", "keydown", "scroll"] as const;

// Google's embed is heavy and sets third-party cookies, so it only loads once the visitor
// interacts with the page (or presses the button).
export function LocationCalendar() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = () => setIsLoaded(true);
    INTERACTIONS.forEach((type) => window.addEventListener(type, load, { once: true }));
    return () => INTERACTIONS.forEach((type) => window.removeEventListener(type, load));
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <button
          type="button"
          className="cursor-pointer rounded border border-gray-300 px-4 py-2"
          onClick={() => setIsLoaded(true)}
        >
          Show calendar
        </button>
      </div>
    );
  }

  return <iframe title="Location calendar" src={CALENDAR_URL} className="w-full flex-1 border-0" />;
}
