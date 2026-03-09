// Root layout for the entire Next.js application.
// This layout wraps all pages and provides the global HTML structure,
// including the <html> and <body> tags, global CSS, and the shared MainHeader.

import "./globals.css"; // Import global CSS styles applied to all pages
import MainHeader from "@/components/main-header/main-header.js"; // Shared navigation header component

// Metadata for SEO – sets the default page title and description for the app
export const metadata = {
  title: "NextLevel Food",
  description: "Delicious meals, shared by a food-loving community.",
};

// RootLayout: The top-level layout component rendered for every route.
// Receives `children` which represents the currently active page/layout.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Render the shared header (navigation bar) on every page */}
        <MainHeader />
        {/* Render the current page content */}
        {children}
      </body>
    </html>
  );
}
