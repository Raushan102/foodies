// Meal Detail Page (app/meals/[slug]/page.js)
// Route: "/meals/:slug"  (e.g., "/meals/spaghetti-carbonara")
// This is a dynamic route page. The `slug` from the URL is extracted
// via `params` and can be used to fetch and display a specific meal's details.

// MealsDynamicRoute: Rendered for any "/meals/<slug>" URL.
// `params.slug` contains the dynamic segment from the URL.
// TODO: Fetch real meal data using `params.slug` from the database/API
//       and render the full meal detail view (ingredients, instructions, image, etc.)
export default function MealsDynamicRoute({ params }) {
  return (
    <main>
      {/* Temporarily displaying the slug to confirm dynamic routing works */}
      <h1>{params.slug}</h1>
    </main>
  );
}
