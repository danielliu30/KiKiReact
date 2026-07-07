// Tests for the form used to add a new baked item to the store.
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import AddItemForm from "./AddItemForm";

describe("AddItemForm", () => {
  // Smoke test: every expected field and the submit button should render.
  it("renders the add item form", () => {
    const { getByLabelText, getByText } = render(<AddItemForm />);
    expect(getByLabelText("Category")).toBeInTheDocument();
    expect(getByLabelText("Flavor")).toBeInTheDocument();
    expect(getByLabelText("Size")).toBeInTheDocument();
    expect(getByText("Add Item")).toBeInTheDocument();
  });

  // Typing into a controlled input should update its value.
  it("updates input values when the user types", () => {
    const { getByLabelText } = render(<AddItemForm />);
    const categoryInput = getByLabelText("Category");
    fireEvent.change(categoryInput, { target: { value: "Cake" } });
    expect(categoryInput.value).toBe("Cake");
  });
});
