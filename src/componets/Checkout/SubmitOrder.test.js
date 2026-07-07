// Tests for the final review step of the checkout flow.
import React from "react";
import { renderWithProviders } from "../../test-utils";
import SubmitOrder from "./SubmitOrder";

describe("SubmitOrder", () => {
  const cartItems = [
    {
      ItemVariation: "vanilla-cake",
      BakedItem: "Cake",
      flavor: "Vanilla",
      cost: "15.00",
    },
  ];

  const preloadedState = {
    token: {
      tokenValue: "",
      userAccount: "",
      loggedIn: false,
      shoppingCart: cartItems,
      totalCost: 15.0,
      GA: null,
    },
  };

  const style = { buttons: "" };

  // The order summary should list each cart item and the order total.
  it("renders the final order summary", () => {
    const { getByText } = renderWithProviders(
      <SubmitOrder handleNext={jest.fn()} handleBack={jest.fn()} style={style} />,
      { preloadedState }
    );
    expect(getByText("Order summary")).toBeInTheDocument();
    expect(getByText("Cake")).toBeInTheDocument();
    expect(getByText("Vanilla")).toBeInTheDocument();
    expect(getByText("15")).toBeInTheDocument();
  });

  // Placeholder shipping and payment detail sections should render.
  it("renders shipping and payment sections", () => {
    const { getByText } = renderWithProviders(
      <SubmitOrder handleNext={jest.fn()} handleBack={jest.fn()} style={style} />,
      { preloadedState }
    );
    expect(getByText("Shipping")).toBeInTheDocument();
    expect(getByText("John Smith")).toBeInTheDocument();
    expect(getByText("Payment details")).toBeInTheDocument();
  });
});
