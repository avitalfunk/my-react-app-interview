import React from "react";
import type { FormFieldDef } from "../../../types/form";

interface CheckboxFieldProps {
  field: FormFieldDef;
  value: boolean;
  onChange: (name: string, value: boolean) => void;
}

const CheckboxField: React.FC<CheckboxFieldProps> = ({ field, value, onChange }) => {
  const id = `field-${field.name}`;
  return (
    <div className="form-row">
      <label htmlFor={id} className="label">{field.label}</label>
      <input
        id={id}
        name={field.name}
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(field.name, e.target.checked)}
        className="checkbox"
      />
    </div>
  );
};

export default CheckboxField;
