// Tests for the profile home page that displays the user's avatar.
import React from "react";
import { renderWithProviders } from "../../test-utils";
import ProfileHome from "./ProfileHome";

describe("ProfileHome", () => {
  // The profile page should render the upload picture button.
  it("renders the profile picture upload button", () => {
    const { getByLabelText } = renderWithProviders(<ProfileHome />);
    expect(getByLabelText("upload picture")).toBeInTheDocument();
  });

  // When a profile picture URL exists in Redux, it should be used as the avatar source.
  // Material-UI's Avatar renders an <img> (with the provided alt) only when a src is set.
  it("uses the profile picture from state when available", () => {
    const preloadedState = {
      profile: { profilePic: "https://example.com/avatar.png" },
    };
    const { getByAltText } = renderWithProviders(<ProfileHome />, {
      preloadedState,
    });
    expect(getByAltText("profile picture")).toHaveAttribute(
      "src",
      "https://example.com/avatar.png"
    );
  });
});
