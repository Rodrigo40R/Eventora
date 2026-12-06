// Conserva las restricciones HTML y muestra sus mensajes en español.
export const validarFormulario = (formulario: HTMLFormElement): string => {
  for (const campo of Array.from(formulario.elements)) {
    if (!(campo instanceof HTMLInputElement || campo instanceof HTMLTextAreaElement || campo instanceof HTMLSelectElement)) {
      continue;
    }
    if (!campo.willValidate || campo.validity.valid) {
      continue;
    }
    const estado = campo.validity;
    const nombre = campo.name;
    let mensaje = 'Revisa el valor ingresado.';
    if (estado.badInput) {
      mensaje = 'Ingresa un valor valido.';
    } else if (estado.valueMissing) {
      mensaje = 'Completa el campo ' + nombre + '.';
    } else if (estado.typeMismatch && campo instanceof HTMLInputElement && campo.type === 'email') {
      mensaje = 'Ingresa un correo electronico valido.';
    } else if (estado.tooShort && !(campo instanceof HTMLSelectElement)) {
      mensaje = 'El campo ' + nombre + ' debe tener al menos ' + campo.minLength + ' caracteres.';
    } else if (estado.tooLong && !(campo instanceof HTMLSelectElement)) {
      mensaje = 'El campo ' + nombre + ' debe tener como maximo ' + campo.maxLength + ' caracteres.';
    } else if (campo instanceof HTMLInputElement) {
      if (estado.rangeUnderflow) {
        mensaje = 'El campo ' + nombre + ' no puede ser menor a ' + campo.min + '.';
      } else if (estado.rangeOverflow) {
        mensaje = 'El campo ' + nombre + ' no puede ser mayor a ' + campo.max + '.';
      } else if (estado.stepMismatch) {
        mensaje = nombre === 'capacidad' ? 'Ingresa una capacidad entera mayor a cero.' : 'Ingresa un precio valido con hasta dos decimales.';
      }
    }
    if (estado.tooShort && nombre === 'descripcion') {
      mensaje = 'La descripcion debe tener al menos 10 caracteres.';
    }
    if (estado.tooShort && nombre === 'nombre') {
      mensaje = 'El nombre debe tener al menos 3 caracteres.';
    }
    if (estado.rangeUnderflow && nombre === 'precio') {
      mensaje = 'El precio no puede ser menor a 0.';
    }
    campo.focus();
    return mensaje;
  }
  return '';
};
