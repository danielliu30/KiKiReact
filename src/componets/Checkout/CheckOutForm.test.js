// Tests for the multi-step checkout flow.
// The component renders ShoppingCart, PaymentForm, and SubmitOrder based on the
// active step.
import React from "react";
import { fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import CheckOutForm from "./CheckOutForm";

describe("CheckOutForm", () => {
  const cartItem = {
    ItemVariation: "vanilla-cake",
    BakedItem: "Cake",
    flavor: "Vanilla",
    cost: "15.00",
  };

  const preloadedState = {
    token: {
      tokenValue: "token",
      userAccount: "user@example.com",
      loggedIn: true,
      shoppingCart: {
        [cartItem.ItemVariation]: ["payload", cartItem],
      },
      totalCost: 15.0,
      GA: null,
    },
  };

  // Smoke test for the stepper labels and overall heading.
  it("renders the checkout stepper", () => {
    const { getByText } = renderWithProviders(<CheckOutForm />);
    expect(getByText("Checkout")).toBeInTheDocument();
    expect(getByText("Shipping address")).toBeInTheDocument();
    expect(getByText("Payment details")).toBeInTheDocument();
    expect(getByText("Review your order")).toBeInTheDocument();
  });

  // With items in the cart, clicking Next should advance from the cart step
  // to the payment step.
  it("moves from the cart step to the payment step", () => {
    const { getByText } = renderWithProviders(<CheckOutForm />, {
      preloadedState,
    });
    fireEvent.click(getByText("Next"));
    expect(getByText("Payment method")).toBeInTheDocument();
  });

  // When no items are in the cart, the embedded ShoppingCart shows an empty message.
  it("displays the empty cart message when the cart has no items", () => {
    const { getByText } = renderWithProviders(<CheckOutForm />);
    expect(getByText("Cart is Empty")).toBeInTheDocument();
  });
});
