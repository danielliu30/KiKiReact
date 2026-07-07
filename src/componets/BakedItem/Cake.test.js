// Tests for the category view that lists baked items (Cake, Donut, Bread, Cookie).
import React from "react";
import { renderWithProviders } from "../../test-utils";
import Cake from "./Cake";

describe("Cake", () => {
  afterEach(() => {
    if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
  });

  // Without a token the component should short-circuit and show a sign-in prompt.
  it("renders the not-logged-in message when no token is present", () => {
    const { getByText } = renderWithProviders(<Cake />, { route: "/Cake" });
    expect(getByText("Not Logged In...")).toBeInTheDocument();
  });

  // With a token but before the fetch resolves the component should be in a loading state.
  it("renders the loading state when signed in but waiting for data", () => {
    const preloadedState = {
      token: {
        tokenValue: "valid-token",
        userAccount: "user@example.com",
        loggedIn: true,
        shoppingCart: {},
        totalCost: 0,
        GA: null,
      },
    };
    const { getByText } = renderWithProviders(<Cake />, {
      route: "/Cake",
      preloadedState,
    });
    expect(getByText("Loading...")).toBeInTheDocument();
  });

  // When the fetch rejects, the component should render an error message.
  it("renders an error message when the fetch fails", async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error("Boom")));

    const preloadedState = {
      token: {
        tokenValue: "valid-token",
        userAccount: "user@example.com",
        loggedIn: true,
        shoppingCart: {},
        totalCost: 0,
        GA: null,
      },
    };
    const { findByText } = renderWithProviders(<Cake />, {
      route: "/Cake",
      preloadedState,
    });
    expect(await findByText(/Error: Boom/)).toBeInTheDocument();
  });
});
