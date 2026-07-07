// Tests for the top-level React Router switch that maps URLs to application views.
import React from "react";
import { renderWithProviders } from "../test-utils";
import MainRoute from "./MainRoute";

describe("MainRoute", () => {
  // The root route should render the HomePage (which defaults to SignIn).
  it("renders the home page at the root route", () => {
    const { getByRole } = renderWithProviders(<MainRoute />, { route: "/" });
    expect(getByRole("heading", { name: /Sign In/i })).toBeInTheDocument();
  });

  // A dynamic category route should render the Cake view; without a token it
  // shows the not-logged-in message.
  it("renders the cake view for a category route", () => {
    const { getByText } = renderWithProviders(<MainRoute />, { route: "/Cake" });
    expect(getByText("Not Logged In...")).toBeInTheDocument();
  });
});
