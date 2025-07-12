import type { TextFieldProps } from '@mui/material/TextField';

import { forwardRef } from 'react';
import { IMaskInput } from 'react-imask';
import { Controller, useFormContext } from 'react-hook-form';

import TextField from '@mui/material/TextField';
// Define las props para el componente enmascarado
interface CustomMaskedInputProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
  mask: string;
  lazy: boolean; // Si quieres que la máscara se muestre desde el inicio
  placeholderChar?: string; // Agrega la prop opcional
}

const MaskedInput = forwardRef<HTMLInputElement, CustomMaskedInputProps>(
  function MaskedInput(props, ref) {
    const { onChange, mask, lazy = false, placeholderChar = '_', ...other } = props; // Extrae placeholderChar y da valor por defecto

    return (
      <IMaskInput
        {...other}
        inputRef={ref} // Pasa la ref al input real
        mask={mask}
        lazy={lazy} // Muestra la máscara completa desde el inicio
        placeholderChar={placeholderChar} // Carácter de placeholder (puedes usar " " para espacios)
        definitions={{
          '#': /[1-9]/,
        }}
        onAccept={(value: string) => {
          onChange({ target: { name: props.name, value } });
        }}
      />
    );
  }
);

// Props para el componente RHF + MUI
type RHFMaskedTextFieldProps = TextFieldProps & {
  name: string;
  mask: string;
  lazy: boolean; // Si quieres que la máscara se muestre desde el inicio
  placeholderChar?: string; // Prop opcional para personalizar el placeholder
};

export function RHFMaskedTextField({
  name,
  mask,
  lazy,
  helperText,
  placeholderChar, // Valor por defecto
  ...other
}: RHFMaskedTextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...other}
          fullWidth
          error={!!error}
          helperText={error?.message ?? helperText}
          InputProps={{
            inputComponent: MaskedInput as any, // Usa nuestro MaskedInput
            inputRef: field.ref, // Pasa la ref del campo
            inputProps: {
              ...field,
              mask, // Pasa la máscara al IMaskInput
              lazy, // Pasa la propiedad lazy
              placeholderChar, // Pasa el carácter de placeholder
            },
          }}
        />
      )}
    />
  );
}
