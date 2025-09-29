import React from "react";
import type { FormFieldDef } from "../../../types/form";
import { inputTypes } from "../../../types/form";

interface InputFieldProps {
  field: FormFieldDef;
  value: string;
  onChange: (name: string, value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({ field, value, onChange }) => {
  const id = `field-${field.name}`;
  const inputType = inputTypes[field.type] ?? "text";

  return (
    <div className="form-row">
      <label htmlFor={id} className="label">{field.label}</label>
      <input
      id={id}
      name={field.name}
      type={inputType}
      value={value}
      onChange={(e) => onChange(field.name, e.target.value)}
      className="input"
      placeholder={field.label}
      />
    </div>
  );
};

export default InputField;
