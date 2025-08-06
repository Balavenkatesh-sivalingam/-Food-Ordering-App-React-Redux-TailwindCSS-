import ItemList from "./components/ItemList";

const RestaurantItem = ({ data, showItems, setShowIndex, dummy }) => {
  const handleClick = () => {
    setShowIndex();
  };

  return (
    <div className="w-full sm:w-11/12 md:w-10/12 lg:w-8/12 mx-auto my-4 bg-white rounded-xl shadow transition-all duration-300">
      {/* Accordion Header */}
      <div
        className="flex justify-between items-center p-4 cursor-pointer bg-gray-100 rounded-t-xl hover:bg-gray-200"
        onClick={handleClick}
      >
        <span className="font-semibold text-lg sm:text-xl text-gray-800">
          {data.title}{" "}
          <span className="text-sm text-gray-500">({data.itemCards.length})</span>
        </span>
        <span className="text-xl">{showItems ? "🔼" : "🔽"}</span>
      </div>

      {/* Accordion Body */}
      {showItems && (
        <div className="p-4 border-t">
          <ItemList key={data.categoryId} items={data.itemCards} dummy={dummy} />
        </div>
      )}
    </div>
  );
};

export default RestaurantItem;
