// Tests for the profile picture Redux slice.
import reducer, { setChangedPicture } from "./ProfileSlice";

describe("ProfileSlice", () => {
  const initialState = {
    profilePic: "",
  };

  // The reducer should start with an empty profile picture.
  it("should return the initial state", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual(initialState);
  });

  // setChangedPicture replaces the stored profile picture URL.
  it("should update the profile picture", () => {
    const imageUrl = "https://example.com/avatar.png";
    expect(reducer(initialState, setChangedPicture(imageUrl))).toEqual({
      profilePic: imageUrl,
    });
  });
});
