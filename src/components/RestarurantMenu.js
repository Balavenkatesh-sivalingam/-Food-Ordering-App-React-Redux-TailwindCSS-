import Shimmer from "./shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../../utils/useRestarurantmenu";
import RestaurantItem from "../RestaurantItem";
import { useState } from "react";

const RestaurantMenu = () => {
  const { resId } = useParams();

  const dummy = "Dummy Data";

  const resInfo = useRestaurantMenu(resId);

  const [showIndex, setShowIndex] = useState(null);

  if (resInfo === null) {
    return <Shimmer />;
  }
  const { name, avgRating, cuisines, costForTwo, sla } =
    resInfo?.cards[2]?.card?.card?.info;

  const menuCards =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2].card.card
      .itemCards;

  console.log("Found categories:", menuCards);
  const items =
    resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    );
  console.log("Found Items:", items);

  return (
    <div className="m-8 p-5  text-center">
      <h1 className="font-bold text-4xl py-3">{name}</h1>
      <h2 className="text-lg font-medium">{cuisines.join(", ")}</h2>
      <h2 className="m-3 p-2 font-medium text-3xl ">Menu</h2>
      {/* {items Accordion} */}
      {items.map((i, index) => (
        <RestaurantItem
          key={i.card.card.categoryId}
          data={i?.card?.card}
          showItems={index === showIndex}
          setShowIndex={() =>
            setShowIndex((prevIndex) => (prevIndex === index ? null : index))
          }
          dummy = {dummy}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
