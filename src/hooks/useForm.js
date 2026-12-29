import { useState } from 'react';

export function useForm(initial, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const field = (name) => ({
    name, value: values[name], error: Boolean(errors[name]), helperText: errors[name] || ' ', fullWidth: true,
    onChange: (e) => { setValues((v) => ({ ...v, [name]: e.target.value })); setErrors((x) => ({ ...x, [name]: '' })); },
  });
  const submit = (action) => async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    setBusy(true);
    try { await action(values); } finally { setBusy(false); }
  };
  return { field, submit, busy, reset: () => setValues(initial) };
}
