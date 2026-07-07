// Shared testing helpers that wrap components with the Redux store and
// React Router providers used by the application.
import React from "react";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter as Router } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import allReducers from "./componets/Security/CombineSlice";

// Create a fresh Redux store from the same combined reducers used by the app.
// Using configureStore directly avoids redux-persist side effects in tests.
export function createTestStore(preloadedState) {
  return configureStore({
    reducer: allReducers,
    preloadedState,
  });
}

// Render a component with the same context it expects at runtime:
// a Redux Provider and a BrowserRouter. The optional `route` argument sets the
// initial URL via history.pushState so components reading window.location work.
export function renderWithProviders(
  ui,
  { preloadedState, route = "/", ...renderOptions } = {}
) {
  const testStore = createTestStore(preloadedState);
  window.history.pushState({}, "Test page", route);

  const Wrapper = ({ children }) => (
    <Provider store={testStore}>
      <Router>{children}</Router>
    </Provider>
  );

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    store: testStore,
  };
}
