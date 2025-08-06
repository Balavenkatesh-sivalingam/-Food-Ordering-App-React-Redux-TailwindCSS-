import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Contact from "../components/Contact";

describe("Contact us page test cases", ()=> {
    test("should load contact us component", () => {
  render(<Contact />);
  const heading = screen.getByRole("heading");
  expect(heading).toBeInTheDocument();
});

test("should load button inside contact component", () => {
  render(<Contact />);
  const button  = screen.getByText("Submit");
  expect(button).toBeInTheDocument();
});
test("should load input inside contact component", () => {
  render(<Contact />);
  const inputName  = screen.getByPlaceholderText("name");
  expect(inputName).toBeInTheDocument();
});

test("Should load 2 input box on the contact component", ()=>{
    render(<Contact />);
    const inputBox = screen.getAllByRole("textbox");

    expect(inputBox.length).toBe(2);
})


})

