// Community Page (app/community/page.js)
// Route: "/community"
// Displays the community hub of the NextLevel Food platform.
// Shows a header with a tagline and a list of community perks
// (sharing recipes, finding friends, and attending exclusive events).

import Image from "next/image"; // Next.js optimized Image component

// Icon assets for the community perks list
import mealIcon from "@/assets/icons/meal.png"; // Icon representing meal sharing
import communityIcon from "@/assets/icons/community.png"; // Icon representing community
import eventsIcon from "@/assets/icons/events.png"; // Icon representing events

import classes from "./page.module.css"; // CSS Module for scoped page styles

// CommunityPage: Rendered at the "/community" route.
// Encourages users to join the food-sharing community.
export default function CommunityPage() {
  return (
    <>
      {/* ── Page Header ── */}
      <header className={classes.header}>
        <h1>
          {/* Highlighted keyword to draw attention to "Food" */}
          One shared passion: <span className={classes.highlight}>Food</span>
        </h1>
        <p>Join our community and share your favorite recipes!</p>
      </header>

      {/* ── Main Content: Community Perks ── */}
      <main className={classes.main}>
        <h2>Community Perks</h2>

        {/* List of perks with icon and description for each */}
        <ul className={classes.perks}>
          {/* Perk 1: Share and discover recipes */}
          <li>
            <Image src={mealIcon} alt="A delicious meal" />
            <p>Share &amp; discover recipes</p>
          </li>

          {/* Perk 2: Connect with like-minded people */}
          <li>
            <Image src={communityIcon} alt="A crowd of people, cooking" />
            <p>Find new friends &amp; like-minded people</p>
          </li>

          {/* Perk 3: Participate in exclusive cooking events */}
          <li>
            <Image
              src={eventsIcon}
              alt="A crowd of people at a cooking event"
            />
            <p>Participate in exclusive events</p>
          </li>
        </ul>
      </main>
    </>
  );
}
