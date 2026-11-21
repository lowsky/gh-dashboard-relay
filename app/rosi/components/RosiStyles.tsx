'use client';

// Route-level styles for the rosi path.
//
// Tailwind is only needed by rosi (the rest of the app runs on Chakra),
// so the CSS is imported here from client components of the rosi routes
// only – keeping it out of every other route's bundle.
import '../index.css';

export function RosiStyles() {
    return null;
}
