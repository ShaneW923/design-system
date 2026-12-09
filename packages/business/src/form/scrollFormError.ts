import type { FormInstance } from '@ds/react-arco';

export function scrollFormError(form: FormInstance, error: unknown) {
  const fields = Object.keys((error as { errors?: object })?.errors ?? error ?? {});
  if (fields[0]) form.scrollToField(fields[0], { block: 'center' });
}
