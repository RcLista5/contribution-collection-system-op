import type { ProvinceSelectProps } from '../province-select';

import { Controller, useFormContext } from 'react-hook-form';

import { ProvinceSelect } from '../province-select';

// ----------------------------------------------------------------------

export type RHFProvinceSelectProps = ProvinceSelectProps & {
  name: string;
};

export function RHFProvinceSelect({ name, helperText, ...other }: RHFProvinceSelectProps) {
  const { control, setValue } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <ProvinceSelect
          id={`${name}-rhf-province-select`}
          value={field.value ?? null}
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
