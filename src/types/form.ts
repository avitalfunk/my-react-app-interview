export type FieldType =
  | "string"
  | "boolean"
  | "select"
  | "textarea"
  | "number"
  | "email"
  | "password";

export interface FormFieldDef {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
}

export interface FormSchema {
  inputs: FormFieldDef[];
}

export type FormValues = Record<string, string | boolean | null | "">;

export const inputTypes: Record<FieldType, string> = {
  string: "text",
  number: "number",
  email: "email",
  password: "password",
  boolean: "checkbox",
  select: "select",
  textarea: "text",
};
