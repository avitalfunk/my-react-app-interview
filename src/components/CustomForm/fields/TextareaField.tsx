import React from "react";
import type { FormFieldDef } from "../../../types/form";

interface TextareaFieldProps {
  field: FormFieldDef;
  value: string;
  onChange: (name: string, value: string) => void;
}

const TextareaField: React.FC<TextareaFieldProps> = ({ field, value, onChange }) => {
  const id = `field-${field.name}`;
  return (
    <div className="form-row">
      <label htmlFor={id} className="label">{field.label}</label>
      <textarea
        id={id}
        name={field.name}
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        className="input"
        placeholder={field.label}
        rows={4}
      />
    </div>
  );
};

export default TextareaField;
