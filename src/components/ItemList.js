import { useDispatch } from "react-redux";
import { CDN_URL } from "../../utils/constants";
import { addItem } from "../../utils/cartslice";

const ItemList = ({ items, dummy }) => {
  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div className="space-y-6">
      {items.map((item) => {
        const info = item.card.info;

        return (
          <div
            key={info.id}
            className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center p-4 border-b border-gray-300 bg-white rounded-lg shadow-sm"
          >
            {/* Left Section: Name, Price, Description */}
            <div className="sm:w-8/12 w-full">
              <h3 className="font-semibold text-lg sm:text-xl mb-1">
                {info.name}
                <span className="text-gray-600 text-base font-medium">
                  {" "}
                  - ₹{(info.price ?? info.defaultPrice) / 100}
                </span>
              </h3>
              <p className="text-sm text-gray-500">{info.description}</p>
            </div>

            {/* Right Section: Image + Button */}
            <div className="sm:w-44 w-full relative">
              {info.imageId && (
                <img
                  src={CDN_URL + info.imageId}
                  alt={info.name}
                  className="w-full h-28 object-cover rounded-md mb-2"
                />
              )}
              <button
                className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md text-sm shadow-md transition-all duration-200"
                onClick={() => handleAddItem(item)}
              >
                Add ➕
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
