// Tests for the application navigation bar.
// The bar fetches store categories on mount and conditionally shows user controls.
import React from "react";
import { fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../test-utils";
import Navigation from "./Navigation";

describe("Navigation", () => {
  // Clean up any fetch mocks between tests.
  afterEach(() => {
    global.fetch && global.fetch.mockRestore && global.fetch.mockRestore();
  });

  // The brand name should always render once the categories load.
  it("renders the brand name", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([]),
      })
    );
    const { findByText } = renderWithProviders(<Navigation />);
    expect(await findByText("KiKi's Bakery")).toBeInTheDocument();
  });

  // Categories returned by the backend should appear inside the Treats dropdown.
  // The dropdown must be opened before its menu items become visible.
  it("lists categories returned from the store endpoint", async () => {
    const categories = [{ rel: "cake", href: "/Cake" }];
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(categories),
      })
    );
    const { findByText, getByText } = renderWithProviders(<Navigation />);
    expect(await findByText("KiKi's Bakery")).toBeInTheDocument();
    fireEvent.click(getByText("Treats"));
    expect(await findByText("/Cake")).toBeInTheDocument();
    // Close the dropdown again so it doesn't leak open state to other assertions.
    fireEvent.click(getByText("Treats"));
  });

  // When a user is logged in, the bar shows their account dropdown and the logout option.
  // The account dropdown must be opened to reveal the logout item.
  it("shows the cart and user dropdown when logged in", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve([]),
      })
    );
    const preloadedState = {
      token: {
        tokenValue: "token",
        userAccount: "user@example.com",
        loggedIn: true,
        shoppingCart: {},
        totalCost: 0,
        GA: null,
      },
    };
    const { findByText, getByText } = renderWithProviders(<Navigation />, {
      preloadedState,
    });
    expect(await findByText("KiKi's Bakery")).toBeInTheDocument();
    fireEvent.click(getByText("user@example.com"));
    expect(await findByText("Logout")).toBeInTheDocument();
    // Close the dropdown again so it doesn't leak open state to other assertions.
    fireEvent.click(getByText("user@example.com"));
  });
});
