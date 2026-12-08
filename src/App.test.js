import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the portfolio introduction and primary sections", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /Harshdeep Gorade/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Work experience/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Projects/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Technical skills/i })).toBeInTheDocument();
});
