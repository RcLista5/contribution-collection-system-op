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
}

// Componente de enmascarado personalizado con forwardRef
const MaskedInput = forwardRef<HTMLInputElement, CustomMaskedInputProps>(
  function MaskedInput(props, ref) {
    const { onChange, mask, ...other } = props;

    return (
      <IMaskInput
        {...other}
        inputRef={ref} // Pasa la ref al input real
        mask={mask}
        lazy={false} // Muestra la máscara completa desde el inicio
        placeholderChar="_" // Carácter de placeholder (puedes usar " " para espacios)
        onAccept={(value: string) => {
          // Simula el evento onChange de React para RHF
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
  placeholderChar?: string; // Prop opcional para personalizar el placeholder
};

export function RHFMaskedTextField({
  name,
  mask,
  helperText,
  placeholderChar = "_", // Valor por defecto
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
            inputProps: {
              ...field,
              mask, // Pasa la máscara al IMaskInput
              placeholderChar, // Pasa el carácter de placeholder
            },
          }}
        />
      )}
    />
  );
}
