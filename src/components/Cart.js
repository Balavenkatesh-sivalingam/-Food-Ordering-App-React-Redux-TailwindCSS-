import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../../utils/cartslice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-b from-white to-blue-50">
      <h1 className="text-3xl font-bold text-center mb-8">🛒 Your Cart</h1>

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
        {/* Clear Cart Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Cart Items</h2>
          <button
            onClick={handleClearCart}
            className="bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-2 rounded-md shadow transition duration-200"
          >
            Clear Cart
          </button>
        </div>

        {/* Empty Cart Message */}
        {cartItems.length === 0 ? (
          <h2 className="text-center text-gray-500 text-lg">
            Cart is empty. Please add some items.
          </h2>
        ) : (
          <ItemList items={cartItems} />
        )}
      </div>
    </div>
  );
};

export default Cart;
