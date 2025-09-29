import { render, screen, fireEvent } from "@testing-library/react";
import CustomForm from "../components/CustomForm/CustomForm";
import type { FormSchema, FormValues } from "../types/form";
import { vi, describe, it, expect } from "vitest";


describe("CustomForm", () => {
  const schema: FormSchema = {
    inputs: [
      { name: "username", label: "Username", type: "string" },
      { name: "accept", label: "Accept Terms", type: "boolean" },
      { name: "color", label: "Favorite Color", type: "select", options: ["Red", "Blue"] },
    ],
  };

  const values: FormValues = {
    username: "",
    accept: false,
    color: "",
  };

  it("renders all fields from schema", () => {
    render(<CustomForm schema={schema} values={values} onChange={() => {}} />);

    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByLabelText("Accept Terms")).toBeInTheDocument();
    expect(screen.getByLabelText("Favorite Color")).toBeInTheDocument();
  });

  it("calls onChange when input changes", () => {
    const handleChange = vi.fn();
    render(<CustomForm schema={schema} values={values} onChange={handleChange} />);

    const input = screen.getByLabelText("Username") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Alice" } });

    expect(handleChange).toHaveBeenCalledWith("username", "Alice");
  });
});
