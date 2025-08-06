const { render, screen, fireEvent } = require("@testing-library/react");
import { Provider } from "react-redux";
import { Header } from "../Header";
import appStore from "../../../utils/appStore";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

it("should load header component with a login button", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const loginButton = screen.getByRole("button");

  expect(loginButton).toBeInTheDocument();
});
it("should load header component with 0 cart item", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartItems = screen.getByText("🛒 - 0 items");

  expect(cartItems).toBeInTheDocument();
});
it("should load header component with any cart item", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartItems = screen.getByText(/🛒 /); //inside here is cart symbol if you use this /cart/ it will match partially

  expect(cartItems).toBeInTheDocument();
});
it("should change login button to logout button on click", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const loginButton = screen.getByRole("button", { name: "Login" });

  fireEvent.click(loginButton);

  const logOutButton = screen.getByRole("button", { name: "Byebye" });

  expect(loginButton).toBeInTheDocument();
});
