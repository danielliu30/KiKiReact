// Tests for the landing page that toggles between SignIn and SignUp views.
import React from "react";
import { fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import HomePage from "./HomePage";

describe("HomePage", () => {
  // The default landing state should present the sign-in form.
  it("renders the sign-in view by default", () => {
    const { getByRole } = renderWithProviders(<HomePage />);
    expect(getByRole("heading", { name: /Sign In/i })).toBeInTheDocument();
  });

  // Clicking the sign-up link should swap in the sign-up form.
  it("switches to the sign-up view when the sign-up link is clicked", () => {
    const { getByText, getByRole } = renderWithProviders(<HomePage />);
    fireEvent.click(getByText("Don't have an account? Sign Up"));
    expect(getByRole("heading", { name: /Sign Up/i })).toBeInTheDocument();
  });

  // Users should be able to switch back from sign-up to sign-in.
  it("switches back to the sign-in view from the sign-up view", () => {
    const { getByText, getByRole, queryByRole } = renderWithProviders(<HomePage />);
    fireEvent.click(getByText("Don't have an account? Sign Up"));
    expect(getByRole("heading", { name: /Sign Up/i })).toBeInTheDocument();
    fireEvent.click(getByText("Already have an account? Sign In"));
    expect(queryByRole("heading", { name: /Sign In/i })).toBeInTheDocument();
  });
});
