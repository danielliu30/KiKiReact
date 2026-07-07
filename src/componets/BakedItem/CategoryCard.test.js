// Tests for the card that displays one baked item in a category grid.
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import CategoryCard from "./CategoryCard";

describe("CategoryCard", () => {
  const item = {
    ItemVariation: "vanilla-cake",
    BakedItem: "Cake",
    flavor: "Vanilla",
    cost: "15.00",
    calories: "300",
    layers: "2",
    toppings: "Sprinkles",
  };

  const addToCart = jest.fn();

  // The card should surface the item name, variation, and cost.
  it("renders item details", () => {
    const { getByText } = render(<CategoryCard item={item} addToCart={addToCart} />);
    expect(getByText("Cake")).toBeInTheDocument();
    expect(getByText(/Time Made | vanilla-cake/)).toBeInTheDocument();
    expect(getByText(/Cost | 15.00/)).toBeInTheDocument();
  });

  // Clicking the cart icon should notify the parent with the full item object.
  it("calls addToCart when the cart icon is clicked", () => {
    const { getByTitle } = render(<CategoryCard item={item} addToCart={addToCart} />);
    fireEvent.click(getByTitle("Add To Cart"));
    expect(addToCart).toHaveBeenCalledWith(item);
  });
});
