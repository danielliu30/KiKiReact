// Tests for the root reducer created by combineReducers.
// Ensures all slice keys are present and each slice has its expected initial state.
import allReducers from "./CombineSlice";
import { createTestStore } from "../../test-utils";

describe("CombineSlice", () => {
  // The combined reducer should expose the three slice keys used by the app.
  it("should combine all reducer keys", () => {
    const store = createTestStore();
    const state = store.getState();
    expect(state).toHaveProperty("token");
    expect(state).toHaveProperty("cardContent");
    expect(state).toHaveProperty("profile");
  });

  // The initial state of the combined store should match the initial states
  // of the individual slices.
  it("should contain the expected initial slice shapes", () => {
    const store = createTestStore();
    const state = store.getState();
    expect(state.token).toEqual({
      tokenValue: "",
      userAccount: "",
      loggedIn: false,
      shoppingCart: {},
      totalCost: 0,
      GA: null,
    });
    expect(state.cardContent).toEqual({
      CardNumber: "",
      CardExp: "",
      CVV: "",
      NameOnCard: "",
      TotalCost: 0,
    });
    expect(state.profile).toEqual({ profilePic: "" });
  });
});
