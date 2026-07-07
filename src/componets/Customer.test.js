// Tests for the customer list view.
// The component fetches data from the backend when a token is available.
import React from "react";
import { renderWithProviders } from "../test-utils";
import Customer from "./Customer";

describe("Customer", () => {
  // Clean up any fetch mocks between tests.
  afterEach(() => {
    global.fetch && global.fetch.mockRestore && global.fetch.mockRestore();
  });

  // Without a token no request is made and the component stays in a loading state.
  it("renders loading when no token is present", () => {
    const { getByText } = renderWithProviders(<Customer />);
    expect(getByText("Loading...")).toBeInTheDocument();
  });

  // With a token, a successful fetch should populate the customer table.
  it("renders the customer list after fetching data", async () => {
    const customers = [
      { name: "Alice", member: "Gold" },
      { name: "Bob", member: "Silver" },
    ];
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(customers),
      })
    );

    const preloadedState = {
      token: {
        tokenValue: "valid-token",
        userAccount: "admin@example.com",
        loggedIn: true,
        shoppingCart: {},
        totalCost: 0,
        GA: null,
      },
    };

    const { findByText, getByText } = renderWithProviders(<Customer />, {
      preloadedState,
    });
    expect(getByText("Loading...")).toBeInTheDocument();
    expect(await findByText("Alice")).toBeInTheDocument();
    expect(await findByText("Bob")).toBeInTheDocument();
    expect(await findByText("Gold")).toBeInTheDocument();
    expect(await findByText("Silver")).toBeInTheDocument();
  });

  // When the request fails the component should surface an error message.
  it("renders an error message when the fetch fails", async () => {
    global.fetch = jest.fn(() =>
      Promise.reject(new Error("Network down"))
    );

    const preloadedState = {
      token: {
        tokenValue: "valid-token",
        userAccount: "admin@example.com",
        loggedIn: true,
        shoppingCart: {},
        totalCost: 0,
        GA: null,
      },
    };

    const { findByText } = renderWithProviders(<Customer />, {
      preloadedState,
    });
    expect(await findByText(/Error: Network down/)).toBeInTheDocument();
  });
});
