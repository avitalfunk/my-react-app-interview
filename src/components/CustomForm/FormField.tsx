import InputField from "./fields/InputField";
import CheckboxField from "./fields/CheckboxField";
import SelectField from "./fields/SelectField";
import TextareaField from "./fields/TextareaField";
import type { FormFieldDef } from "../../types/form";

interface FormFieldProps {
  field: FormFieldDef;
  value: string | boolean | null;
  onChange: (name: string, value: string | boolean) => void;
}

const FormField: React.FC<FormFieldProps> = ({ field, value, onChange }) => {
  switch (field.type) {
    case "boolean":
      return <CheckboxField field={field} value={!!value} onChange={onChange} />;
    case "select":
      return <SelectField field={field} value={(value as string) ?? ""} onChange={onChange} />;
    case "textarea":
      return <TextareaField field={field} value={(value as string) ?? ""} onChange={onChange} />;
    case "string":
    case "number":
    case "email":
    case "password":
      return <InputField field={field} value={(value as string) ?? ""} onChange={onChange} />;
    default:
      return null;
  }
};

export default FormField;