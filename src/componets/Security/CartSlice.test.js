// Tests for the checkout/card-content Redux slice.
// Verifies that each action creator updates the expected slice of state.
import reducer, {
  setCardNumber,
  setCardExp,
  setCVV,
  setNameOnCard,
  changeTotalCost,
} from "./CartSlice";

describe("CartSlice", () => {
  const initialState = {
    CardNumber: "",
    CardExp: "",
    CVV: "",
    NameOnCard: "",
    TotalCost: 0,
  };

  // The reducer should return its documented initial state when called with no action.
  it("should return the initial state", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual(initialState);
  });

  // Each setter action should replace the matching field and leave the rest untouched.
  it("should set the card number", () => {
    expect(reducer(initialState, setCardNumber("4111111111111111"))).toEqual({
      ...initialState,
      CardNumber: "4111111111111111",
    });
  });

  it("should set the expiration date", () => {
    expect(reducer(initialState, setCardExp("12/25"))).toEqual({
      ...initialState,
      CardExp: "12/25",
    });
  });

  it("should set the CVV", () => {
    expect(reducer(initialState, setCVV("123"))).toEqual({
      ...initialState,
      CVV: "123",
    });
  });

  it("should set the name on the card", () => {
    expect(reducer(initialState, setNameOnCard("Jane Doe"))).toEqual({
      ...initialState,
      NameOnCard: "Jane Doe",
    });
  });

  it("should change the total cost", () => {
    expect(reducer(initialState, changeTotalCost(25.5))).toEqual({
      ...initialState,
      TotalCost: 25.5,
    });
  });
});
