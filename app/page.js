// Home Page (app/page.js)
// This is the root "/" route of the application.
// It displays the landing page with an image slideshow, hero text,
// call-to-action links, and informational sections about the platform.

import classes from "./page.module.css"; // CSS Module for scoped styles
import Link from "next/link"; // Next.js Link component for client-side navigation
import ImageSlideshow from "@/components/images/image-slideShow"; // Auto-playing image slideshow component

// Home: The default export rendered at the "/" route
export default function Home() {
  return (
    <>
      {/* ── Header Section ── */}
      <header className={classes.header}>
        {/* Image slideshow displayed as a visual banner */}
        <div className={classes.slideshow}>
          <ImageSlideshow />
        </div>

        <div>
          {/* Hero text: main tagline of the application */}
          <div className={classes.hero}>
            <h1>NextLevel for NextLevel Foodies</h1>
            <p>Taste &amp; share food from all over the world. </p>
          </div>

          {/* Call-to-action buttons: navigate to community or meals pages */}
          <div className={classes.cta}>
            <Link href="/community">join the community</Link>
            <Link href="/meals">Explore Meals</Link>
          </div>
        </div>
      </header>

      {/* ── Main Content Section ── */}
      <main>
        {" "}
        {/* "How it works" section: explains the platform's purpose */}
        <section className={classes.section}>
          <h2>How it works</h2>
          <p>
            NextLevel Food is a platform for foodies to share their favorite
            recipes with the world. It&apos;s a place to discover new dishes,
            and to connect with other food lovers.
          </p>
          <p>
            NextLevel Food is a place to discover new dishes, and to connect
            with other food lovers.
          </p>
        </section>
        {/* "Why NextLevel Food?" section: highlights the platform's value */}
        <section className={classes.section}>
          <h2>Why NextLevel Food?</h2>
          <p>
            NextLevel Food is a platform for foodies to share their favorite
            recipes with the world. It&apos;s a place to discover new dishes,
            and to connect with other food lovers.
          </p>
          <p>
            NextLevel Food is a place to discover new dishes, and to connect
            with other food lovers.
          </p>
        </section>
      </main>
    </>
  );
}
