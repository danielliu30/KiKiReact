// Tests for the email-verification page.
// The page reads the verification token from the URL and calls the backend.
import React from "react";
import { fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../test-utils";
import Verified from "./Verifed";

describe("Verified", () => {
  afterEach(() => {
    if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
  });

  // The initial view should simply show the Verify button and no result message.
  it("renders the verify button", () => {
    const { getByText, queryByText } = renderWithProviders(<Verified />, {
      route: "/Verified/abc123",
    });
    expect(getByText("Verify")).toBeInTheDocument();
    expect(queryByText(/Account is Verified/i)).not.toBeInTheDocument();
    expect(queryByText(/token invalid/i)).not.toBeInTheDocument();
  });

  // Clicking Verify should call the verification endpoint with the URL token.
  it("calls the verification endpoint when the button is clicked", () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(false),
      })
    );

    const { getByText } = renderWithProviders(<Verified />, {
      route: "/Verified/abc123",
    });
    fireEvent.click(getByText("Verify"));

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:8080/customer/verifiedToken-abc123"
    );
  });

  // A truthy response should render the success message.
  it("shows the success message when the token is valid", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(true),
      })
    );

    const { getByText, findByText } = renderWithProviders(<Verified />, {
      route: "/Verified/abc123",
    });
    fireEvent.click(getByText("Verify"));
    expect(await findByText("Account is Verified!")).toBeInTheDocument();
  });

  // A falsy response should render the failure message.
  it("shows the failure message when the token is invalid", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(false),
      })
    );

    const { getByText, findByText } = renderWithProviders(<Verified />, {
      route: "/Verified/abc123",
    });
    fireEvent.click(getByText("Verify"));
    expect(await findByText(/token invalid/i)).toBeInTheDocument();
  });
});
