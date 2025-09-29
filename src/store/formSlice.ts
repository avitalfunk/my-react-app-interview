import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { FormSchema, FormValues } from "../types/form";

interface FormState {
  schema: FormSchema | null;
  values: FormValues;
}

const initialState: FormState = {
  schema: null,
  values: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setSchema(state, action: PayloadAction<FormSchema>) {
      state.schema = action.payload;
      const defaults = action.payload.inputs.reduce<FormValues>((result, field) => {
        result[field.name] = field.type === "boolean" ? false : "";
        return result;
      }, {});
      state.values = defaults;
    },
    updateValue(state, action: PayloadAction<{ name: string; value: string | boolean }>) {
      state.values[action.payload.name] = action.payload.value;
    },
    resetForm(state) {
      if (state.schema) {
        const defaults = state.schema.inputs.reduce<FormValues>((result, field) => {
          result[field.name] = field.type === "boolean" ? false : "";
          return result;
        }, {});
        state.values = defaults;
      }
    },
  },
});

export const { setSchema, updateValue, resetForm } = formSlice.actions;
export default formSlice.reducer;
