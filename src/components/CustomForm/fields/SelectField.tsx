import React from "react";
import type { FormFieldDef } from "../../../types/form";

interface SelectFieldProps {
  field: FormFieldDef;
  value: string;
  onChange: (name: string, value: string) => void;
}

const SelectField: React.FC<SelectFieldProps> = ({ field, value, onChange }) => {
  const id = `field-${field.name}`;
  return (
    <div className="form-row">
      <label htmlFor={id} className="label">{field.label}</label>
      <select
        id={id}
        name={field.name}
        value={value}
        onChange={(e) => onChange(field.name, e.target.value)}
        className="select"
      >
        <option value="">-- None --</option>
        {field.options?.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
