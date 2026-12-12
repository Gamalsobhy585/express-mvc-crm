// Returns { data } when valid, or { errors: { field: message } } with the first error per field
export function validate(schema, input) {
  const values = Object.fromEntries(
    Object.keys(schema.shape).map((field) => [field, String(input?.[field] ?? '')]),
  );
  const result = schema.safeParse(values);
  if (result.success) return { data: result.data };

  const errors = {};
  result.error.issues.forEach((issue) => {
    errors[issue.path[0]] ??= issue.message;
  });
  return { errors };
}
