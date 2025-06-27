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

import { getProvincesByCountryId } from 'src/_mock/_provinces';
// import { provinces } from 'src/assets/data';

import { FlagIcon } from '../flag-icon';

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

export type ProvinceSelectProps = AutocompleteBaseProps &
  Pick<
    TextFieldProps,
    'label' | 'error' | 'variant' | 'helperText' | 'placeholder' | 'hiddenLabel'
  > & {
    country_id: number; // 👈 Agregado aquí
    displayValue?: 'province_name' | 'province_id';
    slotProps?: AutocompleteBaseProps['slotProps'] & {
      chip?: Partial<ChipProps>;
      textField?: Partial<TextFieldProps>;
    };
  };

export function ProvinceSelect({
  id,
  label,
  error,
  variant,
  multiple,
  slotProps,
  helperText,
  hiddenLabel,
  placeholder,
  displayValue = 'province_id',
  country_id,
  ...other
}: ProvinceSelectProps) {
  console.log('country_id', country_id);
  const provinces = getProvincesByCountryId(country_id);
  console.log('provinces', provinces);
  const uniqueId = useId();

  const options = useMemo(() => provinces.map((c) => c.province_id.toString()), []);

  // const options = useMemo(
  //   () => provinces.map((province) => (displayValue === 'province_id' ? Number(province.province_id) : Number(province.province_id))),
  //   [displayValue]
  // );

  // const getProvince = (inputValue: string) =>
  //   provinces.find(
  //     (province) =>
  //       province.province_name === inputValue || String(province.province_id) === inputValue
  //   ) ?? {
  //     province_id: '',
  //     province_name: '',
  //     province_status: '',
  //   };
  const getProvince = (inputValue: number) =>
    provinces.find(
      (province) =>
        province.province_name === String(inputValue) || province.province_id === inputValue || province.province_id === inputValue
    ) ?? {
      province_id: '',
      province_name: '',
      province_status: '',
    };

  // const getOptionLabel = useCallback(
  //   (option: Value) => (displayValue === 'province_id' ? String(getProvince(option).province_id) : option),
  //   [displayValue]
  // );

  const getOptionLabel = useCallback(
    (option: string) => {
      const match = provinces.find((c) => c.province_id.toString() === option.toString());
      return match?.province_name ?? '';
    },
    [provinces]
  );

  const renderOption = useCallback(
    (props: React.HTMLAttributes<HTMLLIElement> & { key: any }, option: Value) => {

      const { key, ...otherProps } = props;
      const province = getProvince(Number(option));
      console.log("key",key)
      return (
        <li key={key} {...otherProps}>
          {/* <FlagIcon
            code={province.code}
            sx={{
              mr: 1,
              width: 22,
              height: 22,
              borderRadius: '50%',
            }}
          /> */}
          {province.province_name}
        </li>
      );
    },
    []
  );

  const renderInput = useCallback(
    (params: AutocompleteRenderInputParams) => {
      const province = getProvince(Number(params.inputProps.value));
      const hasAdornment = !multiple && !!province.province_id;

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
          //       <FlagIcon code={province.code} sx={{ width: 22, height: 22, borderRadius: '50%' }} />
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
        const province = getProvince(Number(option));

        return (
          <Chip
            {...getItemProps({ index })}
            key={province.province_name}
            label={province.province_name}
            size="small"
            variant="soft"
            // icon={
            //   <FlagIcon code={province.province_id} sx={[{ width: 16, height: 16, borderRadius: '50%' }]} />
            // }
            {...slotProps?.chip}
          />
        );
      }),
    [slotProps?.chip]
  );

  return (
    <Autocomplete
      id={id ?? `${uniqueId}-province-select`}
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
