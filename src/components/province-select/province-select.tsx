import type { ChipProps } from '@mui/material/Chip';
import type { Theme, SxProps } from '@mui/material/styles';
import type { TextFieldProps } from '@mui/material/TextField';
import type {
  AutocompleteProps,
  AutocompleteRenderInputParams,
  AutocompleteRenderValueGetItemProps,
} from '@mui/material/Autocomplete';
import type { IProvince } from 'src/types/countries';

import { useId, useMemo, useState, useEffect, useCallback } from 'react';

import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { filledInputClasses } from '@mui/material/FilledInput';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import { inputAdornmentClasses } from '@mui/material/InputAdornment';
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';

import { getProvincesByCountryId } from 'src/_mock/_provinces';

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
    country_id: number;
    displayValue?: 'name' | 'province_id';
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
  const [provinces, setProvinces] = useState<IProvince[]>([]);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const response = await getProvincesByCountryId(country_id);
        setProvinces(response); // o response.data, según cómo venga la respuesta
      } catch (erro) {
        console.error('Error al cargar provincias:', erro);
      }
    };

    if (country_id) {
      fetchProvinces();
    }
  }, [country_id]);

  // const provinces = await getProvincesByCountryId(country_id);
  const uniqueId = useId();

  const options = useMemo(() => provinces.map((c) => c.province_id.toString()), [provinces]);

  const getProvince = useCallback(
    (inputValue: number) =>
      provinces.find(
        (province) => province.name === String(inputValue) || province.province_id === inputValue
      ) ?? {
        province_id: '',
        name: '',
        province_status: '',
      },
    [provinces]
  );

  const getOptionLabel = useCallback(
    (option: string) => {
      const match = provinces.find((c) => c.province_id.toString() === option.toString());
      return match?.name ?? '';
    },
    [provinces]
  );

  const renderOption = useCallback(
    (props: React.HTMLAttributes<HTMLLIElement> & { key: any }, option: Value) => {
      const { key, ...otherProps } = props;
      const province = getProvince(Number(option));
      return (
        <li
          key={key}
          {...otherProps}
        >
          {province.name}
        </li>
      );
    },
    [getProvince]
  );

  const renderInput = useCallback(
    (params: AutocompleteRenderInputParams) => {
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
            key={province.name}
            label={province.name}
            size="small"
            variant="soft"
            // icon={
            //   <FlagIcon code={province.province_id} sx={[{ width: 16, height: 16, borderRadius: '50%' }]} />
            // }
            {...slotProps?.chip}
          />
        );
      }),
    [getProvince, slotProps?.chip]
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
