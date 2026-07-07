// Tests for the sign-up form.
import React from "react";
import { fireEvent, wait } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import SignUp from "./SignUp";

describe("SignUp", () => {
  afterEach(() => {
    if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
  });

  // The sign-up form should render its heading and input fields.
  it("renders the sign-up form", () => {
    const { getByRole, getByLabelText } = renderWithProviders(<SignUp />);
    expect(getByRole("heading", { name: /Sign Up/i })).toBeInTheDocument();
    expect(getByLabelText("Username")).toBeInTheDocument();
    expect(getByLabelText("Email")).toBeInTheDocument();
    expect(getByLabelText("Password")).toBeInTheDocument();
  });

  // The form should provide a way to return to the sign-in view.
  it("provides a link back to sign in", () => {
    const { getByText } = renderWithProviders(<SignUp />);
    expect(getByText("Already have an account? Sign In")).toBeInTheDocument();
  });

  // Submitting valid details should POST to the sign-up endpoint.
  it("submits new account details to the sign-up endpoint", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ json: () => Promise.resolve("ok") })
    );

    const { getByRole, getByLabelText } = renderWithProviders(<SignUp />);
    fireEvent.change(getByLabelText("Username"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Password"), {
      target: { value: "secret" },
    });
    fireEvent.click(getByRole("button", { name: /Sign Up/i }));

    await wait(() => expect(global.fetch).toHaveBeenCalled());
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:8080/customer/signUp",
      expect.objectContaining({ method: "POST" })
    );
  });

  // Invalid input should fail validation and prevent the request.
  it("does not submit when the email is invalid", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ json: () => Promise.resolve("ok") })
    );

    const { getByRole, getByLabelText } = renderWithProviders(<SignUp />);
    fireEvent.change(getByLabelText("Username"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(getByLabelText("Password"), {
      target: { value: "secret" },
    });
    fireEvent.click(getByRole("button", { name: /Sign Up/i }));

    // Allow react-hook-form's async validation to run, then confirm no request.
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(global.fetch).not.toHaveBeenCalled();
  });

  // A failed sign-up request should surface the error alert.
  it("shows an error alert when the request fails", async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error("Server down")));

    const { getByRole, getByLabelText, findByText } = renderWithProviders(
      <SignUp />
    );
    fireEvent.change(getByLabelText("Username"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Password"), {
      target: { value: "secret" },
    });
    fireEvent.click(getByRole("button", { name: /Sign Up/i }));

    expect(await findByText("Error creating new Account")).toBeInTheDocument();
  });
});
