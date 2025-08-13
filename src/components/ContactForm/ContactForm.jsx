import { Formik, Form, Field, ErrorMessage } from "formik";
import { useId } from "react";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import styles from "./ContactForm.module.css";
import clsx from "clsx";

const ContactFormSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too long!")
    .required("Required!"),
  number: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too long!")
    .required("Required!"),
});

const initialValue = {
  name: "",
  number: "",
};

export default function ContactForm({ onAdd }) {
  const nameId = useId();
  const numberId = useId();

  const handleSubmit = (values, actions) => {
    onAdd({
      id: nanoid(),
      name: values.name,
      number: values.number,
    });
    actions.resetForm();
  };

  return (
    <div className={styles.form}>
      <Formik
        initialValues={initialValue}
        onSubmit={handleSubmit}
        validationSchema={ContactFormSchema}
      >
        <Form className={styles.contactForm}>
          <div>
            <label htmlFor={nameId}>Name</label>
            <Field className="input" type="text" name="name" id={nameId} />
            <ErrorMessage name="name" component="span" />
          </div>
          <div>
            <label htmlFor={numberId}>Number</label>
            <Field className="input" type="text" name="number" id={numberId} />
            <ErrorMessage name="number" component="span" />
          </div>
          <button className={clsx(styles.button, "button")} type="submit">
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  );
}
