'use client';

// Route-level styles for the roci path.
//
// Tailwind is only needed by roci (the rest of the app runs on Chakra),
// so the CSS is imported here from client components of the roci routes
// only – keeping it out of every other route's bundle.
import '../index.css';

export function RosiStyles() {
    return null;
}
