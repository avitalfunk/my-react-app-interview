import type { FormSchema } from "../types/form";

export const formSchema: FormSchema = {
  inputs: [
    { name: "input", label: "Input display name", type: "string" },
    { name: "checkbox", label: "Checkbox display name", type: "boolean" },
    {
      name: "select",
      label: "Select display name",
      type: "select",
      options: ["option1", "option2", "option3"],
    },
    { name: "comments", label: "Comments", type: "textarea" }
  ],
};

