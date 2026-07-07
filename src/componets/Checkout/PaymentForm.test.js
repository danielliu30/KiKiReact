// Tests for the payment step of checkout.
// Verifies form fields, card type options, and the back-button handler.
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils";
import PaymentForm from "./PaymentForm";

describe("PaymentForm", () => {
  const handleNext = jest.fn();
  const handleBack = jest.fn();
  const style = { buttons: "" };

  // All required fields for a credit-card form should be visible.
  // getByText is used for labels because Material-UI's Select does not wire the
  // <label> to a standard form control in a way that getByLabelText expects.
  it("renders the payment form fields", () => {
    const { getByText } = renderWithProviders(
      <PaymentForm handleNext={handleNext} handleBack={handleBack} style={style} />
    );
    expect(getByText(/Name on card/i)).toBeInTheDocument();
    expect(getByText(/Card Type/i)).toBeInTheDocument();
    expect(getByText(/Card number/i)).toBeInTheDocument();
    expect(getByText(/Expiry date/i)).toBeInTheDocument();
    expect(getByText(/CVV/i)).toBeInTheDocument();
    expect(getByText("Remember credit card details for next time")).toBeInTheDocument();
  });

  // The card type dropdown should list the supported card networks when opened.
  it("lists the supported card types", () => {
    const { getAllByRole, getByTestId } = renderWithProviders(
      <PaymentForm handleNext={handleNext} handleBack={handleBack} style={style} />
    );
    fireEvent.mouseDown(getByTestId("card-type-select"));
    const options = getAllByRole("option");
    const optionTexts = options.map((option) => option.textContent);
    expect(optionTexts).toContain("VISA");
    expect(optionTexts).toContain("Master");
    expect(optionTexts).toContain("American Express");
    expect(optionTexts).toContain("Discover");
  });

  // The back button should invoke the parent handler without submitting.
  it("calls handleBack when the back button is clicked", () => {
    const { getByText } = renderWithProviders(
      <PaymentForm handleNext={handleNext} handleBack={handleBack} style={style} />
    );
    fireEvent.click(getByText("Back"));
    expect(handleBack).toHaveBeenCalled();
  });
});
