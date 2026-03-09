// Meals Page (app/meals/page.js)
// Route: "/meals"
// Displays the meals listing page where users can browse all shared recipes.
// Includes a header with a CTA to share a recipe, and a meals grid.

import Link from "next/link"; // Next.js Link for client-side navigation
import classes from "./page.module.css"; // CSS Module for scoped page styles
import mealsGrid from "@/components/meals/meals-grid"; // Component to render a grid of meal cards

// MealsPage: Rendered at the "/meals" route.
// Shows a page header with a highlighted tagline and a grid of meals.
// `params` can be used in the future to pass route or query parameters.
export default function MealsPage(params) {
  return (
    <>
      {/* ── Page Header ── */}
      <header className={classes.header}>
        <h1>
          Delicious meals, created{" "}
          {/* Highlighted text to emphasize user-generated content */}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>
          choose you favorite recipe and cook it yourself .it is easy easy and
          fun
        </p>

        {/* CTA link to navigate to the share meal form */}
        <span className={classes.cta}>
          <Link href="meals/share">Share your favorite Recipe</Link>
        </span>
      </header>

      {/* ── Meals Grid ── */}
      {/* Renders a grid of meals; currently passing an empty array as placeholder */}
      <main className={classes.main}>
        <mealsGrid meals={[]} />
      </main>
    </>
  );
}
