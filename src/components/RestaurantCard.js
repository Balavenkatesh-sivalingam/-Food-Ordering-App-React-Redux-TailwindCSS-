import { CDN_URL } from "../../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { cloudinaryImageId, name, avgRating, cuisines, costForTwo, sla } =
    resData?.info;

  return (
    <div className="bg-gray-100 hover:bg-gray-200 transition-shadow hover:shadow-md rounded-xl p-4 w-full sm:w-[47%] md:w-[300px] h-96 max-w-full">
      <img
        className="w-full h-44 sm:h-48 object-cover rounded-md mb-3"
        alt="restaurant"
        src={CDN_URL + cloudinaryImageId}
      />

      <h3 className="font-bold text-base sm:text-lg mb-1">{name}</h3>

      <h4 className="text-sm text-gray-700 mb-1 break-words line-clamp-2">
        {cuisines.join(", ")}
      </h4>

      <h4 className="text-sm font-semibold text-gray-800 mb-1">
        ⭐ {avgRating}
      </h4>

      <h4 className="text-sm text-gray-800 mb-1">{costForTwo}</h4>

      <h4 className="text-sm text-gray-600">{sla?.slaString}</h4>
    </div>
  );
};

// HOC: Veg Badge
export const isVeg = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative w-full sm:w-[47%] md:w-[300px]">
        <span className="absolute top-2 left-2 bg-white text-green-600 text-xs font-semibold px-2 py-1 rounded shadow">
          Veg 🌿
        </span>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
