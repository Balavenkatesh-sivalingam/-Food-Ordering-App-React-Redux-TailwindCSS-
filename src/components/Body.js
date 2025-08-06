import RestaurantCard, { isVeg } from "./RestaurantCard";
import Shimmer from "./shimmer";
import { Link } from "react-router-dom";
import useListOfRestaurants from "../../utils/useListOfRestaurants";
import useOnlineStatus from "../../utils/useOnlineStatus";
import UserContext from "../../utils/UserContext";
import { useContext } from "react";

const Body = () => {
  const {
    listOfRestaurants,
    filteredRes,
    setfilteredRes,
    searchText,
    setSearchText,
  } = useListOfRestaurants();

  const onlineStatus = useOnlineStatus();
  const RestaurantOpen = isVeg(RestaurantCard);
  const { loggedInUser, setUserName } = useContext(UserContext);

  if (!onlineStatus)
    return <h1 className="text-center text-red-500 mt-4 text-xl">Oops! No Internet Connection</h1>;

  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body px-4 sm:px-6 md:px-10 py-6 max-w-screen-xl mx-auto">
      {/* Filter Section */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        {/* Left Block: Search + Filter Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 w-full lg:w-3/4">
          {/* Search Input + Button */}
          <div className="flex w-full sm:w-auto gap-2">
            <input
              type="text"
              className="w-full sm:w-64 px-4 py-2 border border-gray-400 rounded-md text-sm"
              placeholder="Search restaurants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className="bg-gray-300 hover:bg-amber-300 px-4 py-2 rounded-md text-sm"
              onClick={() => {
                const filt = listOfRestaurants.filter((res) =>
                  res.info.name.toLowerCase().includes(searchText)
                );
                setfilteredRes(filt);
              }}
            >
              Search
            </button>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 flex-wrap">
            <button
              className="bg-gray-300 hover:bg-amber-300 px-4 py-2 rounded-md text-sm"
              onClick={() => {
                const topList = listOfRestaurants.filter(
                  (res) => res.info.avgRating > 4.4
                );
                setfilteredRes(topList);
              }}
            >
              Top Class Restaurants
            </button>

            <button
              className="bg-gray-300 hover:bg-amber-300 px-4 py-2 rounded-md text-sm"
              onClick={() => {
                setfilteredRes(listOfRestaurants);
                setSearchText("");
              }}
            >
              Show All
            </button>
          </div>
        </div>

        {/* Right Block: Username */}
        <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-auto">
          <label className="text-sm font-medium">Username:</label>
          <input
            type="text"
            className="w-full sm:w-64 px-4 py-2 border border-gray-400 rounded-md text-sm"
            placeholder="Enter your name"
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>
      </div>

      {/* Restaurant Cards */}
      <div className="flex flex-wrap justify-center sm:justify-start gap-6">
        {filteredRes.map((restaurant) => (
          <Link key={restaurant.info.id} to={`/restaurant/${restaurant.info.id}`}>
            {restaurant.info.veg ? (
              <RestaurantOpen resData={restaurant} />
            ) : (
              <RestaurantCard resData={restaurant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
