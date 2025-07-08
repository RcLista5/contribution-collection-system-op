import type { ChipProps } from '@mui/material/Chip';
import type { Theme, SxProps } from '@mui/material/styles';
import type { TextFieldProps } from '@mui/material/TextField';
import type {
  AutocompleteProps,
  AutocompleteRenderInputParams,
  AutocompleteRenderValueGetItemProps,
} from '@mui/material/Autocomplete';
import type { ICounty } from 'src/types/countries';

import { useId, useMemo, useState, useEffect, useCallback } from 'react';

import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { filledInputClasses } from '@mui/material/FilledInput';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import { inputAdornmentClasses } from '@mui/material/InputAdornment';
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';

import { getCountiesByProvinceId } from 'src/_mock/_counties';

type Value = string;
type Multiple = boolean | undefined;
type DisableClearable = boolean | undefined;
type FreeSolo = boolean | undefined;

type ExcludedProps = 'options' | 'renderOption' | 'renderInput' | 'renderValue' | 'getOptionLabel';

export type AutocompleteBaseProps = Omit<
  AutocompleteProps<any, Multiple, DisableClearable, FreeSolo>,
  ExcludedProps
>;

export type CountySelectProps = AutocompleteBaseProps &
  Pick<
    TextFieldProps,
    'label' | 'error' | 'variant' | 'helperText' | 'placeholder' | 'hiddenLabel'
  > & {
    province_id: number;
    displayValue?: 'name' | 'county_id';
    slotProps?: AutocompleteBaseProps['slotProps'] & {
      chip?: Partial<ChipProps>;
      textField?: Partial<TextFieldProps>;
    };
  };

export function CountySelect({
  id,
  label,
  error,
  variant,
  multiple,
  slotProps,
  helperText,
  hiddenLabel,
  placeholder,
  displayValue = 'county_id',
  province_id,
  ...other
}: CountySelectProps) {
  const [counties, setCounties] = useState<ICounty[]>([]);
  const uniqueId = useId();

  useEffect(() => {
    const fetchCounties = async () => {
      try {
        const response = await getCountiesByProvinceId(province_id);
        setCounties(response); // o response.data, según la forma de la respuesta
      } catch (erro) {
        console.error('Error al cargar cantones:', erro);
      }
    };

    if (province_id) {
      fetchCounties();
    } else {
      setCounties([]);
    }
  }, [province_id]);

  const options = useMemo(() => counties.map((c) => c.county_id.toString()), [counties]);
  // const counties = getCountiesByProvinceId(province_id);
  // const uniqueId = useId();

  // const options = useMemo(() => counties.map((c) => c.county_id.toString()), [counties]);

  const getCounty = useCallback(
    (inputValue: number) =>
      counties.find(
        (county) => county.name === String(inputValue) || county.county_id === inputValue
      ) ?? {
        county_id: '',
        name: '',
        county_status: '',
      },
    [counties]
  );

  const getOptionLabel = useCallback(
    (option: string) => {
      const match = counties.find((c) => c.county_id.toString() === option.toString());
      return match?.name ?? '';
    },
    [counties]
  );

  const renderOption = useCallback(
    (props: React.HTMLAttributes<HTMLLIElement> & { key: any }, option: Value) => {
      const { key, ...otherProps } = props;
      const county = getCounty(Number(option));
      return (
        <li
          key={key}
          {...otherProps}
        >
          {county.name}
        </li>
      );
    },
    [getCounty]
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
          //       <FlagIcon code={county.code} sx={{ width: 22, height: 22, borderRadius: '50%' }} />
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
        const county = getCounty(Number(option));
        console.log('county', county);
        return (
          <Chip
            {...getItemProps({ index })}
            key={county.name}
            label={county.name}
            size="small"
            variant="soft"
            // icon={
            //   <FlagIcon code={county.county_id} sx={[{ width: 16, height: 16, borderRadius: '50%' }]} />
            // }
            {...slotProps?.chip}
          />
        );
      }),
    [getCounty, slotProps?.chip]
  );

  return (
    <Autocomplete
      id={id ?? `${uniqueId}-county-select`}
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
