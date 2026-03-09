import classes from "./meals.grid.module.css";
import MealItem from "./meal-item";

export default function mealsGrid(params) {
  return <ul className={classes.meals}>
    {mealsGrid.map(meal=>{
      <li key={meal.id}>
      <MealItem {...meal} />
      </li>
    })}
  </ul>
}
