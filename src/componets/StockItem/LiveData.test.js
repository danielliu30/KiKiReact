// Tests for the live stock-price chart page.
// The component relies on socket.io-client and ApexCharts, so those are mocked
// to keep the tests deterministic and free of network/DOM side effects.
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import LiveData from "./LiveData";

const mockSocket = {
  on: jest.fn(),
  emit: jest.fn(),
};

const mockExec = jest.fn();

jest.mock("react-apexcharts", () => () => <div data-testid="apex-chart" />);
jest.mock("apexcharts", () => jest.fn());

describe("LiveData", () => {
  // Set up global mocks that the component expects at runtime.
  beforeEach(() => {
    global.io = jest.fn(() => mockSocket);
    global.ApexCharts = { exec: mockExec };
  });

  afterEach(() => {
    delete global.io;
    delete global.ApexCharts;
    jest.clearAllMocks();
  });

  // The mocked chart and the stock-change button should both render.
  it("renders the chart and stock change button", () => {
    const { getByTestId, getByText } = render(<LiveData />);
    expect(getByTestId("apex-chart")).toBeInTheDocument();
    expect(getByText("YAY")).toBeInTheDocument();
  });

  // Clicking the button should ask the socket to switch to the GOOG symbol.
  it("emits a stock name when the button is clicked", () => {
    const { getByText } = render(<LiveData />);
    fireEvent.click(getByText("YAY"));
    expect(mockSocket.emit).toHaveBeenCalledWith("stock_name", "GOOG");
  });
});
