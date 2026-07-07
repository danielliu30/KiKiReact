// Tests for the individual line item inside the shopping cart.
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import ShoppingCartItem from "./ShoppingCartItems";

describe("ShoppingCartItem", () => {
  const item = [
    "action",
    {
      ItemVariation: "vanilla-cake",
      BakedItem: "Cake",
      flavor: "Vanilla",
      cost: "15.00",
    },
  ];

  const removePurchasedGood = jest.fn();
  const classes = { listItem: "" };

  // The line item should display the baked good name, flavor, and price.
  it("renders the item details", () => {
    const { getByText } = render(
      <ShoppingCartItem item={item} classes={classes} removePurchasedGood={removePurchasedGood} />
    );
    expect(getByText("Cake")).toBeInTheDocument();
    expect(getByText("Vanilla")).toBeInTheDocument();
    expect(getByText("$15.00")).toBeInTheDocument();
  });

  // Clicking the delete icon should tell the parent to remove the actual item object.
  it("calls removePurchasedGood with the item when delete is clicked", () => {
    const { getByLabelText } = render(
      <ShoppingCartItem item={item} classes={classes} removePurchasedGood={removePurchasedGood} />
    );
    fireEvent.click(getByLabelText("delete item"));
    expect(removePurchasedGood).toHaveBeenCalledWith(item[1]);
  });
});
