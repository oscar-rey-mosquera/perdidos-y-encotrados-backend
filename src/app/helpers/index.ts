import {FormGroup} from "@angular/forms";

export function getValidationError(form : FormGroup, fieldName : string) {

  const control = form.get(fieldName);

  if (control?.touched && control?.invalid) {
    if (control.errors?.hasOwnProperty('required')) {
      return 'Este campo es obligatorio.';
    }
    if (control.errors?.hasOwnProperty('email')) {
      return 'El formato del email es inválido.';
    }
    if (control.errors?.hasOwnProperty('min')) {
      return 'La edad mínima es 18 años.';
    }
    return 'Valor inválido.';
  }
  return null;
}
