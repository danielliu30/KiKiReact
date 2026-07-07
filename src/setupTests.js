// Import the custom jest-dom matchers (e.g. toBeInTheDocument) used throughout
// the React component tests.
import "@testing-library/jest-dom/extend-expect";

// react-hook-form v6 expects MutationObserver to be available. jsdom in this
// version of react-scripts does not provide it, so install the shim that
// @testing-library/dom already depends on.
import MutationObserver from "@sheerun/mutationobserver-shim";
global.MutationObserver = MutationObserver;

// @testing-library/react cleans up the rendered DOM automatically, but the
// history stack is shared across tests. Reset it so each test starts at "/".
afterEach(() => {
  window.history.pushState({}, "Test page", "/");
});
