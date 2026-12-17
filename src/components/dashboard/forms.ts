import { load, save } from '../../data/store';
import { toast } from './toast';

export type Values = Record<string, string | boolean>;
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const fields = (form: HTMLFormElement) => [...form.querySelectorAll<Field>('input[name], select[name], textarea[name]')].filter((field) => !['password', 'file'].includes(field.type));
const isCheck = (field: Field): field is HTMLInputElement => field.type === 'checkbox';

export const formValues = (form: HTMLFormElement): Values => Object.fromEntries(fields(form).map((field) => [field.name, isCheck(field) ? field.checked : field.value]));

export const fillForm = (form: HTMLFormElement, values: Values) => fields(form).forEach((field) => {
  const value = values[field.name];
  if (value === undefined) return;
  if (isCheck(field)) field.checked = Boolean(value);
  else field.value = String(value);
});

/** Forms with data-remember="name" keep their answers in this browser. Passwords are never kept. */
export const rememberForms = () => document.querySelectorAll<HTMLFormElement>('form[data-remember]').forEach((form) => {
  const name = form.dataset.remember!;
  fillForm(form, load<Values>(name, {}));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    save(name, formValues(form));
    toast('Changes saved');
  });
});
