// Tests for the sign-in form.
import React from "react";
import { fireEvent, wait } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import SignIn from "./SignIn";

// react-ga touches the DOM (<script> injection) which jsdom does not support,
// so stub it out for these tests.
jest.mock("react-ga", () => ({
  initialize: jest.fn(),
  set: jest.fn(),
}));

describe("SignIn", () => {
  afterEach(() => {
    if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
  });

  // The sign-in form should render its heading and email/password inputs.
  it("renders the sign-in form", () => {
    const { getByRole, getByLabelText } = renderWithProviders(<SignIn />);
    expect(getByRole("heading", { name: /Sign In/i })).toBeInTheDocument();
    expect(getByLabelText("Email")).toBeInTheDocument();
    expect(getByLabelText("Password")).toBeInTheDocument();
  });

  // The remember-me checkbox from the Material-UI sign-in template should render.
  it("renders the remember me checkbox", () => {
    const { getByLabelText } = renderWithProviders(<SignIn />);
    expect(getByLabelText("Remember me")).toBeInTheDocument();
  });

  // Submitting valid credentials should POST to the sign-in endpoint.
  it("submits credentials to the sign-in endpoint", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ json: () => Promise.resolve("token") })
    );

    const { getByRole, getByLabelText } = renderWithProviders(<SignIn />);
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(getByLabelText("Password"), {
      target: { value: "secret" },
    });
    fireEvent.click(getByRole("button", { name: /Sign In/i }));

    await wait(() => expect(global.fetch).toHaveBeenCalled());
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:8080/customer/signIn",
      expect.objectContaining({ method: "POST" })
    );
  });

  // Invalid email should fail validation and prevent the request.
  it("does not submit when the email is invalid", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ json: () => Promise.resolve("token") })
    );

    const { getByRole, getByLabelText } = renderWithProviders(<SignIn />);
    fireEvent.change(getByLabelText("Email"), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(getByLabelText("Password"), {
      target: { value: "secret" },
    });
    fireEvent.click(getByRole("button", { name: /Sign In/i }));

    // Allow react-hook-form's async validation to run, then confirm no request.
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
