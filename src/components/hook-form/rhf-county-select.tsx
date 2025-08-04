import type { CountySelectProps } from '../county-select';

import { Controller, useFormContext } from 'react-hook-form';

import { CountySelect } from '../county-select';

// ----------------------------------------------------------------------

export type RHFCountySelectProps = CountySelectProps & {
  name: string;
};

export function RHFCountySelect({ name, helperText, ...other }: RHFCountySelectProps) {
  const { control, setValue } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <CountySelect
          id={`${name}-rhf-county-select`}
          value={field.value}
          onChange={(event, newValue) => {
            setValue(name, Number(newValue), { shouldValidate: true });
          }}

          error={!!error}
          helperText={error?.message ?? helperText}
          {...other}
        />
      )}
    />
  );
}
