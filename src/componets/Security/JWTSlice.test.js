// Tests for the authentication/token Redux slice.
// Covers the token, logged-in user, Google Analytics object, and shopping cart state.
import reducer, {
  setJWTToken,
  resetStateToken,
  setUserAccount,
  setGoogAnalyt,
  addToShoppingCart,
  addCost,
  removeItemFromCart,
} from "./JWTSlice";

describe("JWTSlice", () => {
  const initialState = {
    tokenValue: "",
    userAccount: "",
    loggedIn: false,
    shoppingCart: {},
    totalCost: 0,
    GA: null,
  };

  const sampleItem = {
    ItemVariation: "chocolate-cake",
    BakedItem: "Cake",
    flavor: "Chocolate",
    cost: "12.50",
  };

  // Ensures the slice starts with the expected empty/default shape.
  it("should return the initial state", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual(initialState);
  });

  // setJWTToken stores the raw JWT returned by the backend.
  it("should set the JWT token", () => {
    expect(reducer(initialState, setJWTToken("abc123"))).toEqual({
      ...initialState,
      tokenValue: "abc123",
    });
  });

  // resetStateToken clears the stored token back to an empty string.
  it("should reset the JWT token", () => {
    const loggedIn = { ...initialState, tokenValue: "abc123" };
    expect(reducer(loggedIn, resetStateToken())).toEqual(initialState);
  });

  // setUserAccount records the user's email and marks the session as logged in.
  it("should set the user account and log the user in", () => {
    expect(reducer(initialState, setUserAccount("user@example.com"))).toEqual({
      ...initialState,
      userAccount: "user@example.com",
      loggedIn: true,
    });
  });

  // setGoogAnalyt stores the Google Analytics tracker instance.
  it("should store the Google Analytics instance", () => {
    const ga = { page: "/test" };
    expect(reducer(initialState, setGoogAnalyt(ga))).toEqual({
      ...initialState,
      GA: ga,
    });
  });

  // addToShoppingCart stores the item keyed by its variation identifier.
  it("should add an item to the shopping cart", () => {
    const next = reducer(initialState, addToShoppingCart(sampleItem));
    expect(next.shoppingCart[sampleItem.ItemVariation]).toBeDefined();
  });

  // addCost parses the payload as a float and adds it to the running total.
  it("should add cost to the total", () => {
    expect(reducer(initialState, addCost("12.50"))).toEqual({
      ...initialState,
      totalCost: 12.5,
    });
  });

  // removeItemFromCart deletes the keyed entry and subtracts the item cost.
  it("should remove an item from the cart and subtract its cost", () => {
    const filled = {
      ...initialState,
      shoppingCart: { [sampleItem.ItemVariation]: ["payload", sampleItem] },
      totalCost: 12.5,
    };
    const next = reducer(filled, removeItemFromCart(sampleItem));
    expect(next.shoppingCart[sampleItem.ItemVariation]).toBeUndefined();
    expect(next.totalCost).toBe(0);
  });
});
