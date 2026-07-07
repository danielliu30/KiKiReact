// Tests for the shopping cart summary shown during checkout.
import React from "react";
import { renderWithProviders } from "../../test-utils";
import ShoppingCart from "./ShoppingCart";

describe("ShoppingCart", () => {
  const cartItem = {
    ItemVariation: "vanilla-cake",
    BakedItem: "Cake",
    flavor: "Vanilla",
    cost: "15.00",
  };

  // An empty cart should show a clear message instead of a list.
  it("renders the empty cart message when the cart has no items", () => {
    const { getByText } = renderWithProviders(<ShoppingCart />);
    expect(getByText("Cart is Empty")).toBeInTheDocument();
  });

  // Items from the Redux store should be listed with their name, flavor, and cost,
  // and the total should be formatted to two decimal places.
  it("renders the order summary and total when items are present", () => {
    const preloadedState = {
      token: {
        tokenValue: "",
        userAccount: "",
        loggedIn: false,
        shoppingCart: {
          [cartItem.ItemVariation]: ["payload", cartItem],
        },
        totalCost: 15.0,
        GA: null,
      },
    };
    const { getByText, getAllByText } = renderWithProviders(
      <ShoppingCart style={{ buttons: "" }} />,
      { preloadedState }
    );
    expect(getByText("Order summary")).toBeInTheDocument();
    expect(getByText("Cake")).toBeInTheDocument();
    expect(getByText("Vanilla")).toBeInTheDocument();
    // Both the line item and the total show $15.00 for this single-item cart.
    expect(getAllByText("$15.00")).toHaveLength(2);
    expect(getByText("Total")).toBeInTheDocument();
  });
});
