import type { ChipProps } from '@mui/material/Chip';
import type { Theme, SxProps } from '@mui/material/styles';
import type { TextFieldProps } from '@mui/material/TextField';
import type {
  AutocompleteProps,
  AutocompleteRenderInputParams,
  AutocompleteRenderValueGetItemProps,
} from '@mui/material/Autocomplete';

import { useId, useMemo, useCallback } from 'react';

import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { filledInputClasses } from '@mui/material/FilledInput';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';
import InputAdornment, { inputAdornmentClasses } from '@mui/material/InputAdornment';

import { countries } from 'src/_mock/_countries';
// import { countries } from 'src/assets/data';

// import { FlagIcon } from '../flag-icon';


// ----------------------------------------------------------------------

type Value = string;
type Multiple = boolean | undefined;
type DisableClearable = boolean | undefined;
type FreeSolo = boolean | undefined;

type ExcludedProps = 'options' | 'renderOption' | 'renderInput' | 'renderValue' | 'getOptionLabel';

export type AutocompleteBaseProps = Omit<
  AutocompleteProps<any, Multiple, DisableClearable, FreeSolo>,
  ExcludedProps
>;

export type CountrySelectProps = AutocompleteBaseProps &
  Pick<
    TextFieldProps,
    'label' | 'error' | 'variant' | 'helperText' | 'placeholder' | 'hiddenLabel'
  > & {
    displayValue?: 'country_name' | 'country_id';
    slotProps?: AutocompleteBaseProps['slotProps'] & {
      chip?: Partial<ChipProps>;
      textField?: Partial<TextFieldProps>;
    };
  };


  const getCountry = (inputValue: number) =>
    countries.find(
      (country) =>
        country.country_name === String(inputValue) || country.country_id === inputValue
    ) ?? {
      country_id: '',
      country_name: '',
      country_status: '',
    };

export function CountrySelect({
  id,
  label,
  error,
  variant,
  multiple,
  slotProps,
  helperText,
  hiddenLabel,
  placeholder,
  displayValue = 'country_name',
  ...other
}: CountrySelectProps) {
  const uniqueId = useId();


  // const options = useMemo(
  //   () => countries.map((country) => (displayValue === 'country_id' ? Number(country.country_id) : country.country_name)),
  //   [displayValue]
  // );
  // const options = useMemo(() => countries.map((c) => c.country_id.toString()), [countries]);
const options = useMemo(
  () => countries.map((c) => c.country_id.toString()),
  [] // 👈 AGREGAR AQUÍ
);
  // const getOptionLabel = (option: string) => {
  //   const match = countries.find((c) => c.country_id.toString() === option.toString());
  //   return match?.country_name ?? '';
  // };
  const getOptionLabel = useCallback(
    (option: string) => {
      const match = countries.find((c) => c.country_id.toString() === option.toString());
      return match?.country_name ?? '';
    },
    []
  );

  // const getOptionLabel = useCallback(
  //   (option: Value) => (displayValue === 'country_id' ? getCountry(option).country_name : option),
  //   [displayValue]
  // );

  const renderOption = useCallback(
    (props: React.HTMLAttributes<HTMLLIElement> & { key: any }, option: Value) => {
      const { key, ...otherProps } = props;
      const country = getCountry(Number(option));

      return (
        <li key={key} {...otherProps}>
          {/* <FlagIcon
            code={country.code}
            sx={{
              mr: 1,
              width: 22,
              height: 22,
              borderRadius: '50%',
            }}
          /> */}
          {country.country_name}
        </li>
      );
    },
    []
  );

  const renderInput = useCallback(
    (params: AutocompleteRenderInputParams) => {
      //const country = getCountry(Number(params.inputProps.value));
      // const hasAdornment = !multiple && !!country.country_id;

      const textFieldStyles: SxProps<Theme> = {
        [`& .${inputAdornmentClasses.root}`]: {
          ml: 0.5,
          mr: 1,
        },
        [`& .${outlinedInputClasses.root}, .${filledInputClasses.root}`]: {
          [`& .${autocompleteClasses.input}`]: {
            pl: 0,
          },
        },
        [`& .${filledInputClasses.root}`]: {
          [`& .${inputAdornmentClasses.root}`]: {
            transform: hiddenLabel ? 'unset' : 'translateY(-8px)',
          },
        },
      };

      const textFieldSlotProps: TextFieldProps['slotProps'] = {
        ...slotProps?.textField?.slotProps,
        htmlInput: {
          ...params.inputProps,
          ...slotProps?.textField?.slotProps?.htmlInput,
          autoComplete: 'new-password', // Disable autocomplete and autofill
        },
        input: {
          ...params.InputProps,
          ...slotProps?.textField?.slotProps?.input,
          // ...(hasAdornment && {
          //   startAdornment: (
          //     <InputAdornment position="start">
          //       <FlagIcon code={country.code} sx={{ width: 22, height: 22, borderRadius: '50%' }} />
          //     </InputAdornment>
          //   ),
          // }),
        },
      };

      return (
        <TextField
          {...params}
          label={label}
          variant={variant}
          placeholder={placeholder}
          helperText={helperText}
          hiddenLabel={hiddenLabel}
          error={!!error}
          {...slotProps?.textField}
          slotProps={textFieldSlotProps}
          sx={[
            !multiple && textFieldStyles,
            ...(Array.isArray(slotProps?.textField?.sx)
              ? slotProps.textField.sx
              : [slotProps?.textField?.sx]),
          ]}
        />
      );
    },
    [error, helperText, hiddenLabel, label, multiple, placeholder, slotProps?.textField, variant]
  );

  const renderValue = useCallback(
    (selected: unknown, getItemProps: AutocompleteRenderValueGetItemProps<Multiple>) =>
      (selected as Value[]).map((option, index) => {
        const country = getCountry(Number(option));

        return (
          <Chip
            {...getItemProps({ index })}
            key={country.country_name}
            label={country.country_name}
            size="small"
            variant="soft"
            // icon={
            //   <FlagIcon code={country.country_id} sx={[{ width: 16, height: 16, borderRadius: '50%' }]} />
            // }
            {...slotProps?.chip}
          />
        );
      }),
    [slotProps?.chip]
  );

  return (
    <Autocomplete
      id={id ?? `${uniqueId}-country-select`}
      options={options}
      multiple={multiple}
      autoHighlight={!multiple}
      disableCloseOnSelect={multiple}
      getOptionLabel={getOptionLabel}
      renderOption={renderOption}
      renderInput={renderInput}
      renderValue={multiple ? renderValue : undefined}
      {...slotProps}
      {...other}
    />
  );
}
