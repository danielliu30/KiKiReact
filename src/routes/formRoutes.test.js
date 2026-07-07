// Tests for the static route-to-component mapping used by hookrouter forms.
import React from "react";
import { render } from "@testing-library/react";
import formRoutes from "./formRoutes";

describe("formRoutes", () => {
  // The /AddItemForm path should resolve to a renderable AddItemForm component.
  it("renders the AddItemForm for the /AddItemForm route", () => {
    const Component = formRoutes["/AddItemForm"];
    const { getByLabelText } = render(<Component />);
    expect(getByLabelText("Category")).toBeInTheDocument();
  });
});
