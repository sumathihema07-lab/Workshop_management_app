import { useCallback, useState } from "react";

export function useFormValidation(schema) {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback(
    (name, value, values) => {
      const validators = schema[name] ?? [];

      for (const validator of validators) {
        const message = validator(value, values);
        if (message) {
          return message;
        }
      }

      return "";
    },
    [schema]
  );

  const validateForm = useCallback(
    (values) => {
      const nextErrors = {};

      Object.keys(schema).forEach((name) => {
        const message = validateField(name, values[name], values);
        if (message) {
          nextErrors[name] = message;
        }
      });

      setErrors(nextErrors);
      setTouched(
        Object.keys(schema).reduce((fieldMap, name) => ({ ...fieldMap, [name]: true }), {})
      );

      return {
        isValid: Object.keys(nextErrors).length === 0,
        errors: nextErrors
      };
    },
    [schema, validateField]
  );

  const handleBlur = useCallback(
    (name, values) => {
      setTouched((current) => ({ ...current, [name]: true }));
      setErrors((current) => {
        const message = validateField(name, values[name], values);
        const nextErrors = { ...current };

        if (message) {
          nextErrors[name] = message;
        } else {
          delete nextErrors[name];
        }

        return nextErrors;
      });
    },
    [validateField]
  );

  const clearErrors = useCallback(() => {
    setErrors({});
    setTouched({});
  }, []);

  return {
    errors,
    touched,
    setErrors,
    validateField,
    validateForm,
    handleBlur,
    clearErrors
  };
}
