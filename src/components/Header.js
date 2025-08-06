import { LOGO_URL } from "../../utils/constants";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../../utils/UserContext";
import { useSelector } from "react-redux";

export const Header = () => {
  const [btn, setBtn] = useState("Login");

  const { loggedInUser } = useContext(UserContext);
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-gray-300 to-blue-50 shadow-lg mb-2 px-4 py-4">
      {/* Logo */}
      <div className="mb-4 md:mb-0">
        <img className="w-32 sm:w-40 md:w-52 lg:w-[250px] rounded-2xl" src={LOGO_URL} />
      </div>

      {/* Nav Items */}
      <div className="w-full md:w-auto">
        <ul className="flex flex-col md:flex-row items-center gap-4 text-base sm:text-lg md:text-xl lg:text-2xl">
          <li className="hover:text-yellow-500">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-yellow-500">
            <Link to="/About">About</Link>
          </li>
          <li className="hover:text-yellow-500">
            <Link to="/Contact">Contact Us</Link>
          </li>
          <li className="hover:text-yellow-500">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="hover:text-yellow-500">
            <Link to="/cart">🛒 - {cartItems.length} items</Link>
          </li>
          <li>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm sm:text-base hover:bg-blue-600 transition-all duration-200"
              onClick={() => {
                setBtn((prev) => (prev === "Login" ? "Byebye" : "Login"));
              }}
            >
              {btn}
            </button>
          </li>
          <li className="font-bold hover:text-yellow-500 text-sm sm:text-base">
            {loggedInUser}
          </li>
        </ul>
      </div>
    </div>
  );
};
