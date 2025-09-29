import React, { memo } from "react";
import type { FormSchema, FormValues } from "../../types/form";
import FormField from "./FormField";

interface CustomFormProps {
  schema: FormSchema;
  values: FormValues;
  onChange: (name: string, value: string | boolean) => void;
  children?: React.ReactNode;
}

const CustomForm: React.FC<CustomFormProps> = ({ schema, values, onChange, children }) => {
  return (
    <form className="card" onSubmit={(e) => e.preventDefault()}>
      <h2 className="title">Custom Form</h2>
      <div className="grid">
        {schema.inputs.map((field) => (
          <FormField
            key={field.name}
            field={field}
            value={values[field.name] ?? null}
            onChange={onChange}
          />
        ))}
      </div>

      <div className="preview">
        <h3>Live Redux State</h3>
        <pre>{JSON.stringify(values, null, 2)}</pre>
      </div>

      {children && <div className="actions">{children}</div>}
    </form>
  );
};


export default memo(CustomForm);
