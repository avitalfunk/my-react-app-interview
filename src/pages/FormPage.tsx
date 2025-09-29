import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { setSchema, updateValue, resetForm } from "../store/formSlice";
import CustomForm from "../components/CustomForm/CustomForm";
import { formSchema } from "../data/formSchema";
import Button from "../components/common/Button";

const FormPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const schema = useSelector((s: RootState) => s.form.schema);
  const values = useSelector((s: RootState) => s.form.values);

  useEffect(() => {
    dispatch(setSchema(formSchema));
  }, [dispatch]);

  const handleChange = (name: string, value: string | boolean) => {
    dispatch(updateValue({ name, value }));
  };

  if (!schema) return null;

  return (
  <div className="container">
    <CustomForm schema={schema} values={values} onChange={handleChange}>
      <Button onClick={() => dispatch(resetForm())}>
        Reset Form
      </Button>
    </CustomForm>
  </div>
);

};

export default FormPage;
